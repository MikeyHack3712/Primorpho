# Primorpho - Custom Web Development Platform

## Overview

Primorpho is a full-stack web application designed to showcase custom web development services with a futuristic, neural-enhanced theme. The platform aims to attract wealthy business clients by emphasizing expertise, strategic partnerships, and measurable results. It features client portfolio displays, service packages, contact forms, a website audit tool, and an admin dashboard for managing submissions and reservations. The core vision is to provide handcrafted, conversion-focused websites that act as a business's best salesperson.

## User Preferences

Preferred communication style: Simple, everyday language.

## Recent Changes (August 2025)

**Pricing Structure Overhaul:**
- Redesigned entire pricing approach from "packages" to "Strategic Investment Levels"
- Changed package names: Foundation ($3,500), Growth Engine ($6,000), Market Leader ($12,000)
- Added "Starting at" pricing to emphasize consultation-driven approach
- Enhanced value propositions focusing on ROI and business outcomes
- Updated all forms, chatbots, and AI responses with new structure
- Improved button text wrapping on homepage for better mobile experience

**Copy and Messaging Updates:**
- Removed promises about outcomes outside direct control (sales numbers, traffic growth)
- Updated language to emphasize commitment to understanding client vision
- Focus on building smooth, functional, and reliable websites
- Emphasize quality design and development standards
- Changed AI assistant name from Sarah to Melie

**New Features:**
- Implemented personalized user greeting with dynamic time-of-day backgrounds
- Greeting component shows different messages and visual themes based on current time
- Optional user name storage for personalized experience
- Time-aware messaging and visual styling

## System Architecture

### UI/UX Decisions
- **Theme**: Custom futuristic cyberpunk theme with neon accents (cyan, purple, yellow) and dark mode design.
- **Visuals**: Glass morphism effects, neural grid backgrounds, animated scanner lines, and subtle tech animations.
- **Responsiveness**: Mobile-first approach with optimized spacing and typography for all screen sizes.
- **Interactivity**: Hover effects, animations, and interactive elements.
- **Branding**: Consistent use of Primorpho branding, professional typography (Orbitron), and a refined logo without excessive effects.
- **Design Consistency**: Unified card styling, button designs, and color schemes across all pages.

### Technical Implementations
- **Frontend**: React 18 with TypeScript, Vite for bundling, Wouter for routing, Tailwind CSS for styling (with shadcn/ui), React Query for server state, and React Hook Form with Zod for forms.
- **Backend**: Node.js with Express.js.
- **Database**: Drizzle ORM with PostgreSQL.
- **Authentication**: Replit Auth with OpenID Connect for user management and session-based authentication.
- **Email Service**: SendGrid for notifications, with Gmail SMTP fallback.

### Feature Specifications
- **Core Pages**: Cover (immersive entrance), Home (service intro, CTAs), Services (package offerings), Portfolio (project showcases), About (developer background), Contact (multi-purpose form, audit request), Tools (website audit), Admin (dashboard).
- **Authentication**: Secure admin routes with user role validation and bcrypt password hashing.
- **Data Flow**: Structured flows for contact form submissions, audit tool requests, and slot reservations, including database storage and email notifications.
- **Audit Tool**: Integrates Google PageSpeed Insights API for authentic Core Web Vitals and performance metrics, with a professional analysis fallback.
- **AI Assistant**: OpenAI-powered chatbot for guiding users and providing information on services and pricing.
- **Deployment**: Replit hosting with autoscale, Node.js production server, and environment configuration for API keys and database connections.

## External Dependencies

- **@neondatabase/serverless**: PostgreSQL connection for Neon database.
- **drizzle-orm**: Type-safe database ORM.
- **@tanstack/react-query**: Server state management.
- **@sendgrid/mail**: Email service integration.
- **passport**: Authentication middleware.
- **@radix-ui/***: Accessible UI primitives.
- **tailwindcss**: Utility-first CSS framework.
- **class-variance-authority**: Component variant management.
- **lucide-react**: Icon library.
- **googleapis**: Google Calendar API integration.
- **nodemailer**: Email sending for Gmail SMTP.
- **openai**: AI chatbot functionality.