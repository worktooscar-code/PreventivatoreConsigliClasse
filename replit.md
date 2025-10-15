# ProspettoMetro Consigli di Classe Romagnosi

## Overview

This is an educational administrative tool for ISIS G.D. Romagnosi that calculates teacher workload hours for class council activities. The application allows teachers to input their class distribution (total classes, first-year classes, fifth-year classes, and DA students) and automatically calculates their total engagement hours based on institutional formulas. The system stores calculation history in a database and provides print-ready reports for administrative purposes.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React with TypeScript, built using Vite as the build tool and development server.

**UI Component Library**: shadcn/ui (New York style variant) - a collection of re-usable components built on Radix UI primitives. This provides accessible, customizable components that align with the Material Design-inspired institutional design system.

**Styling Approach**: Tailwind CSS with a custom design system featuring:
- Deep institutional blue primary color (220 70% 45%) for trust and professionalism
- Inter font family for optimal form readability
- Custom spacing primitives and container strategies optimized for forms
- Full dark mode support with carefully designed color tokens
- CSS variables for flexible theming

**State Management**: 
- React Hook Form with Zod validation for form state
- TanStack Query (React Query) for server state management and caching
- React Context for theme management (light/dark mode)

**Routing**: Wouter - a minimalist routing solution for React

**Form Validation**: Zod schemas for runtime type validation, with cross-field validation (e.g., ensuring first-year + fifth-year classes don't exceed total classes)

### Backend Architecture

**Runtime**: Node.js with Express.js framework

**API Design**: RESTful JSON API with three main endpoints:
- POST `/api/calculations` - Create new calculation
- GET `/api/calculations` - Retrieve all calculations
- GET `/api/calculations/:id` - Retrieve specific calculation

**Error Handling**: Centralized error middleware with Zod validation error handling for detailed client feedback

**Development Features**:
- Request/response logging middleware
- Vite integration for HMR in development
- Separate build process for production (esbuild for server, Vite for client)

### Data Layer

**ORM**: Drizzle ORM configured for PostgreSQL dialect

**Database**: Configured for Neon serverless PostgreSQL (using WebSocket connections via `@neondatabase/serverless`)

**Schema Design**: Single table `teacher_calculations` with fields:
- `id` (serial primary key)
- `teacherName` (varchar, required)
- `totalClasses` (integer, required)
- `firstYearClasses` (integer, required)
- `fifthYearClasses` (integer, required)
- `daStudents` (integer, required)
- `totalHours` (integer, required - calculated client-side before storage)
- `createdAt` (timestamp with default now)

**Validation Layer**: Drizzle-Zod integration for automatic schema-to-Zod conversion, ensuring consistency between database schema and runtime validation

**Storage Pattern**: Repository pattern with `IStorage` interface allowing for potential storage backend swapping (currently implemented as `DatabaseStorage`)

### Business Logic

**Calculation Formula** (implemented client-side):
- Base hours: `totalClasses * 5`
- First-year bonus: `firstYearClasses * 1`
- Fifth-year bonus: `fifthYearClasses * 1`
- Total: Sum of all three components

The calculation is performed in the React component and the result is persisted to the database along with input parameters.

## External Dependencies

### Core Framework Dependencies
- **React 18** - UI library
- **Express.js** - Web server framework
- **TypeScript** - Type safety across the stack
- **Vite** - Build tool and dev server

### Database & ORM
- **Drizzle ORM** (`drizzle-orm`, `drizzle-kit`) - Type-safe ORM
- **@neondatabase/serverless** - Neon PostgreSQL serverless driver with WebSocket support
- **ws** - WebSocket implementation for Neon connection

### UI Component Libraries
- **Radix UI** - Extensive collection of unstyled, accessible component primitives (accordion, dialog, dropdown, select, etc.)
- **shadcn/ui** - Pre-styled Radix UI components following the design system
- **Lucide React** - Icon library
- **Tailwind CSS** - Utility-first CSS framework

### Form & Validation
- **React Hook Form** - Form state management
- **@hookform/resolvers** - Validation resolver integration
- **Zod** - Schema validation
- **drizzle-zod** - Drizzle to Zod schema conversion

### State Management & Data Fetching
- **TanStack Query (React Query)** - Server state management, caching, and synchronization

### Styling & Utilities
- **class-variance-authority** - Component variant management
- **clsx** - Conditional className utility
- **tailwind-merge** - Tailwind class merging utility
- **date-fns** - Date manipulation utilities

### Development Tools
- **@replit/vite-plugin-runtime-error-modal** - Development error overlay
- **@replit/vite-plugin-cartographer** - Replit integration (development only)
- **@replit/vite-plugin-dev-banner** - Development banner (development only)

### Build Tools
- **esbuild** - Server bundle compilation for production
- **tsx** - TypeScript execution for development server
- **PostCSS** & **Autoprefixer** - CSS processing

### Additional Libraries
- **cmdk** - Command palette component
- **embla-carousel-react** - Carousel component
- **react-day-picker** - Date picker component
- **recharts** - Charting library (included but may not be actively used)
- **vaul** - Drawer component
- **input-otp** - OTP input component
- **react-resizable-panels** - Resizable panel layouts