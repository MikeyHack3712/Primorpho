# Railway Deployment - Ready to Deploy

## 1. Upload Project
- Upload entire project folder to Railway
- Railway will automatically detect Node.js project

## 2. Railway Settings
**Build Command:** `npm ci && npx vite build && npx esbuild server/index.ts --platform=node --packages=external --bundle --format=esm --outdir=dist --target=node18`
**Start Command:** `cd dist && node index.js`

## 3. Environment Variables (Set in Railway Dashboard)
**SECURITY IMPORTANT:** Set these in Railway's environment variables section only.

Required variables:
```
GMAIL_USER=your-gmail-address
GMAIL_APP_PASSWORD=your-16-char-app-password  
SENDGRID_API_KEY=your-sendgrid-api-key
GOOGLE_PAGESPEED_API_KEY=your-google-api-key
SESSION_SECRET=secure-random-string-min-32-chars
NODE_ENV=production
PORT=5000
```

## 4. Add PostgreSQL Service
- Click "Add Service" → PostgreSQL
- Railway automatically provides DATABASE_URL

## 5. Deploy
- Railway will build and deploy automatically
- Your app will be live at: https://[project-name].railway.app

## Files Configured:
- `build.js` - Custom build script for Railway
- `railway-start.js` - Production start script  
- `nixpacks.toml` - Railway build configuration
- `Dockerfile` - Container configuration
- `.dockerignore` - Optimized for Railway

## Ready to Deploy: ✅
All files are configured for seamless Railway deployment.