# AI Product Data Verification Platform

## Overview

This is a web-based internal tool for employees to verify and review AI-classified product data received from various affiliate and group companies. The application is built as a full-stack TypeScript application with a React frontend and Express backend, designed specifically for Korean-speaking users and PC-only usage.

## User Preferences

Preferred communication style: Simple, everyday language.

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