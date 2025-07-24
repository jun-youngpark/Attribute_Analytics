# L.POINT AI 제품 데이터 검증 플랫폼

## Overview

L.POINT 브랜드 아이덴티티를 반영한 내부 직원용 AI 제품 데이터 검증 도구입니다. 제휴사 및 그룹사로부터 받은 제품 데이터를 AI가 분류한 결과를 검토하고 검증하는 웹 기반 플랫폼으로, 한국어 사용자와 PC 전용 환경을 위해 설계되었습니다. 대시보드를 기본 랜딩 페이지로 하여 즉시 작업 현황을 확인할 수 있습니다.

## User Preferences

- Preferred communication style: Simple, everyday language (Korean)
- UI Language: Korean only
- Design: L.POINT brand identity with blue primary color scheme (#009BFA)
- Navigation: Hamburger menu sidebar with colorful icons
- Layout: Non-sticky header and sidebar that scroll together with page content

## Recent Development Progress (January 2025)

### Completed Features
1. **GNB Sidebar Navigation**
   - Hamburger menu layout with compact 224px width
   - Colorful icons: PieChart (분홍 #FF6B6B), ListChecks (민트 #4ECDC4), Sliders (파랑 #45B7D1)
   - Active state styling with L.POINT blue (#009BFA)
   - Proper spacing and Pretendard font

2. **Category Review Page Enhancement**
   - Table display increased from 5 to 20 items per page
   - Pagination system with "페이지 X / Y" indicator
   - Button renamed to "검토 저장 및 다음 →"
   - Auto-scroll to top on page change
   - Default UI state: all items pre-selected, AI recommendations as default dropdown values

3. **Layout and Scroll Behavior**
   - Header and sidebar scroll together with page content (non-sticky)
   - Proper spacing with 16px top padding, 4px bottom margin
   - Table headers on single line with appropriate column widths
   - Natural page scroll without internal table scrolling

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