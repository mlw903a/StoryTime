# Overview

This is an interactive children's book reading application with authenticated user accounts that provides immersive read-aloud experiences across multiple devices. The app features Replit Auth login (Google, GitHub, Apple, email/password), audio narration, page navigation controls, customizable reading settings, and touch/gesture interactions. Built as a full-stack web application, it showcases three books: "Good to Go", "My Tiny Tiger", and "Here".

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **UI Components**: Radix UI primitives with shadcn/ui component library for consistent, accessible design
- **Styling**: Tailwind CSS with custom color scheme optimized for children's books (warm cream backgrounds, soft blues)
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: React Query for server state and local React state for UI interactions
- **Audio Handling**: Custom useAudio hook with HTML5 Audio API for narration playback

## Backend Architecture
- **Server**: Express.js with TypeScript
- **Authentication**: Replit Auth with OpenID Connect (supports Google, GitHub, Apple, email/password)
- **Session Management**: PostgreSQL-backed sessions via connect-pg-simple (7-day TTL)
- **API Design**: RESTful endpoints for books, pages, and authenticated user operations
- **Data Storage**: In-memory storage implementation with user/subscriber management
- **Development Setup**: Vite middleware integration for hot reloading in development

## Authentication & Access Control System
- **Authentication Provider**: Replit Auth (OpenID Connect) with multi-provider support:
  - Google OAuth
  - GitHub OAuth
  - Apple OAuth
  - Email/password authentication
- **Session Management**: 
  - PostgreSQL-backed sessions (7-day expiration)
  - Automatic token refresh for expired access tokens
  - Secure session cookies (httpOnly, secure, sameSite)
- **User Flow**:
  1. Unauthenticated users see landing page with login options
  2. Users log in via Replit Auth → redirected to subscribe page or library
  3. Whitelisted users receive automatic free access
  4. Non-whitelisted users complete $9.99 one-time payment via Stripe
  5. Access persists across all devices using same Replit account
- **Payment Gateway**: Stripe Payment Intents for one-time $9.99 purchase
- **Email Collection**: Mailchimp integration for subscriber management (audience ID: ce771a1189)
- **Access Control**: 
  - All protected routes require authentication via isAuthenticated middleware
  - AccessControl component wraps book routes and verifies user access
  - Fail-closed: denies access on backend errors or missing auth
- **Security Features**:
  - Server-side authentication required for all subscription/payment endpoints
  - Server-side price validation (prevents client-side manipulation)
  - Payment verification (validates amount, currency, user ID, and status)
  - User ID linked to all subscriptions/payments
  - Session-based auth prevents token theft
- **Email Whitelist**: Admin can grant free access via `FREE_ACCESS_EMAILS` in `server/routes.ts`
  - Current whitelisted emails: test-free@example.com, zane@oceanbags.com, mark@oceanbags.com
  - Whitelisted users bypass payment when authenticated
  - Useful for gifting access to friends, family, teachers, or reviewers

## Component Structure
- **Landing**: Landing page for unauthenticated users with login buttons and book preview
- **Subscribe**: Subscription page for authenticated users without access (payment flow)
- **Library**: Book selection page (wooden bookshelf) for authenticated users with access
- **BookViewer**: Main reading interface with gesture support and responsive design
- **AudioControls**: Media player with play/pause, seeking, volume, and auto-advance features
- **BookHeader**: Navigation and settings access with page counter
- **SettingsPanel**: User preferences for auto-advance, text visibility, and playback speed
- **AccessControl**: Protected route wrapper that verifies authentication and access
- **ReadingModeSelector**: Mode selection page (listen-and-read vs read-by-myself)

## Data Models
- **User**: Authenticated user account (id, email, firstName, lastName, profileImageUrl, timestamps)
- **Session**: PostgreSQL-backed session data (session ID, user data, expiry)
- **Subscriber**: Email subscriber linked to user (userId, email, hasAccess, stripePaymentIntentId, createdAt)
- **Book**: Contains metadata (title, slug, description, age range, total pages, cover image, settings)
- **BookPage**: Individual page data (page number, image URL, audio URL, text content, alt text)
- **BookSettings**: Reading preferences (auto-advance, show text, playback speed)

## Progressive Web App Features
- **Service Worker**: Caching strategy for offline reading capability
- **Web App Manifest**: PWA configuration for installation and app-like experience
- **Responsive Design**: Optimized for both mobile and desktop with landscape-primary orientation

## External Dependencies

- **Authentication**: Replit Auth (openid-client, passport, passport-openidconnect, memoizee)
- **Database**: Drizzle ORM with PostgreSQL (Neon Database serverless)
- **Session Store**: connect-pg-simple for PostgreSQL-backed sessions
- **Payment Processing**: Stripe for one-time payments
- **Email Marketing**: Mailchimp API for subscriber management
- **UI Framework**: Radix UI for accessible component primitives
- **Styling**: Tailwind CSS for utility-first styling
- **Audio**: HTML5 Audio API for media playback
- **Fonts**: Google Fonts (Nunito for readability in children's content)
- **Development Tools**: Vite for fast development and building, TypeScript for type safety
- **Query Management**: TanStack React Query for efficient data fetching and caching
- **Gestures**: Custom touch gesture handling for mobile interaction

## Recent Changes (October 2025)

- Added Replit Auth for multi-device user authentication
- Migrated from localStorage-based access to database-backed authenticated sessions
- Subscriptions/payments now linked to user accounts instead of email-only
- Users can access books from any device after logging in
- Preserved email whitelist system for free access (now requires authentication)
- Added landing page for unauthenticated users
- Updated all pages with logout functionality
- Session management with automatic token refresh

The application is designed to be easily extensible for multiple books while maintaining a focus on accessibility, security, and child-friendly user experience.