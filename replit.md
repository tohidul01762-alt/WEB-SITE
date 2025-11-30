# TOHIDUL WEB HOUSE - Science Fiction Space-Themed Portfolio

## Overview

TOHIDUL WEB HOUSE is a visually stunning, science fiction space-themed portfolio website for MD TOHIDUL ISLAM. The application combines cutting-edge web technologies with cosmic-inspired aesthetics to create an immersive user experience. Built as a full-stack application, it features a React-based frontend with sophisticated animations and a Node.js/Express backend with PostgreSQL database integration for contact form submissions.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server, providing fast hot module replacement (HMR)
- Wouter for client-side routing (lightweight alternative to React Router)
- All frontend code resides in the `client/` directory

**UI Component System**
- Shadcn UI components with Radix UI primitives for accessible, customizable components
- Tailwind CSS for utility-first styling with extensive customization via `tailwind.config.ts`
- Custom theme system based on HSL color variables supporting a dark-mode-only space theme
- Typography system using Google Fonts: Orbitron (display), Rajdhani (body), and Share Tech Mono (technical)

**Animation & Visual Effects**
- Framer Motion for page transitions, component animations, and the signature "black hole" page transition effect
- Custom StarField component creating an animated cosmic background
- Glass-morphism effects and glow animations throughout the UI
- Parallax scrolling effects on the homepage

**State Management & Data Fetching**
- TanStack Query (React Query) for server state management and API communication
- React Hook Form with Zod validation for form handling
- Custom queryClient configuration with optimized caching strategies

**Design System**
- Follows detailed design guidelines in `design_guidelines.md`
- Consistent spacing system using Tailwind units (4, 8, 16, 24)
- Custom component variants for buttons, cards, and other UI elements
- Responsive design with mobile-first approach

### Backend Architecture

**Server Framework**
- Express.js web server with TypeScript
- HTTP server created via Node's `http` module to support potential WebSocket upgrades
- Middleware stack: JSON body parsing, URL encoding, request logging

**API Structure**
- RESTful API endpoints under `/api` prefix
- Contact form endpoints: POST `/api/contact` (submit), GET `/api/contact` (retrieve)
- Validation using Zod schemas shared between client and server

**Storage Layer**
- Abstracted storage interface (`IStorage`) allowing for multiple implementations
- Currently using `MemStorage` (in-memory storage) for development
- Designed to swap to database-backed storage (`DbStorage` with Drizzle ORM)
- User and contact message entities defined in `shared/schema.ts`

**Build & Deployment**
- Custom build script (`script/build.ts`) using esbuild for server bundling
- Vite build for client-side assets
- Production server serves static files from `dist/public`
- Allowlist-based dependency bundling to optimize cold start times

### Data Model

**Database Schema** (PostgreSQL via Drizzle ORM)
- `users` table: id (UUID), username (unique), password
- `contact_messages` table: id (UUID), name, email, message, created_at timestamp
- Schema definitions using Drizzle ORM's `pgTable` with type inference
- Zod schemas generated from Drizzle schemas for runtime validation

**Type Safety**
- Shared types between frontend and backend via `shared/` directory
- Drizzle-Zod integration for automatic schema-to-validation conversion
- TypeScript strict mode enabled across the entire codebase

### Routing & Navigation

**Page Structure**
- Home (`/`) - Hero section with immersive space experience
- About (`/about`) - Skills, timeline, and statistics
- Projects (`/projects`) - Portfolio showcase with project cards
- Contact (`/contact`) - Contact form with validation
- 404 (`/not-found`) - Custom animated error page

**Navigation Features**
- Fixed navigation bar with glass-morphism effect
- Custom black hole transition effect between pages
- Mobile-responsive hamburger menu
- Active route highlighting

## External Dependencies

### Core Framework Dependencies
- **@neondatabase/serverless**: PostgreSQL database driver (optimized for serverless)
- **drizzle-orm**: TypeScript ORM for database operations
- **drizzle-kit**: Database migration and schema management tool
- **express**: Web server framework
- **vite**: Frontend build tool and development server
- **react**: UI library
- **typescript**: Type system for JavaScript

### UI & Animation Libraries
- **@radix-ui/***: Comprehensive collection of accessible UI primitives (accordion, dialog, dropdown, etc.)
- **framer-motion**: Animation library for React components
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Type-safe variant styling
- **lucide-react**: Icon library

### Form & Validation
- **react-hook-form**: Form state management and validation
- **@hookform/resolvers**: Integration adapters for validation libraries
- **zod**: TypeScript-first schema validation
- **drizzle-zod**: Generate Zod schemas from Drizzle tables

### Data Fetching & State
- **@tanstack/react-query**: Asynchronous state management for server data
- **wouter**: Lightweight routing for React

### Development Tools
- **@replit/vite-plugin-***: Replit-specific development enhancements
- **tsx**: TypeScript execution for development scripts
- **autoprefixer**: CSS vendor prefixing
- **postcss**: CSS transformation tool

### Font Loading
- Google Fonts CDN for Orbitron, Rajdhani, and Share Tech Mono families
- Loaded via `<link>` tags in `client/index.html` with preconnect optimization

### Database Configuration
- PostgreSQL database via `DATABASE_URL` environment variable
- Connection configured in `drizzle.config.ts`
- Migrations stored in `./migrations` directory
- Schema defined in `./shared/schema.ts`