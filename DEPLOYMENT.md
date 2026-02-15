# Deployment Guide

## GitHub Setup Instructions

### 1. Create GitHub Repository

1. Go to [GitHub.com](https://github.com)
2. Click "New Repository"
3. Repository name: `smart-study-room-booking`
4. Description: "A smart study room booking system built with Node.js and Express.js"
5. Choose **Public** (for evaluation)
6. Do NOT initialize with README (we already have one)
7. Click "Create Repository"

### 2. Push to GitHub

After creating the repository, you'll see instructions. Run these commands:

```bash
cd "c:\Users\M.Vyshali\OneDrive\Desktop\401CapstoneProjecct"

# Add the remote repository
git remote add origin https://github.com/YOUR_USERNAME/smart-study-room-booking.git

# Rename branch if needed (for main)
git branch -M main

# Push to GitHub
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username.

### 3. Verify Upload

- Visit `https://github.com/YOUR_USERNAME/smart-study-room-booking`
- Confirm all files are uploaded
- Verify README is visible

## Deployment Options

### Option 1: Deploy on Heroku (Recommended for Beginners)

**Prerequisites:**
- Heroku account (free)
- Heroku CLI installed

**Steps:**

1. **Login to Heroku**
   ```bash
   heroku login
   ```

2. **Create Heroku app**
   ```bash
   heroku create your-app-name
   ```

3. **Set environment variables**
   ```bash
   heroku config:set SESSION_SECRET=your_secret_key_here
   heroku config:set MONGODB_URI=your_mongodb_atlas_uri
   heroku config:set NODE_ENV=production
   ```

4. **Deploy**
   ```bash
   git push heroku main
   ```

5. **View logs**
   ```bash
   heroku logs --tail
   ```

### Option 2: Deploy on Railway.app

1. Go to [railway.app](https://railway.app)
2. Connect GitHub account
3. Select your repository
4. Add MongoDB plugin
5. Set environment variables
6. Deploy

### Option 3: Deploy on Render

1. Visit [render.com](https://render.com)
2. Connect GitHub
3. Create new Web Service
4. Select your repository
5. Set build and start commands:
   - Build: `npm install`
   - Start: `npm start`
6. Add environment variables
7. Deploy

## MongoDB Atlas Setup

For cloud MongoDB:

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create free account
3. Create a cluster
4. Get connection string
5. Update in `.env`:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/smart-study-room?retryWrites=true&w=majority
   ```

## Production Checklist

Before deploying:

- ✅ Update `.env` with production values
- ✅ Change SESSION_SECRET to strong random string
- ✅ Use MongoDB Atlas (not local)
- ✅ Set NODE_ENV=production
- ✅ Enable HTTPS
- ✅ Test all features
- ✅ Check error handling
- ✅ Review security settings
- ✅ Add rate limiting (optional)
- ✅ Configure CORS properly

## Environment Variables for Production

```
PORT=3000
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/db
SESSION_SECRET=very_long_random_string_here_minimum_32_characters
NODE_ENV=production
```

## Post-Deployment Testing

After deployment:

1. **Test Signup**
   - Create new account
   - Verify email uniqueness
   - Check password hashing in DB

2. **Test Login**
   - Login with created account
   - Verify session persistence

3. **Test Booking**
   - Book a room
   - Verify conflict detection
   - Check calculations

4. **Test Dashboard**
   - View all bookings
   - Cancel a booking
   - Verify statistics

## Troubleshooting Deployment

### App crashes on start
- Check logs: `heroku logs --tail`
- Verify environment variables set
- Check Node version compatibility

### Database connection fails
- Verify MongoDB URI
- Check IP whitelist in MongoDB Atlas
- Ensure connection string is correct

### Sessions not persisting
- Check MONGODB_URI
- Verify collections are created
- Restart application

## Domain Setup

1. Get a domain from:
   - GoDaddy
   - Namecheap
   - Google Domains

2. Configure DNS pointing to deployment platform

3. Enable HTTPS/SSL

## Continuous Integration (Optional)

### GitHub Actions for Auto-Deploy

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Heroku

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Heroku
        uses: akhileshns/heroku-deploy@v3.12.12
        with:
          heroku_api_key: ${{ secrets.HEROKU_API_KEY }}
          heroku_app_name: "your-app-name"
          heroku_email: "your-email@example.com"
```

## Monitoring & Maintenance

- Monitor error logs regularly
- Set up uptime monitoring
- Backup database regularly
- Update dependencies periodically
- Monitor server performance

## Getting Live App URL

After successful deployment:

1. On Heroku: `https://your-app-name.herokuapp.com`
2. On Railway: Visit your project dashboard for URL
3. On Render: Check your service URL
4. On custom domain: `https://your-domain.com`

## Important Links for Submission

After deployment, you'll need:
1. **GitHub Repository**: `https://github.com/YOUR_USERNAME/smart-study-room-booking`
2. **Live Application URL**: From your deployment platform
3. **Project Explanation Video**: YouTube link
4. **Node.js Interview Video**: YouTube link

Keep these ready for final submission!
