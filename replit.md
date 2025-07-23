# Lenspect - L.POINT AI 제품 데이터 검증 플랫폼

## Overview

Lenspect은 L.POINT 브랜드 아이덴티티를 반영한 내부 직원용 AI 제품 데이터 검증 도구입니다. "L"(Lotte)과 "Inspect"의 결합으로 명명된 이 플랫폼은 제휴사 및 그룹사로부터 받은 제품 데이터를 AI가 분류한 결과를 검토하고 검증하는 웹 기반 시스템입니다. 한국어 사용자와 PC 전용 환경을 위해 설계되었으며, 대시보드 중심의 사용자 경험을 제공합니다.

## User Preferences

- Preferred communication style: Simple, everyday language
- UI Language: Korean only
- Service Name: Lenspect
- Design: L.POINT brand identity with official colors (#009BFA primary, #E3EDFB secondary)
- Character: ELFI 토끼 캐릭터 활용 (다양한 상태별 아이콘 포함, SVG 기반 브랜드 아이콘 준비)
- Navigation: Dashboard-first approach (홈페이지 제거됨)
- Icons: ELFI 기반 기능별 아이콘 (에러, 로그인, 설정, 정보, 성공, 경고)
- Brand Assets: 공식 ELFI PNG 아이콘 파일들 첨부됨 (attached_assets 폴더)

## System Architecture

The application follows a monorepo structure with clear separation between client, server, and shared components:

- **Frontend**: React with TypeScript, using Vite for development and building
- **Backend**: Express.js with TypeScript
- **Database**: PostgreSQL with Drizzle ORM
- **Styling**: Tailwind CSS with shadcn/ui components
- **State Management**: TanStack Query for server state
- **Routing**: Wouter for client-side routing

## Key Components

### Frontend Architecture
- **Component Library**: shadcn/ui with Radix UI primitives for accessible components
- **Styling**: Tailwind CSS with CSS custom properties for theming
- **Build Tool**: Vite with React plugin and development error overlay
- **Type Safety**: Full TypeScript coverage with strict configuration

### Backend Architecture
- **Framework**: Express.js with middleware for JSON parsing and logging
- **Database Layer**: Drizzle ORM with PostgreSQL dialect
- **Storage**: Memory storage implementation with interface for future database integration
- **API**: RESTful endpoints for products, attributes, and verification batches

### Database Schema
The application uses four main entities:
- **Users**: Basic user authentication with username/password
- **Products**: Core product data with AI suggestions and verification status
- **Product Attributes**: Detailed attribute recommendations with confidence scores
- **Verification Batches**: Progress tracking for bulk verification tasks

## Data Flow

1. **Product Ingestion**: Products are received from affiliate companies with original categorization
2. **AI Classification**: AI system suggests category improvements and attribute values
3. **Category Verification**: Users review and modify AI-suggested categories
4. **Attribute Verification**: Users compare AI recommendations with existing database values
5. **Progress Tracking**: System tracks verification status and completion rates

## External Dependencies

### Core Dependencies
- **Database**: Neon Database serverless PostgreSQL
- **UI Components**: Radix UI primitives for accessibility
- **State Management**: TanStack Query for server state synchronization
- **Form Handling**: React Hook Form with Zod validation
- **Date Handling**: date-fns for date manipulation

### Development Tools
- **Build**: Vite with esbuild for production builds
- **Type Checking**: TypeScript with strict configuration
- **Database Migrations**: Drizzle Kit for schema management
- **Development Server**: Express with Vite middleware integration

## Deployment Strategy

The application is configured for deployment with:
- **Production Build**: Vite builds client assets to `dist/public`
- **Server Bundle**: esbuild bundles server code for Node.js runtime
- **Environment Variables**: Database URL configuration via environment variables
- **Static Serving**: Express serves built client assets in production

The architecture supports both development and production environments with appropriate middleware configuration for each context.