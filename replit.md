# Primorpho - Custom Web Development Platform

## Overview

Primorpho is a professional web development service platform designed to attract and convert high-value business clients. The platform combines a futuristic, neural-themed design with comprehensive business tools including contact forms, website audits, consultation booking, mood board generation, and a full client onboarding system. Built as a modern full-stack application, it serves both as a marketing website and an operational platform for managing client relationships and projects.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript and ES modules
- **Routing**: Wouter for lightweight client-side routing
- **UI Framework**: Tailwind CSS with shadcn/ui component library
- **State Management**: TanStack Query (React Query) for server state synchronization
- **Build System**: Vite with TypeScript compilation and hot module replacement
- **Styling Approach**: CSS-in-JS with Tailwind utilities, custom CSS variables for theming
- **Design System**: Dual-theme support (futuristic neural theme and conservative professional theme) selectable via URL parameter
- **3D Graphics**: React Three Fiber with Drei helpers for interactive 3D elements (Neural3D component)

### Backend Architecture
- **Runtime**: Node.js 18+ with Express.js framework
- **Language**: TypeScript with strict type checking, ES module syntax throughout
- **API Design**: RESTful endpoints with comprehensive validation
- **Session Management**: express-session with PostgreSQL store (connect-pg-simple)
- **Authentication**: Dual system - Primorpho Auth (OpenID Connect) for client portal, separate bcrypt-based admin authentication
- **Rate Limiting**: In-memory request tracking with configurable windows per endpoint
- **Security**: HTTP security headers, CORS configuration, input validation with Zod schemas

### Data Storage Solutions
- **Database**: PostgreSQL with Neon Database serverless driver
- **ORM**: Drizzle ORM with type-safe schema definitions
- **Schema Design**: 
  - Core tables: users, sessions, clients, projects, invoices
  - Business tables: contact_submissions, slot_reservations, audit_results, mood_boards, consultations
  - Project management: project_milestones, deliverables, project_notes, project_updates, project_status_history
- **Connection Pooling**: Neon serverless pool for optimized connections
- **Migrations**: Drizzle Kit for schema management

### Authentication & Authorization
- **Client Authentication**: Primorpho Auth with OpenID Connect integration for client portal access
- **Admin Authentication**: Separate bcrypt-based system with session tokens, environment-driven credentials
- **Password Security**: bcrypt with cost factor 12 for new passwords, legacy SHA-256 support for migration
- **Session Storage**: PostgreSQL-backed sessions with 7-day TTL, HTTP-only cookies with SameSite protection
- **Authorization Pattern**: Middleware-based (isAuthenticated, requireAdminAuth) for route protection

## External Dependencies

### Third-Party APIs
- **Google PageSpeed Insights API**: Website performance audits and Core Web Vitals analysis
- **OpenAI GPT-4**: AI-powered chatbot (Melie) with fallback to rule-based responses when API unavailable
- **Google Calendar API**: Optional integration for consultation booking (via service account with JWT auth)

### Email Services
- **SendGrid**: Primary email delivery system for notifications and client communications
- **Gmail SMTP**: Fallback email service via nodemailer with App Password authentication
- **Email Fallback Strategy**: Attempts SendGrid first, falls back to Gmail SMTP, logs failures for manual follow-up

### Payment Integration
- **PayPal SDK**: Server-side integration for payment processing (installed but implementation pending)
- **Stripe**: Client-side integration libraries installed for future payment features

### Development Tools
- **Replit Integration**: Vite plugin for runtime error overlay and cartographer (development only)
- **TypeScript**: Strict type checking with incremental builds
- **ESLint & Prettier**: Code quality and formatting (configuration present)

### Key Environment Variables Required
- `DATABASE_URL`: PostgreSQL connection string (auto-provided by Neon/Replit)
- `OPENAI_API_KEY`: For AI chatbot functionality (optional, has fallback)
- `SENDGRID_API_KEY`: For email notifications
- `GMAIL_USER` & `GMAIL_APP_PASSWORD`: Fallback email service
- `GOOGLE_PAGESPEED_API_KEY`: Website audit functionality
- `ADMIN_USERNAME` & `ADMIN_PASSWORD_HASH`: Admin dashboard access (production security)
- `SESSION_SECRET`: Session encryption key
- `GOOGLE_CALENDAR_PRIVATE_KEY` & `GOOGLE_CALENDAR_CLIENT_EMAIL`: Optional calendar integration

### Build & Deployment
- **Build Process**: Vite for frontend bundling, esbuild for server-side bundling
- **Deployment Targets**: Configured for Replit deployment with Railway/Vercel alternatives documented
- **Production Optimization**: Code splitting, tree shaking, minification via Vite
- **Static Assets**: Served from dist/public in production, Vite dev server in development