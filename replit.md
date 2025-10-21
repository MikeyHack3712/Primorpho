# Primorpho - Custom Web Development Platform

## Overview

Primorpho is a full-stack custom web development service platform designed to attract and convert high-value clients. The platform showcases professional web design services with a futuristic, neural-enhanced aesthetic, featuring contact forms, consultation booking, website auditing tools, mood board generation, and comprehensive client onboarding systems.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Core Technology Stack:**
- React 18 with TypeScript for type-safe component development
- Wouter for lightweight client-side routing
- Tailwind CSS with custom futuristic theme (neon accents, ultra-dark backgrounds)
- shadcn/ui component library for consistent UI patterns
- Vite as the build tool with hot module replacement

**State Management:**
- TanStack Query (React Query) for server state management and caching
- Local React state for component-level interactivity
- Session-based authentication state

**Design System:**
- Custom CSS variables for theming (neon cyan, purple, yellow accents)
- Orbitron, Rajdhani, and Inter font families for futuristic aesthetic
- Mobile-first responsive design with specific breakpoints
- Neural3D animations with mobile optimizations (reduced node count on small screens)

**Key Features:**
- Multi-page application with professional business pages (Home, Services, Portfolio, Process, Testimonials)
- Advanced UI components: chatbot, mood board generator, website audit tool
- Client onboarding workflow with intake forms and portal access
- Dual design modes: futuristic (default) and conservative (via `?style=conservative` parameter)

### Backend Architecture

**Runtime & Framework:**
- Node.js 18+ with Express.js web framework
- TypeScript with ES modules throughout
- Full type safety from database to API endpoints

**Database Layer:**
- PostgreSQL 16 as the primary database
- Neon Database serverless driver for connection pooling
- Drizzle ORM for type-safe database queries and migrations
- Schema includes: users, sessions, contact submissions, slot reservations, audit results, mood boards, consultations, clients, projects, milestones, deliverables, invoices

**Authentication & Authorization:**
- Dual authentication systems:
  1. Primorpho Auth (OpenID Connect) for client portal access
  2. Admin authentication with bcrypt password hashing (separate from client system)
- Express sessions with PostgreSQL storage (connect-pg-simple)
- Session TTL: 7 days for clients, 24 hours for admin
- HTTP-only cookies with SameSite protection

**API Design:**
- RESTful endpoints with proper HTTP status codes
- Rate limiting on critical endpoints (contact forms: 5/min, audits: 3/min, bookings: 3/min)
- Input validation using Zod schemas
- Request size limits (10MB payload cap)
- Timeout protection (30-second API limits)

**Security Measures:**
- bcrypt password hashing with cost factor 12
- SQL injection prevention via parameterized queries (Drizzle ORM)
- XSS protection headers (X-XSS-Protection, X-Content-Type-Options, X-Frame-Options)
- HTTPS enforcement in production (Strict-Transport-Security)
- Content Security Policy (CSP) in production mode
- Admin credentials validated from environment variables

**Email System:**
- Primary: SendGrid API for transactional emails
- Fallback: Gmail SMTP with nodemailer
- Email fallback logging for manual follow-up when delivery fails
- Professional HTML email templates for notifications

### External Dependencies

**Third-Party APIs:**
- **Google PageSpeed Insights API**: Website performance auditing (replaces direct Lighthouse implementation)
- **OpenAI API (GPT-4o)**: AI chatbot (Melie) with consultative sales approach
- **SendGrid API**: Primary email delivery service
- **Gmail SMTP**: Backup email delivery (requires app password)
- **Google Calendar API**: Optional consultation booking calendar integration (requires service account credentials)

**Payment Integration:**
- Stripe integration prepared (SDK installed, not fully implemented)
- PayPal SDK installed for future payment processing
- Invoice generation system with unique invoice numbers

**Environment Variables Required:**
- `DATABASE_URL`: PostgreSQL connection string (auto-provided by Neon/Railway/Vercel)
- `SENDGRID_API_KEY`: SendGrid authentication
- `GMAIL_USER`, `GMAIL_APP_PASSWORD`: Gmail SMTP fallback credentials
- `GOOGLE_PAGESPEED_API_KEY`: Website audit functionality
- `OPENAI_API_KEY`: AI chatbot (optional, falls back to rule-based responses)
- `ADMIN_USERNAME`, `ADMIN_PASSWORD_HASH`: Admin dashboard access
- `SESSION_SECRET`: Session encryption key (min 32 characters)
- `NODE_ENV`: Environment mode (development/production)
- `GOOGLE_CALENDAR_PRIVATE_KEY`, `GOOGLE_CALENDAR_CLIENT_EMAIL`: Optional calendar integration

**Build & Deployment:**
- Deployment platforms: Replit, Railway, Vercel (documented configurations)
- Build process: Vite for frontend, esbuild for backend bundling
- Production build outputs to `dist/` directory
- Docker support available with multi-stage builds
- Environment-specific configurations for security headers and HTTPS

**Notable Design Decisions:**
- Dual authentication systems keep admin and client access completely separate for security
- Fallback email system ensures business continuity if primary service fails
- Website audit uses Google PageSpeed API instead of running Lighthouse locally (avoids Chrome dependencies)
- Chatbot has intelligent fallback responses when OpenAI API is unavailable
- Mobile optimizations reduce animation complexity on small screens to prevent crashes
- Rate limiting prevents abuse without requiring complex infrastructure
- Session storage in PostgreSQL (not in-memory) for horizontal scalability