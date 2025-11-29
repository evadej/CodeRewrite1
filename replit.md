# STEELS CASE - Rust Case Opening Platform

## Overview

STEELS CASE is a gaming marketplace application inspired by CS:GO case opening sites and Rust marketplaces. It provides a dark, immersive interface for users to open virtual cases and win in-game skins/items. The platform features a roulette-style case opening system, contract mechanics, and upgrade functionality.

The application is built as a full-stack TypeScript project with a React frontend and Express backend, designed for a gaming audience with emphasis on visual excitement and premium user experience.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18+ with TypeScript, using Vite as the build tool and development server.

**UI Component Library**: shadcn/ui components built on Radix UI primitives, providing accessible and customizable UI elements. The design system follows a dark gaming aesthetic with custom color schemes defined in Tailwind CSS.

**Styling Approach**: Tailwind CSS with custom design tokens for gaming-themed colors (gaming-green, gaming-orange) and effects (glass morphism, glow effects). The design guidelines emphasize dark backgrounds, atmospheric lighting, and premium visual feedback.

**State Management**: 
- Zustand for client-side user state (authentication, balance, history) with persistence to localStorage
- TanStack Query (React Query) for server state management and API data fetching
- React Hook Form with Zod validation for form handling

**Routing**: Wouter for lightweight client-side routing

**Key Design Principles**:
- Dark mode first with gaming marketplace aesthetic
- Glass morphism effects for panels and cards
- Gradient accents for CTAs and high-value items
- Typography: Space Grotesk for headings/UI, Inter for body text
- Responsive grid layouts with mobile-first approach

### Backend Architecture

**Framework**: Express.js with TypeScript, running on Node.js

**Server Structure**: 
- Single HTTP server created with Node's `http` module
- Express middleware for JSON parsing and URL encoding
- Custom logging middleware for request/response tracking
- Static file serving for production builds

**API Design**: RESTful endpoints under `/api` prefix:
- `GET /api/cases` - Retrieve all available cases
- `GET /api/cases/:id` - Get specific case details
- `POST /api/open/:caseId` - Open a case and receive random drop

**Data Layer**: Currently using in-memory storage (server/storage.ts) with hardcoded case data. The schema is defined using Zod for runtime validation.

**Build Process**: Custom esbuild configuration that bundles server code and Vite-built client into a production-ready distribution, with selective dependency bundling to optimize cold start times.

### Data Models

**Case Schema**:
- id, name, price, rarity (common/rare/epic/legendary)
- image URL, tag (e.g., "Рулетка", "Контракт")
- drops array with individual drop chances

**Drop Schema**:
- name, chance (percentage), rarity tier

**User Schema** (client-side only):
- username, balance, authentication status
- history array tracking opened cases and received items

**Drop Probability System**: Weighted random selection based on chance percentages defined in each case's drops array.

### External Dependencies

**UI Framework & Components**:
- React and React DOM for component rendering
- Radix UI primitives (@radix-ui/react-*) for accessible component foundations
- shadcn/ui component patterns
- Wouter for routing

**Form & Validation**:
- react-hook-form for form state management
- @hookform/resolvers for validation integration
- Zod for schema validation (runtime and compile-time)
- drizzle-zod for database schema validation

**State & Data Fetching**:
- Zustand for global state with persistence middleware
- TanStack Query for server state and caching

**Styling & UI**:
- Tailwind CSS for utility-first styling
- class-variance-authority for component variants
- clsx and tailwind-merge for conditional classes
- react-icons (si-*) for social media icons
- Lucide React for UI icons
- embla-carousel-react for carousels

**Database (Configured but not yet connected)**:
- Drizzle ORM as the database toolkit
- @neondatabase/serverless for PostgreSQL connection
- The drizzle.config.ts and schema.ts files are present, indicating planned PostgreSQL integration via Neon
- Currently using in-memory storage as a placeholder

**Build & Development Tools**:
- Vite for frontend bundling and dev server
- esbuild for server-side bundling
- tsx for TypeScript execution
- TypeScript for type safety across the stack

**Session Management (Installed but not implemented)**:
- express-session and connect-pg-simple packages present
- Indicates planned server-side session storage with PostgreSQL

**Development Environment**:
- Replit-specific plugins for runtime error overlay, dev banner, and cartographer
- Custom Vite configuration for Replit environment

**Font Resources**:
- Google Fonts: Space Grotesk (400-800 weights) and Inter (400-700 weights)

### Architectural Decisions

**Monorepo Structure**: Client and server code coexist in a single repository with shared types in `/shared` directory, enabling type safety across the full stack while keeping deployment simple.

**In-Memory Storage**: Currently using hardcoded data in server/storage.ts instead of a database. This simplifies initial development but indicates a future migration path to PostgreSQL (as evidenced by Drizzle configuration).

**Type-Safe API**: Zod schemas in shared directory provide runtime validation and TypeScript types, ensuring API contracts are enforced at both compile-time and runtime.

**Client-Side User State**: User authentication and balance management currently handled entirely in the browser with localStorage persistence. No server-side authentication implemented yet, though packages (express-session, connect-pg-simple) are installed for future implementation.

**Optimistic UI Updates**: Frontend updates user balance and history immediately, assuming operations succeed. This provides instant feedback for better UX in a gaming context.

**Static Build Process**: Production builds compile both frontend (Vite) and backend (esbuild) into a `dist` folder, with selective dependency bundling to reduce cold start times on serverless platforms.

**Design System Integration**: Heavy use of CSS custom properties and Tailwind configuration to implement the gaming aesthetic, with specific color schemes, shadows, and effects defined centrally.