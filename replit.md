# Overview

Clash Pick & Ban Arena (CPBA) is a web application for creating randomized pick and ban drafts inspired by Clash of Clans gameplay mechanics. The application allows users to generate random combinations of troops, spells, heroes, and equipment with various game modes including Chaos Mode, Themed Mode, Hardcore Mode, and Challenge Roulette. Users can play solo with randomized picks or engage in multiplayer draft modes where players take turns picking and banning units.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **React with TypeScript**: Modern component-based UI built with React 18 and TypeScript for type safety
- **Vite Build System**: Fast development server and optimized production builds
- **Wouter Routing**: Lightweight client-side routing for single-page application navigation
- **Shadcn/UI Components**: Comprehensive UI component library with Radix UI primitives and Tailwind CSS styling
- **Framer Motion**: Animation library for smooth transitions, card flips, and draft animations
- **TanStack Query**: Data fetching, caching, and synchronization for API calls
- **Gaming Theme**: Custom CSS variables and Tailwind configuration for gaming-specific colors and styling

## Backend Architecture
- **Express.js Server**: RESTful API server with middleware for JSON parsing, CORS, and error handling
- **TypeScript**: Type-safe server-side development with ESM modules
- **Drizzle ORM**: Type-safe database operations with PostgreSQL support
- **Session Management**: Express sessions with PostgreSQL storage for persistent user state
- **Storage Layer**: Abstracted storage interface for users, units, challenges, and pick/ban sessions

## Authentication System
- **Replit Auth Integration**: OpenID Connect authentication with Replit's identity provider
- **Passport.js**: Authentication middleware with custom strategy implementation
- **JWT Token Handling**: Secure token management and session validation
- **User Management**: Automatic user creation and profile management on first login

## Database Design
- **PostgreSQL**: Primary database with Neon serverless hosting
- **Drizzle Schema**: Type-safe schema definitions with relations and constraints
- **Core Tables**:
  - Users: Profile information, stats, and progression tracking
  - Units: Game units (troops, spells, heroes, equipment) with metadata
  - Challenges: Community-submitted and system challenges
  - Pick/Ban Sessions: Game session data with picks, bans, and results
  - User Challenges: Progress tracking for challenge completion

## Game Logic Architecture
- **Randomization Engine**: Algorithm for generating balanced pick/ban combinations
- **Game Mode System**: Configurable game modes with different rules and constraints
- **Challenge System**: User-generated and system challenges with difficulty ratings
- **Statistics Tracking**: User progression, win rates, and achievement tracking

# External Dependencies

## Database and Infrastructure
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling
- **Replit Hosting**: Development and deployment platform with built-in authentication

## UI and Styling
- **Tailwind CSS**: Utility-first CSS framework with custom gaming theme
- **Radix UI**: Accessible component primitives for complex UI elements
- **Lucide React**: Icon library for consistent iconography

## Development Tools
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS processing with Tailwind and Autoprefixer plugins
- **TypeScript**: Static type checking across frontend and backend

## Runtime Libraries
- **TanStack React Query**: Server state management and caching
- **React Hook Form**: Form handling with validation
- **Zod**: Runtime type validation and schema parsing
- **Date-fns**: Date manipulation and formatting utilities