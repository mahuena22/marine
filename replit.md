# Overview

COMATRA FISH MARINE is a professional website for a sustainable fishing and innovative aquaculture company operating in West Africa (Côte d'Ivoire, Benin, and Togo). The site serves as a digital presence for the company to showcase their products, services, and commitment to sustainable fishing practices while facilitating customer communication and business development.

The application is built as a full-stack web solution with a React frontend and Express.js backend, designed to handle contact forms, newsletter subscriptions, and provide comprehensive information about the company's operations, products, and partnerships.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

The frontend uses a modern React 18 application built with TypeScript and Vite for fast development and optimized builds. The architecture follows a component-based design pattern with:

- **Routing**: Uses Wouter for lightweight client-side routing
- **State Management**: React Query (TanStack Query) for server state management
- **UI Framework**: Custom component library built on Radix UI primitives with Tailwind CSS for styling
- **Design System**: Ocean-themed color palette with Montserrat for headings and Roboto for body text
- **Form Handling**: React Hook Form with Zod validation for type-safe form management

## Backend Architecture

The backend is an Express.js server that provides:

- **API Routes**: RESTful endpoints for contact form submissions and newsletter subscriptions
- **Email Service**: SendGrid integration for transactional emails
- **Database Integration**: Prepared for PostgreSQL with Drizzle ORM
- **Development Tools**: Vite integration for hot module replacement in development

## Data Storage Design

The database schema supports:

- **User Management**: Basic user authentication system (prepared for future use)
- **Contact Submissions**: Stores contact form data with RGPD consent tracking
- **Newsletter Subscriptions**: Manages email subscriptions with active status tracking
- **Schema Validation**: Zod schemas ensure data integrity and type safety

## Component Structure

The application follows a structured component organization:

- **Layout Components**: Header with responsive navigation and footer with company information
- **UI Components**: Reusable components built on Radix UI (buttons, cards, forms, dialogs)
- **Page Components**: Individual pages for home, about, products, agencies, partners, blog, and contact
- **Specialized Components**: Product cards, agency cards, blog cards, Google Maps integration, and counter animations

## Styling and Design

Uses a comprehensive design system with:

- **CSS Framework**: Tailwind CSS with custom configuration
- **Color Palette**: Ocean-themed blues ranging from dark navy to light pastels
- **Typography**: Google Fonts integration with Montserrat and Roboto
- **Responsive Design**: Mobile-first approach with breakpoint-specific layouts
- **Accessibility**: ARIA labels, focus states, and semantic HTML structure

# External Dependencies

## Email Service
- **SendGrid**: Handles transactional emails for contact forms and newsletters
- Configuration requires SENDGRID_API_KEY and sender email addresses

## Database
- **PostgreSQL**: Primary database (can be provisioned via Neon or other providers)
- **Drizzle ORM**: Type-safe database operations and migrations
- Connection configured via DATABASE_URL environment variable

## Maps Integration
- **Google Maps API**: Interactive maps for agency locations
- Requires GOOGLE_MAPS_API_KEY for proper functionality

## UI and Styling
- **Radix UI**: Accessible component primitives for complex UI elements
- **Tailwind CSS**: Utility-first CSS framework for rapid styling
- **Lucide React**: Icon library for consistent iconography
- **Google Fonts**: Web font loading for Montserrat and Roboto

## Development Tools
- **Vite**: Build tool and development server with HMR
- **TypeScript**: Type safety throughout the application
- **React Query**: Server state management and caching
- **React Hook Form**: Form state management and validation
- **Wouter**: Lightweight routing solution

## Deployment Preparation
- **Vercel/Netlify Ready**: Configured for serverless deployment
- **Environment Variables**: Proper separation of configuration from code
- **SEO Optimization**: Meta tags, Open Graph, and Twitter Card support