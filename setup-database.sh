#!/bin/bash

# Cloud SQL PostgreSQL 데이터베이스 설정 스크립트 (멱등성 보장)
# 사용법: ./setup-database.sh PROJECT_ID

# 에러 발생 시 스크립트 중단
set -e

if [ -z "$1" ]; then
  echo "사용법: $0 PROJECT_ID"
  exit 1
fi

# --- 설정 변수 ---
PROJECT_ID=$1
INSTANCE_NAME="deiteo-bunryu-db"
REGION="asia-northeast3"
DATABASE_NAME="deiteo_bunryu"
DB_USER="app_user"
SECRET_NAME="database-url"
DB_TIER="db-f1-micro"
DB_VERSION="POSTGRES_14"
# --- 설정 변수 끝 ---

echo "🚀 데이터베이스 설정을 시작합니다. (프로젝트: $PROJECT_ID)"

# 1. Cloud SQL 인스턴스 생성 (존재하지 않을 경우)
echo "➡️ [1/5] Cloud SQL 인스턴스 '$INSTANCE_NAME' 확인 중..."
if ! gcloud sql instances describe $INSTANCE_NAME --project=$PROJECT_ID >/dev/null 2>&1; then
  echo "   -> 인스턴스가 존재하지 않아 새로 생성합니다."
  gcloud sql instances create $INSTANCE_NAME \
    --project=$PROJECT_ID \
    --database-version=$DB_VERSION \
    --tier=$DB_TIER \
    --region=$REGION \
    --storage-type=SSD \
    --storage-size=10GB \
    --storage-auto-increase \
    --backup-start-time=02:00 \
    --maintenance-window-day=SUN \
    --maintenance-window-hour=03 \
    --maintenance-release-channel=production
else
  echo "   -> 인스턴스가 이미 존재합니다."
fi

# 2. 데이터베이스 생성 (존재하지 않을 경우)
echo "➡️ [2/5] 데이터베이스 '$DATABASE_NAME' 확인 중..."
if ! gcloud sql databases describe $DATABASE_NAME --instance=$INSTANCE_NAME --project=$PROJECT_ID >/dev/null 2>&1; then
  echo "   -> 데이터베이스가 존재하지 않아 새로 생성합니다."
  gcloud sql databases create $DATABASE_NAME --instance=$INSTANCE_NAME --project=$PROJECT_ID
else
  echo "   -> 데이터베이스가 이미 존재합니다."
fi

# 3. 사용자 생성 또는 비밀번호 업데이트
echo "➡️ [3/5] 데이터베이스 사용자 '$DB_USER' 확인 및 비밀번호 설정 중..."
DB_PASSWORD=$(openssl rand -base64 32)
if gcloud sql users list --instance=$INSTANCE_NAME --project=$PROJECT_ID --format='value(name)' | grep -q "^$DB_USER$"; then
    echo "   -> 사용자가 이미 존재하여 비밀번호를 업데이트합니다 (비밀번호 교체)."
    gcloud sql users set-password $DB_USER --instance=$INSTANCE_NAME --project=$PROJECT_ID --password="$DB_PASSWORD"
else
    echo "   -> 사용자가 존재하지 않아 새로 생성합니다."
    gcloud sql users create $DB_USER --instance=$INSTANCE_NAME --project=$PROJECT_ID --password="$DB_PASSWORD"
fi

# 4. 연결 문자열 생성
echo "➡️ [4/5] 데이터베이스 연결 문자열 생성 중..."
CONNECTION_NAME=$(gcloud sql instances describe $INSTANCE_NAME --project=$PROJECT_ID --format='value(connectionName)')
DATABASE_URL="postgresql://$DB_USER:$DB_PASSWORD@/$DATABASE_NAME?host=/cloudsql/$CONNECTION_NAME"
echo "   -> 완료."

# 5. Secret Manager에 DATABASE_URL 저장
echo "➡️ [5/5] Secret Manager '$SECRET_NAME' 확인 및 버전 추가 중..."
# -n is important for echo to avoid trailing newline
if gcloud secrets describe $SECRET_NAME --project=$PROJECT_ID >/dev/null 2>&1; then
  echo "   -> Secret이 이미 존재하여 새 버전을 추가합니다."
  echo -n "$DATABASE_URL" | gcloud secrets versions add $SECRET_NAME --project=$PROJECT_ID --data-file=-
else
  echo "   -> Secret이 존재하지 않아 새로 생성합니다."
  # For new secrets, replication policy is required. 'automatic' is a safe default.
  echo -n "$DATABASE_URL" | gcloud secrets create $SECRET_NAME --project=$PROJECT_ID --data-file=- --replication-policy=automatic
fi

echo "✅ 데이터베이스 설정 완료!"
