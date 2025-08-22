# `deploy-with-db.sh` 스크립트 실행 가이드

이 문서는 `deploy-with-db.sh` 스크립트를 실행했을 때 Google Cloud Platform(GCP)에서 일어나는 일들을 순차적으로 설명합니다. GCP를 처음 사용하는 분들을 위해 각 명령어의 의미와 역할을 자세히 풀어서 설명합니다.

**스크립트 실행 목적:** 이 스크립트는 단순히 애플리케이션을 배포하는 것을 넘어, 애플리케이션이 사용할 데이터베이스(Cloud SQL)를 생성하고 두 서비스를 안전하게 연결하여 완전한 환경을 구축하는 것을 목표로 합니다.

**실행 방법:**
```bash
./deploy-with-db.sh [YOUR_GCP_PROJECT_ID]
```

---

## 전체 실행 흐름 요약

스크립트는 크게 3가지 단계로 구성됩니다.

1.  **1단계: 기본 애플리케이션 배포 (`deploy.sh` 실행)**
    *   소스코드를 Docker 이미지로 빌드하여 Google Container Registry(GCR)에 업로드합니다.
    *   데이터베이스 연결 없이, 빌드된 이미지를 사용하여 Cloud Run에 애플리케이션을 우선 배포합니다.

2.  **2단계: 데이터베이스 생성 및 설정 (`setup-database.sh` 실행)**
    *   Cloud SQL에 새로운 PostgreSQL 데이터베이스 인스턴스를 생성합니다.
    *   데이터베이스와 접속에 사용할 유저를 생성합니다.
    *   생성된 데이터베이스의 접속 정보(URL)를 안전하게 보관하기 위해 Secret Manager에 저장합니다.

3.  **3단계: 데이터베이스 연결하여 재배포**
    *   1단계에서 배포했던 Cloud Run 서비스를 업데이트합니다.
    *   2단계에서 생성한 Cloud SQL 데이터베이스와 Secret Manager에 저장된 접속 정보를 연결하여 재배포합니다.

이제 각 단계를 더 자세히 살펴보겠습니다.

---

## 상세 실행 과정

### 1단계: 기본 애플리케이션 배포 (`./deploy.sh`)

이 단계는 먼저 애플리케이션을 컨테이너화하고 클라우드에 올리는 과정입니다.

1.  **Docker 이미지 빌드 및 Google Container Registry(GCR)에 푸시**
    *   `deploy.sh` 스크립트의 **21라인**에 있는 `gcloud builds submit --tag $IMAGE_TAG` 명령어가 이 작업을 수행합니다.
    *   **수행 작업:** 이 명령어 하나로 **빌드**와 **푸시(업로드)**가 모두 처리됩니다.
        1.  **빌드:** 로컬에 있는 소스코드 전체와 `Dockerfile`을 Google Cloud Build 서비스로 보냅니다. Cloud Build는 이 파일들을 사용하여 Docker 이미지를 생성합니다.
        2.  **푸시:** 빌드가 성공적으로 완료되면, 생성된 이미지를 `--tag` 옵션으로 지정된 이름(`gcr.io/[프로젝트ID]/[서비스이름]:[버전]`)으로 Google Container Registry(GCR)에 자동으로 업로드합니다. GCR은 Docker 이미지를 안전하게 저장하고 관리하는 비공개 저장소입니다.
    *   결과적으로 이 한 줄의 명령어로, 우리 코드는 클라우드에서 실행될 수 있는 컨테이너 이미지로 변환되어 GCR에 저장됩니다.

2.  **Cloud Run 서비스 배포**
    *   `gcloud run deploy ...` 명령어가 실행됩니다.
    *   **수행 작업:** GCR에 업로드된 Docker 이미지를 가져와 **Cloud Run**에서 실행합니다. Cloud Run은 서버를 직접 관리할 필요 없이 컨테이너를 실행해주는 서비스입니다.
    *   `--allow-unauthenticated` 옵션: 이 배포는 '인증되지 않은' 즉, 누구나 접속할 수 있는 공개적인 웹 서비스로 만들어집니다.
    *   **중요:** 이 시점에서는 아직 데이터베이스와 연결되지 않은, 애플리케이션 자체만 실행된 상태입니다.

