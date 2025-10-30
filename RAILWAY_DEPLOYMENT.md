# Railway Deployment Guide for StoryTime

This guide will help you deploy the StoryTime interactive children's book app to Railway.

## Prerequisites

1. **Railway Account**: Sign up at [railway.app](https://railway.app)
2. **GitHub Account**: To connect your repository
3. **Stripe Account** (optional): For payment features
4. **PostgreSQL Database**: Railway provides this

## Step 1: Prepare Your Repository

### Option A: Push to GitHub

1. Initialize git (if not already done):
```bash
cd StoryTime
git init
git add .
git commit -m "Initial commit for Railway deployment"
```

2. Create a new repository on GitHub

3. Push your code:
```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

### Option B: Use Railway CLI

Alternatively, you can deploy directly using Railway CLI:
```bash
npm i -g @railway/cli
railway login
railway init
railway up
```

## Step 2: Create Railway Project

1. Go to [railway.app](https://railway.app) and log in
2. Click **"New Project"**
3. Choose **"Deploy from GitHub repo"**
4. Select your StoryTime repository
5. Railway will automatically detect it's a Node.js app

## Step 3: Add PostgreSQL Database

1. In your Railway project, click **"+ New"**
2. Select **"Database"** → **"PostgreSQL"**
3. Railway will create a database and provide a `DATABASE_URL`

## Step 4: Configure Environment Variables

In your Railway project settings, add these environment variables:

### Required Variables:
```
NODE_ENV=production
PORT=${{PORT}}
DATABASE_URL=${{POSTGRES_URL}}
VITE_STRIPE_PUBLIC_KEY=your_stripe_publishable_key_here
```

### Optional Variables (for full functionality):
```
STRIPE_SECRET_KEY=your_stripe_secret_key_here
STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key_here
MAILCHIMP_API_KEY=your_mailchimp_api_key_here
```

**Note**: Railway automatically provides `${{PORT}}` and `${{POSTGRES_URL}}` variables.

## Step 5: Deploy

Railway will automatically:
1. Install dependencies (`npm install`)
2. Build the project (`npm run build`)
3. Start the server (`npm start`)

## Step 6: Run Database Migrations

After deployment, run database migrations:

1. In Railway dashboard, click on your service
2. Go to **"Settings"** → **"Deploy"**
3. Or use Railway CLI:
```bash
railway run npm run db:push
```

## Step 7: Access Your App

1. Railway will provide a public URL (e.g., `your-app.up.railway.app`)
2. Click on the URL to access your deployed app
3. You can also add a custom domain in Railway settings

## Environment Variables Reference

| Variable | Required | Description |
|----------|----------|-------------|
| `NODE_ENV` | Yes | Set to `production` |
| `PORT` | Yes | Automatically set by Railway |
| `DATABASE_URL` | Yes | PostgreSQL connection string (from Railway) |
| `VITE_STRIPE_PUBLIC_KEY` | Yes* | Stripe publishable key for frontend |
| `STRIPE_SECRET_KEY` | No | Stripe secret key for backend payments |
| `STRIPE_PUBLISHABLE_KEY` | No | Stripe publishable key (alternative) |
| `MAILCHIMP_API_KEY` | No | For email subscription features |

\* Required to avoid frontend errors, but can use placeholder for testing

## Troubleshooting

### Build Fails

- Check build logs in Railway dashboard
- Ensure all dependencies are in `dependencies` (not `devDependencies`)
- Verify Node.js version matches (18+)

### App Crashes After Deploy

- Check the logs in Railway dashboard
- Verify all environment variables are set
- Ensure database migrations ran successfully

### Assets Not Loading

- Check that `attached_assets` directory is included in your repo
- Verify build output includes the `dist/public` folder
- Check Railway logs for 404 errors

### Database Connection Issues

- Verify `DATABASE_URL` is set correctly
- Run `npm run db:push` to create tables
- Check PostgreSQL service is running in Railway

## Custom Domain Setup

1. In Railway project, go to **"Settings"** → **"Domains"**
2. Click **"+ Custom Domain"**
3. Enter your domain name
4. Update your DNS records as instructed

## Monitoring

- **Logs**: View real-time logs in Railway dashboard
- **Metrics**: Check CPU, memory, and bandwidth usage
- **Restart**: Use "Restart" button if needed

## Cost

Railway offers:
- **Free Tier**: $5 credit per month (enough for testing)
- **Pro Plan**: $20/month with usage-based pricing
- Database, app, and bandwidth usage all count toward credits

## Support

- Railway Docs: [docs.railway.app](https://docs.railway.app)
- Railway Discord: [discord.gg/railway](https://discord.gg/railway)
- StoryTime Issues: Check your GitHub repository issues

---

## Quick Deployment Checklist

- [ ] Code pushed to GitHub
- [ ] Railway project created
- [ ] PostgreSQL database added
- [ ] Environment variables configured
- [ ] App deployed successfully
- [ ] Database migrations run
- [ ] App accessible via Railway URL
- [ ] All features tested

**Your StoryTime app should now be live on Railway!** 🚂📚


