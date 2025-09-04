# Overview

This is an interactive children's book reading application that provides immersive read-aloud experiences. The app features audio narration, page navigation controls, customizable reading settings, and touch/gesture interactions. Built as a full-stack web application, it currently showcases "Good to Go" - a children's story about Gilly-Ann and her blue boots.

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
- **API Design**: RESTful endpoints for books and pages (`/api/books`, `/api/books/:slug`, `/api/books/:bookId/pages`)
- **Data Storage**: In-memory storage implementation with interface for future database integration
- **Development Setup**: Vite middleware integration for hot reloading in development

## Component Structure
- **BookViewer**: Main reading interface with gesture support and responsive design
- **AudioControls**: Media player with play/pause, seeking, volume, and auto-advance features
- **BookHeader**: Navigation and settings access with page counter
- **SettingsPanel**: User preferences for auto-advance, text visibility, and playback speed

## Data Models
- **Book**: Contains metadata (title, slug, description, age range, total pages, cover image, settings)
- **BookPage**: Individual page data (page number, image URL, audio URL, text content, alt text)
- **BookSettings**: Reading preferences (auto-advance, show text, playback speed)

## Progressive Web App Features
- **Service Worker**: Caching strategy for offline reading capability
- **Web App Manifest**: PWA configuration for installation and app-like experience
- **Responsive Design**: Optimized for both mobile and desktop with landscape-primary orientation

## External Dependencies

- **Database**: Drizzle ORM configured for PostgreSQL with Neon Database serverless
- **UI Framework**: Radix UI for accessible component primitives
- **Styling**: Tailwind CSS for utility-first styling
- **Audio**: HTML5 Audio API for media playback
- **Fonts**: Google Fonts (Nunito for readability in children's content)
- **Development Tools**: Vite for fast development and building, TypeScript for type safety
- **Query Management**: TanStack React Query for efficient data fetching and caching
- **Gestures**: Custom touch gesture handling for mobile interaction

The application is designed to be easily extensible for multiple books while maintaining a focus on accessibility and child-friendly user experience.