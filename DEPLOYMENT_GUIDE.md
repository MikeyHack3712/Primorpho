# 🚀 Primorpho Deployment Guide

## Quick Fix for Current Deployment Error

Your deployment failed because the `ADMIN_PASSWORD_HASH` environment variable is missing. Here's how to fix it:

### 1. Add Required Environment Variables

Add these to your Replit deployment configuration:

```bash
NODE_ENV=production
ADMIN_USERNAME=primorpho_admin
ADMIN_PASSWORD_HASH=$2b$12$Z8cxRsmpYX407nddWpppPOvNyQsVMkkxl2rBjUDvytU.VIWx07ZsS
SESSION_SECRET=PrimorphoSecureSession2025!@#$%^&*()_+
RATE_LIMIT_ENABLED=true
SECURITY_HEADERS_ENABLED=true
```

### 2. Default Admin Credentials (Change These!)

- **Username:** `primorpho_admin`
- **Password:** `PrimorphoSecure2025!@#$`
- **Login URL:** `/admin/login`

### 3. Generate Custom Password Hash (Recommended)

```bash
# Generate a secure hash for your own password
node generate-admin-hash.js your_secure_password_here
```

## Complete Deployment Process

### Step 1: Environment Variables Setup

1. Open your Replit project
2. Go to the "Secrets" tab (🔒 icon in sidebar)
3. Add each environment variable listed above
4. Click "Add new secret" for each one

### Step 2: Test Before Deployment

```bash
# Test the application locally
npm run dev

# Verify admin login works at /admin/login
# Username: primorpho_admin
# Password: PrimorphoSecure2025!@#$
```

### Step 3: Deploy

1. Click the "Deploy" button in Replit
2. Choose your deployment configuration
3. Your app will be live with secure admin access

## Security Features Included

✅ **Secure Password Hashing:** bcrypt with cost factor 12  
✅ **Session Management:** HTTP-only cookies with 24-hour expiration  
✅ **Rate Limiting:** API protection (5 requests/minute for contact forms)  
✅ **Security Headers:** XSS protection, clickjacking prevention  
✅ **Environment Validation:** Prevents deployment without proper credentials  

## Post-Deployment Checklist

- [ ] Admin login works at `/admin/login`
- [ ] Contact forms save submissions correctly
- [ ] Email notifications are sent (if configured)
- [ ] Website audit tool functions properly
- [ ] All pages load without errors
- [ ] Database connections are stable

## Troubleshooting

### Common Issues

**Error: "Missing ADMIN_PASSWORD_HASH"**
- Add the environment variable with the provided hash value

**Admin login fails**
- Verify environment variables are set correctly
- Check that NODE_ENV=production is configured

**Email notifications not working**
- Add SENDGRID_API_KEY for SendGrid service
- Or add GMAIL_USER and GMAIL_PASS for Gmail SMTP

### Support

If you encounter any deployment issues:
1. Check the deployment logs for specific error messages
2. Verify all environment variables are correctly set
3. Test the application locally before deploying

## Custom Password Setup

To use your own admin password instead of the default:

1. Choose a strong password (16+ characters recommended)
2. Generate the hash: `node generate-admin-hash.js "YourSecurePassword123!"`
3. Update ADMIN_PASSWORD_HASH with the generated hash
4. Optionally change ADMIN_USERNAME to your preferred username

Your Primorpho platform is now ready for secure production deployment!