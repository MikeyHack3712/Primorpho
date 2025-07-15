# Railway Deployment Fix for Primorpho

## The Issue
Railway build failing on `npm run build` because esbuild command structure needs adjustment for Railway's environment.

## Solution Steps

### 1. Update Build Command in Railway Dashboard
In Railway project settings, override the build command:
```
npm ci && npx vite build && npx esbuild server/index.ts --platform=node --packages=external --bundle --format=esm --outdir=dist
```

### 2. Update Start Command in Railway Dashboard
Set the start command to:
```
node dist/index.js
```

### 3. Environment Variables (Set in Railway Dashboard)
**SECURITY NOTE:** Add these variables in Railway's environment section - NEVER commit credentials to code.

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

### 4. Add PostgreSQL Service
- Add PostgreSQL service to your Railway project
- Railway will automatically provide DATABASE_URL

### 5. Root Directory Settings
- Ensure Railway is pointing to the root directory of your project
- Make sure package.json is in the root

## Alternative: Manual Build Commands
If the above doesn't work, try these individual commands in Railway:

**Build Command:**
```
npm ci && npm run check && npx vite build && npx esbuild server/index.ts --platform=node --packages=external --bundle --format=esm --outdir=dist
```

**Start Command:**
```
NODE_ENV=production node dist/index.js
```