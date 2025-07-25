# L.POINT AI 제품 데이터 검증 플랫폼

## Overview

L.POINT 브랜드 아이덴티티를 반영한 내부 직원용 AI 제품 데이터 검증 도구입니다. 제휴사 및 그룹사로부터 받은 제품 데이터를 AI가 분류한 결과를 검토하고 검증하는 웹 기반 플랫폼으로, 한국어 사용자와 PC 전용 환경을 위해 설계되었습니다. 

**[2025년 1월] 기술 스택 전환**: React + Express.js에서 **Spring Boot + Thymeleaf + JPA**로 완전 변환되었습니다. 서버 사이드 렌더링 방식으로 변경하여 더 안정적이고 전통적인 웹 애플리케이션 구조를 채택했습니다.

## User Preferences

- Preferred communication style: Simple, everyday language (Korean)
- UI Language: Korean only
- Design: L.POINT brand identity with blue primary color scheme (#009BFA)
- Navigation: Hamburger menu sidebar with colorful icons
- Layout: Non-sticky header and sidebar that scroll together with page content

## Recent Development Progress (January 2025)

### Major Technology Stack Conversion
1. **Complete Platform Migration**
   - ✅ React + Express.js → Spring Boot + Thymeleaf + JPA
   - ✅ Entity 설계: Product, ProductAttribute, VerificationBatch
   - ✅ Repository 계층: JPA 기반 데이터 접근 레이어
   - ✅ Service 계층: 비즈니스 로직 처리
   - ✅ Controller 계층: 웹 요청 처리 및 템플릿 연동

2. **Database Architecture**
   - ✅ H2 인메모리 DB (개발환경)
   - ✅ PostgreSQL 지원 (운영환경)
   - ✅ JPA/Hibernate 기반 ORM
   - ✅ 자동 샘플 데이터 생성 (200개 제품)

3. **Thymeleaf 템플릿 시스템**
   - ✅ layout.html: 공통 레이아웃 및 네비게이션
   - ✅ dashboard.html: Overview 대시보드 및 프로그래스 바
   - ✅ category-review.html: 카테고리 검수 페이지 
   - ✅ attribute-review.html: 속성 검수 페이지
   - ✅ L.POINT 브랜드 색상 및 디자인 일관성 유지

4. **완성된 기능들**
   - ✅ 4단계 프로세스 스테퍼 UI (정확한 중앙 정렬)
   - ✅ 20개 항목 페이징 시스템
   - ✅ 검수 완료 시 자동 리다이렉트
   - ✅ 실시간 진행률 표시
   - ✅ 햄버거 메뉴 사이드바 네비게이션

## System Architecture

Spring Boot 기반의 전통적인 3계층 아키텍처를 채택하여 안정성과 유지보수성을 강화했습니다:

- **Presentation Layer**: Thymeleaf 템플릿 엔진 기반 서버 사이드 렌더링
- **Business Layer**: Spring Service 클래스들로 비즈니스 로직 처리
- **Data Access Layer**: Spring Data JPA Repository를 통한 데이터베이스 접근
- **Database**: H2 (개발) / PostgreSQL (운영) 
- **Styling**: Tailwind CSS + Lucide Icons
- **Build Tool**: Maven 기반 의존성 관리

## Key Components

### Spring Boot Architecture
- **Web Layer**: Spring MVC Controllers handling HTTP requests and template rendering
- **Service Layer**: @Service annotated classes containing business logic and transaction management
- **Repository Layer**: Spring Data JPA repositories for database operations
- **Entity Layer**: JPA entities with proper relationships and validation annotations
- **Configuration**: Application.yml based configuration with profile-specific settings

### Template System
- **Thymeleaf**: Server-side template engine for dynamic HTML generation
- **Layout**: Fragment-based template inheritance for consistent UI
- **Styling**: Tailwind CSS classes integrated directly in templates
- **Icons**: Lucide icon library for consistent iconography

### JPA Entity Model
주요 3개 엔티티로 구성된 간결한 데이터 모델:
- **Product**: 제품 정보 및 검수 상태 (카테고리/속성 검수 진행 상황)
- **ProductAttribute**: 제품별 속성 정보 및 AI 추천값/DB 기존값 비교
- **VerificationBatch**: 배치 단위 검수 진행 상황 추적 (향후 확장용)

각 엔티티는 JPA 어노테이션으로 검증 규칙과 관계를 정의하며, Repository를 통해 효율적인 데이터 조회를 지원합니다.

## Data Flow

1. **Product Ingestion**: Products are received from affiliate companies with original categorization
2. **AI Classification**: AI system suggests category improvements and attribute values
3. **Category Verification**: Users review and modify AI-suggested categories
4. **Attribute Verification**: Users compare AI recommendations with existing database values
5. **Progress Tracking**: System tracks verification status and completion rates

## Dependencies & Tools

### Spring Boot Dependencies
- **spring-boot-starter-web**: MVC 웹 애플리케이션 프레임워크
- **spring-boot-starter-thymeleaf**: 템플릿 엔진
- **spring-boot-starter-data-jpa**: JPA 데이터 접근 계층
- **spring-boot-starter-validation**: Bean Validation 지원
- **h2database**: 개발용 인메모리 데이터베이스
- **postgresql**: 운영 환경 데이터베이스

### Frontend Libraries
- **Tailwind CSS**: CDN 방식으로 스타일링
- **Lucide Icons**: JavaScript 아이콘 라이브러리
- **Pretendard Font**: 한국어 웹폰트

### Build & Runtime
- **Maven**: 의존성 관리 및 빌드 도구
- **Java 21**: 최신 LTS 버전 사용
- **Spring Boot DevTools**: 개발 중 자동 재시작

## Deployment Strategy

Spring Boot의 표준 배포 방식을 따름:
- **Embedded Server**: Tomcat 내장 서버로 단독 실행 가능
- **JAR Packaging**: `mvn package`로 실행 가능한 JAR 생성
- **Profile Configuration**: application.yml에서 개발/운영 환경 분리
- **Database Migration**: JPA의 ddl-auto 설정으로 스키마 관리
- **Static Resources**: Thymeleaf가 템플릿과 정적 자원을 함께 처리