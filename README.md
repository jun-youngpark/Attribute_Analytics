# AI 상품 데이터 검수 플랫폼

이 프로젝트는 AI 상품 데이터의 검수 프로세스를 효율화하기 위해 설계된 웹 기반 플랫폼입니다. 속성 검수, 카테고리 검수 등의 작업을 위한 사용자 친화적인 인터페이스를 제공합니다.

<img width="1900" height="1721" alt="deiteo-bunryu-seobiseu-763184996121 asia-northeast3 run app_" src="https://github.com/user-attachments/assets/761395e2-7131-4b3e-9a3a-357825446f9d" />

## ✨ 주요 기능

-   **대시보드:** 데이터 검수 상태의 개요를 제공합니다.
-   **속성 검수:** 상품 속성을 검수하기 위한 전용 페이지입니다.
-   **카테고리 검수:** 상품 카테고리를 검수하기 위한 전용 페이지입니다.
-   **사용자 인증:** 안전한 로그인 기능을 제공합니다.
-   **데이터베이스 마이그레이션:** Drizzle ORM을 사용하여 데이터베이스 스키마 관리 및 마이그레이션을 수행합니다.

## 🛠️ 기술 스택

-   **프론트엔드:**
    -   React
    -   TypeScript
    -   Vite
    -   Tailwind CSS
    -   Shadcn/ui
    -   wouter (라우팅)
    -   TanStack Query (데이터 페칭)
-   **백엔드:**
    -   Node.js
    -   Express
    -   TypeScript
    -   tsx
-   **데이터베이스:**
    -   PostgreSQL
    -   Drizzle ORM
-   **배포:**
    -   Docker
    -   Google Cloud Run

## 🚀 시작하기

### 사전 요구 사항

-   Node.js (v20 이상)
-   npm
-   Docker
-   PostgreSQL 데이터베이스

### 설치

1.  **저장소 클론:**
    ```bash
    git clone <저장소-URL>
    cd deiteo-bunryu-seobiseu
    ```

2.  **의존성 설치:**
    ```bash
    npm install
    ```

3.  **환경 변수 설정:**
    프로젝트 루트 디렉토리에 `.env` 파일을 생성하고 필요한 환경 변수를 추가합니다. `.env.example` 파일을 템플릿으로 사용할 수 있습니다.
    ```bash
    cp .env.example .env
    ```
    `.env` 파일의 `DATABASE_URL`을 PostgreSQL 연결 문자열로 업데이트하세요.

### 애플리케이션 실행

1.  **데이터베이스 마이그레이션 적용:**
    ```bash
    npm run db:push
    ```

2.  **개발 서버 시작:**
    ```bash
    npm run dev
    ```
    애플리케이션은 `http://localhost:5173` 에서 실행됩니다.

## 📜 스크립트

-   `npm run dev`: 프론트엔드와 백엔드의 개발 서버를 시작합니다.
-   `npm run build`: 프로덕션용으로 프론트엔드와 백엔드를 빌드합니다.
-   `npm run start`: 프로덕션 서버를 시작합니다.
-   `npm run db:push`: Drizzle 스키마를 데이터베이스에 푸시합니다.
-   `npm run db:migrate`: 데이터베이스 마이그레이션을 실행합니다.

## ☁️ 배포

이 프로젝트는 Docker와 Google Cloud Run을 사용하여 배포하도록 구성되어 있습니다. 이를 위해 `Dockerfile`, `cloudbuild.yaml`, `cloud-run.yaml` 파일이 포함되어 있습니다. 자세한 배포 지침은 `DEPLOY_WITH_DB_GUIDE.md` 파일을 참조하세요.
