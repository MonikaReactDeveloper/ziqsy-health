# Ziqsy - Health Management Platform

## Overview

Ziqsy is a modern health management platform that combines traditional medicine with AI-powered personalization. The application features a React frontend with a Node.js/Express backend, utilizing PostgreSQL for data storage and modern web technologies for a comprehensive health optimization experience.

## System Architecture

The application follows a monorepo structure with clear separation between client and server code:

- **Frontend**: React with TypeScript, Vite for build tooling, Tailwind CSS for styling
- **Backend**: Node.js with Express, PostgreSQL database via Drizzle ORM
- **Shared**: Common schema definitions and types
- **UI**: Modern component library using Radix UI primitives with shadcn/ui styling

## Key Components

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite with custom configuration for development and production
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query for server state management
- **Styling**: Tailwind CSS with custom design system
- **UI Components**: Radix UI primitives with shadcn/ui component library
- **Forms**: React Hook Form with Zod validation
- **Animation**: Framer Motion for smooth animations

### Backend Architecture
- **Runtime**: Node.js with Express server
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Authentication**: Session-based (infrastructure ready)
- **Email**: SendGrid integration for notifications
- **File Processing**: Excel/PDF generation capabilities
- **Validation**: Zod for runtime type checking and validation

### Database Schema
The application uses three main tables:
- `users`: Basic user authentication (id, username, password)
- `early_access_signups`: Email capture for early access users
- `investor_interests`: Contact forms for investor inquiries

### API Structure
RESTful API endpoints:
- `POST /api/early-access`: Early access signup
- `GET /api/early-access`: Retrieve signups (admin)
- `POST /api/investor-interest`: Investor inquiry submission
- `GET /api/export/early-access`: Excel export functionality

## Data Flow

1. **User Interaction**: Users interact with React components
2. **Form Submission**: React Hook Form handles validation with Zod schemas
3. **API Requests**: TanStack Query manages API calls to Express backend
4. **Data Persistence**: Express routes validate and store data via Drizzle ORM
5. **Email Notifications**: SendGrid sends notifications for new inquiries
6. **Real-time Updates**: Query invalidation updates UI state

## External Dependencies

### Core Dependencies
- **@neondatabase/serverless**: PostgreSQL connection pooling
- **@sendgrid/mail**: Email service integration
- **@tanstack/react-query**: Server state management
- **drizzle-orm**: Type-safe ORM
- **framer-motion**: Animation library
- **react-hook-form**: Form handling
- **zod**: Schema validation

### UI Dependencies
- **@radix-ui/***: Unstyled, accessible UI primitives
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Type-safe CSS variants
- **clsx**: Conditional class names

### Development Dependencies
- **vite**: Fast build tool and dev server
- **typescript**: Type checking
- **tsx**: TypeScript execution
- **esbuild**: JavaScript bundler for production

## Deployment Strategy

### Development
- Uses Vite dev server with HMR
- Express server with automatic restart via tsx
- PostgreSQL database with Drizzle migrations
- Port 5000 for local development

### Production
- Vite builds optimized static assets
- esbuild bundles server code for Node.js
- Neon PostgreSQL for database hosting
- Replit deployment with autoscale configuration

### Environment Configuration
- `DATABASE_URL`: PostgreSQL connection string
- `SENDGRID_API_KEY`: Email service authentication
- `NODE_ENV`: Environment detection

## Changelog

Changelog:
- June 13, 2025. Initial setup
- June 13, 2025. Implemented neutral light blue color theme across entire website
- June 13, 2025. Added background-sensitive navigation that adapts text color based on section backgrounds

## User Preferences

Preferred communication style: Simple, everyday language.