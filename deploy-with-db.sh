#!/bin/bash

# 데이터베이스와 함께 완전 배포 스크립트
# 사용법: ./deploy-with-db.sh PROJECT_ID

set -e

if [ -z "$1" ]; then
  echo "사용법: $0 PROJECT_ID"
  exit 1
fi

PROJECT_ID=$1
SERVICE_NAME="deiteo-bunryu-seobiseu"
REGION="asia-northeast3"
INSTANCE_NAME="deiteo-bunryu-db"
IMAGE_TAG="gcr.io/$PROJECT_ID/$SERVICE_NAME:$(git rev-parse --short HEAD)"

echo "🚀 완전 배포 시작..."

# 1. 기본 배포
echo "📋 1단계: 기본 서비스 배포..."
./deploy.sh $PROJECT_ID

# 2. 데이터베이스 설정
echo "🗄️ 2단계: 데이터베이스 설정..."
./setup-database.sh $PROJECT_ID

# 3. 데이터베이스 연결된 서비스 재배포
echo "🔄 3단계: 데이터베이스 연결하여 재배포..."
gcloud run deploy $SERVICE_NAME \
  --image $IMAGE_TAG \
  --platform managed \
  --region $REGION \
  --allow-unauthenticated \
  --port 3001 \
  --memory 512Mi \
  --cpu 1 \
  --max-instances 10 \
  --set-env-vars NODE_ENV=production \
  --set-secrets DATABASE_URL=database-url:latest \
  --add-cloudsql-instances $PROJECT_ID:$REGION:$INSTANCE_NAME

# 4. 서비스 URL 출력
SERVICE_URL=$(gcloud run services describe $SERVICE_NAME --platform managed --region $REGION --format 'value(status.url)')

echo "✅ 완전 배포 완료!"
echo "🌐 서비스 URL: $SERVICE_URL"
echo ""
echo "이제 다음을 수행할 수 있습니다:"
echo "1. $SERVICE_URL 에서 애플리케이션 테스트"
echo "2. 필요시 데이터베이스 마이그레이션 실행"
echo "3. 도메인 연결 (선택사항)"