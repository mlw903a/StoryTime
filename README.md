# StoryTime Web App Setup Guide

This is an interactive children's book reading application with three books: "Good to Go", "My Tiny Tiger", and "Here".

## Prerequisites

1. **Node.js** (version 18 or higher)
   - Download from [nodejs.org](https://nodejs.org/)
   - Verify installation: `node --version` and `npm --version`

2. **PostgreSQL Database** (for production)
   - For development, the app uses in-memory storage
   - For production, you'll need a PostgreSQL database

## Setup Instructions

### 1. Install Dependencies
```bash
cd StoryTime
npm install
```

### 2. Environment Configuration
Copy the example environment file and configure it:
```bash
cp env.example .env
```

Edit `.env` with your actual values:
```env
# Database Configuration (for production)
DATABASE_URL=postgresql://username:password@localhost:5432/storytime

# Stripe Configuration (get from stripe.com)
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key_here
STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key_here

# Mailchimp Configuration (get from mailchimp.com)
MAILCHIMP_API_KEY=your_mailchimp_api_key_here

# Server Configuration
PORT=5000
NODE_ENV=development

# Replit Auth Configuration (if using Replit)
REPL_ID=your_repl_id_here
```

### 3. Database Setup (Production Only)
For production deployment, you'll need to:
```bash
# Run database migrations
npm run db:push
```

### 4. Run the Application
```bash
# Development mode
npm run dev

# Production mode
npm run build
npm start
```

## Application Features

### Books Available
1. **Good to Go** - Story of Gilly-Ann and her blue boots (27 pages)
2. **My Tiny Tiger** - Adventures of a tiny tiger (38 pages) 
3. **Here** - Visual story without audio (23 pages)

### Reading Modes
- **Listen and Read** - Audio narration with page turning
- **Read by Myself** - Manual reading with optional audio controls

### Features
- Interactive page turning with animations
- Audio playback controls
- Touch/swipe navigation for mobile
- Keyboard navigation (arrow keys, spacebar)
- Responsive design for all screen sizes
- User authentication and subscription management
- Stripe payment integration
- Mailchimp email subscription

## File Structure

```
StoryTime/
├── client/                 # React frontend
│   ├── src/               # Source code
│   ├── public/            # Static assets
│   └── index.html         # Main HTML file
├── server/                # Express backend
│   ├── index.ts           # Server entry point
│   ├── routes.ts          # API routes
│   └── storage.ts         # Data storage layer
├── shared/                # Shared types and schemas
│   └── schema.ts          # Database schemas
├── attached_assets/       # Book images and audio
│   ├── G2G Image/         # Good to Go images
│   ├── G2G Audio/        # Good to Go audio
│   ├── MTT Image/        # My Tiny Tiger images
│   ├── MTT Audio/        # My Tiny Tiger audio
│   └── H Image/          # Here book images
└── package.json           # Dependencies and scripts
```

## Development Notes

- The app uses in-memory storage for development (no database required)
- Assets are served from the `attached_assets` directory via Vite
- Audio files for MTT are also copied to `client/public/audio/` for web serving
- The app includes Replit Auth integration for user management
- Stripe integration handles subscription payments
- Mailchimp integration manages email subscriptions

## Troubleshooting

1. **Node.js not found**: Install Node.js from nodejs.org
2. **Port already in use**: Change PORT in .env file
3. **Assets not loading**: Ensure attached_assets directory exists
4. **Database errors**: Check DATABASE_URL in .env for production

## Production Deployment

For production deployment:
1. Set up PostgreSQL database
2. Configure environment variables
3. Run `npm run build`
4. Run `npm start`
5. Ensure all assets are properly served