### 2단계: 데이터베이스 생성 및 설정 (`./setup-database.sh`)

이 단계에서는 애플리케이션이 데이터를 저장하고 읽어올 데이터베이스를 GCP 상에 구축합니다.

1.  **Cloud SQL API 활성화**
    *   `gcloud services enable sqladmin.googleapis.com` 명령어가 실행됩니다.
    *   **수행 작업:** 프로젝트에서 Cloud SQL 기능을 사용하기 위해 관련 API를 활성화합니다. GCP에서는 특정 서비스를 사용하기 전에 해당 서비스의 API를 먼저 활성화해야 합니다.

2.  **Cloud SQL 인스턴스 생성**
    *   `gcloud sql instances create ...` 명령어가 실행됩니다.
    *   **수행 작업:** **Cloud SQL**에 PostgreSQL 데이터베이스 서버(이를 '인스턴스'라고 부릅니다)를 생성합니다. 스크립트에서는 `db-g1-small` 사양(CPU 1개, 메모리 1.7GB)의 서버를 `asia-northeast3`(서울) 리전에 생성하도록 설정되어 있습니다. 이 작업은 몇 분 정도 소요될 수 있습니다.

3.  **데이터베이스 및 사용자 생성**
    *   `gcloud sql databases create ...` 및 `gcloud sql users create ...` 명령어들이 실행됩니다.
    *   **수행 작업:** 위에서 만든 인스턴스 내부에 실제 데이터를 저장할 `deiteo_bunryu_db`라는 이름의 데이터베이스를 만듭니다. 그리고 이 데이터베이스에 접속할 수 있는 `deiteo_bunryu_user`라는 이름의 사용자를 생성하고, 접속 시 사용할 비밀번호를 자동으로 생성합니다.

4.  **데이터베이스 접속 정보 보안 저장**
    *   `gcloud secrets create database-url ...` 명령어가 실행됩니다.
    *   **수행 작업:** 생성된 데이터베이스의 접속 주소, 사용자 이름, 비밀번호를 조합한 연결 정보(URL)를 만듭니다. 이 정보는 민감 정보이므로, 소스코드에 직접 하드코딩하는 대신 GCP의 **Secret Manager**라는 안전한 금고에 `database-url`이라는 이름으로 저장합니다.

5.  **Cloud Run에 비밀 접근 권한 부여**
    *   `gcloud secrets add-iam-policy-binding ...` 명령어가 실행됩니다.
    *   **수행 작업:** Cloud Run 서비스가 Secret Manager에 저장된 `database-url` 비밀을 읽어올 수 있도록 권한을 부여합니다. 이 과정이 있어야 애플리케이션이 데이터베이스 접속 정보를 알아내어 연결할 수 있습니다.

### 3단계: 데이터베이스 연결하여 재배포

이제 준비된 애플리케이션과 데이터베이스를 최종적으로 연결하는 단계입니다.

1.  **Cloud Run 서비스 재배포**
    *   `gcloud run deploy ...` 명령어가 다시 한번 실행됩니다.
    *   **수행 작업:** 기존에 배포되었던 Cloud Run 서비스를 새로운 설정으로 업데이트합니다.
    *   `--add-cloudsql-instances` 옵션: 이 옵션을 통해 Cloud Run 서비스가 2단계에서 생성한 Cloud SQL 인스턴스와 같은 네트워크에 있도록 설정하여, 빠르고 안전하게 통신할 수 있도록 만듭니다.
    *   `--set-secrets` 옵션: 이 옵션은 Secret Manager에 저장했던 `database-url` 비밀을 `DATABASE_URL`이라는 환경 변수로 애플리케이션에 전달합니다. 애플리케이션은 이 환경 변수를 읽어 데이터베이스에 접속하게 됩니다.

---

## 최종 결과

모든 과정이 성공적으로 완료되면, 스크립트는 최종적으로 배포된 서비스의 URL을 출력합니다. 이제 이 URL에 접속하면 데이터베이스까지 완전히 연결된 애플리케이션을 사용할 수 있습니다.
