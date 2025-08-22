#!/bin/bash

# Google Cloud 배포 스크립트
# 사용법: ./deploy.sh PROJECT_ID

set -e

# 프로젝트 ID 확인
if [ -z "$1" ]; then
  echo "사용법: $0 PROJECT_ID"
  echo "예시: $0 my-gcp-project"
  exit 1
fi

PROJECT_ID=$1
SERVICE_NAME="deiteo-bunryu-seobiseu"
REGION="asia-northeast3"
IMAGE_TAG="gcr.io/$PROJECT_ID/$SERVICE_NAME:$(git rev-parse --short HEAD)"

echo "🚀 Google Cloud에 $SERVICE_NAME 배포 시작..."
echo "프로젝트 ID: $PROJECT_ID"
echo "이미지 태그: $IMAGE_TAG"

# Google Cloud 프로젝트 설정
echo "📋 Google Cloud 프로젝트 설정..."
gcloud config set project $PROJECT_ID

# 필요한 API 활성화
echo "🔧 필요한 Google Cloud API 활성화..."
gcloud services enable cloudbuild.googleapis.com
gcloud services enable run.googleapis.com
gcloud services enable containerregistry.googleapis.com
gcloud services enable sql-component.googleapis.com
gcloud services enable sqladmin.googleapis.com
gcloud services enable secretmanager.googleapis.com

# Cloud Run 서비스 계정에 Secret Manager 접근 권한 부여
echo "🔐 Secret Manager 권한 설정 중..."
PROJECT_NUMBER=$(gcloud projects describe $PROJECT_ID --format="value(projectNumber)")
gcloud projects add-iam-policy-binding $PROJECT_ID \
    --member="serviceAccount:${PROJECT_NUMBER}-compute@developer.gserviceaccount.com" \
    --role="roles/secretmanager.secretAccessor"

# Docker 이미지 빌드 및 푸시
echo "🏗️ Docker 이미지 빌드 중..."
docker build -t $IMAGE_TAG .

echo "📤 Container Registry에 이미지 푸시 중..."
docker push $IMAGE_TAG

# Cloud Run에 배포
echo "🚢 Cloud Run에 서비스 배포 중..."
gcloud run deploy $SERVICE_NAME \
  --image $IMAGE_TAG \
  --platform managed \
  --region $REGION \
  --allow-unauthenticated \
  --port 3001 \
  --memory 512Mi \
  --cpu 1 \
  --max-instances 10 \
  --set-env-vars NODE_ENV=production

# 배포된 URL 출력
SERVICE_URL=$(gcloud run services describe $SERVICE_NAME --platform managed --region $REGION --format 'value(status.url)')

echo "✅ 배포 완료!"
echo "🌐 서비스 URL: $SERVICE_URL"
echo ""
echo "다음 단계:"
echo "1. Cloud SQL PostgreSQL 인스턴스 생성"
echo "2. DATABASE_URL Secret Manager에 저장"
echo "3. 데이터베이스 마이그레이션 실행"