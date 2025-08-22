# Google Cloud Platform 배포 가이드

이 가이드는 deiteo-bunryu-seobiseu 애플리케이션을 Google Cloud Platform에 배포하는 방법을 설명합니다.

## 사전 요구사항

1. **Google Cloud SDK 설치**
   ```bash
   # Windows (PowerShell)
   (New-Object Net.WebClient).DownloadFile("https://dl.google.com/dl/cloudsdk/channels/rapid/GoogleCloudSDKInstaller.exe", "$env:Temp\GoogleCloudSDKInstaller.exe")
   & $env:Temp\GoogleCloudSDKInstaller.exe
   ```

2. **Docker 설치**
   - [Docker Desktop](https://www.docker.com/products/docker-desktop) 다운로드 및 설치

3. **Google Cloud 프로젝트 생성**
   - [Google Cloud Console](https://console.cloud.google.com)에서 새 프로젝트 생성

4. **Google Cloud CLI 인증**
   ```bash
   gcloud auth login
   gcloud auth configure-docker
   ```

## 배포 방법

### 방법 1: 자동 배포 (권장)

```bash
# 스크립트 실행 권한 부여
chmod +x deploy-with-db.sh setup-database.sh deploy.sh

# 완전 자동 배포
./deploy-with-db.sh YOUR_PROJECT_ID
```

### 방법 2: 단계별 수동 배포

#### 1단계: 기본 서비스 배포
```bash
./deploy.sh YOUR_PROJECT_ID
```

#### 2단계: 데이터베이스 설정
```bash
./setup-database.sh YOUR_PROJECT_ID
```

#### 3단계: 환경변수와 함께 재배포
```bash
gcloud run deploy deiteo-bunryu-seobiseu \
  --image gcr.io/YOUR_PROJECT_ID/deiteo-bunryu-seobiseu:latest \
  --platform managed \
  --region asia-northeast3 \
  --set-secrets DATABASE_URL=database-url:latest \
  --add-cloudsql-instances YOUR_PROJECT_ID:asia-northeast3:deiteo-bunryu-db
```

### 방법 3: Cloud Build 사용 (CI/CD)

```bash
# Cloud Build 트리거 생성
gcloud builds submit --config cloudbuild.yaml
```

## 환경 설정

### 필수 환경 변수
- `NODE_ENV`: production
- `PORT`: 3001
- `DATABASE_URL`: PostgreSQL 연결 문자열 (Secret Manager에서 자동 관리)

### Secret Manager 설정
```bash
# DATABASE_URL 설정 (자동으로 설정됨)
echo "postgresql://user:pass@host/db" | gcloud secrets create database-url --data-file=-

# SESSION_SECRET 설정 (수동 설정 필요)
echo "your-session-secret" | gcloud secrets create session-secret --data-file=-
```

## 데이터베이스 마이그레이션

배포 후 데이터베이스 스키마를 설정해야 합니다:

```bash
# Cloud SQL Proxy를 통한 로컬 연결
gcloud sql connect deiteo-bunryu-db --user=app_user --database=deiteo_bunryu

# 또는 Cloud Shell에서 마이그레이션 실행
gcloud run services proxy deiteo-bunryu-seobiseu --port=8080
curl -X POST http://localhost:8080/api/migrate
```

## 모니터링 및 로그

### 로그 확인
```bash
gcloud run services logs read deiteo-bunryu-seobiseu --region=asia-northeast3
```

### 서비스 상태 확인
```bash
gcloud run services describe deiteo-bunryu-seobiseu --region=asia-northeast3
```

### 트래픽 분할 (Blue-Green 배포)
```bash
gcloud run services update-traffic deiteo-bunryu-seobiseu \
  --to-revisions=REVISION-NAME=100 \
  --region=asia-northeast3
```

## 비용 최적화

### 인스턴스 설정
- **CPU**: 1 vCPU (경량 워크로드용)
- **메모리**: 512Mi (기본 사용량)
- **최대 인스턴스**: 10개 (트래픽 급증 대응)
- **최소 인스턴스**: 0개 (비용 절약)

### 데이터베이스 설정
- **티어**: db-f1-micro (개발/테스트용)
- **스토리지**: 10GB SSD (자동 확장)
- **백업**: 매일 새벽 2시

## 도메인 연결 (선택사항)

```bash
# 커스텀 도메인 매핑
gcloud run domain-mappings create \
  --service deiteo-bunryu-seobiseu \
  --domain your-domain.com \
  --region asia-northeast3
```

## 문제 해결

### 일반적인 문제들

1. **빌드 실패**
   ```bash
   # 로그 확인
   gcloud builds log BUILD_ID
   ```

2. **데이터베이스 연결 실패**
   ```bash
   # Cloud SQL 인스턴스 상태 확인
   gcloud sql instances describe deiteo-bunryu-db
   ```

3. **메모리 부족**
   ```bash
   # 메모리 증가
   gcloud run services update deiteo-bunryu-seobiseu \
     --memory 1Gi \
     --region asia-northeast3
   ```

## 보안 고려사항

1. **IAM 권한 최소화**
2. **Secret Manager 사용** (환경변수 대신)
3. **VPC 연결** (민감한 데이터용)
4. **Cloud Armor** (DDoS 보호)

## 지원

문제가 발생하면 다음을 확인하세요:
1. [Google Cloud 상태 페이지](https://status.cloud.google.com)
2. [Cloud Run 문서](https://cloud.google.com/run/docs)
3. 프로젝트 로그 및 모니터링