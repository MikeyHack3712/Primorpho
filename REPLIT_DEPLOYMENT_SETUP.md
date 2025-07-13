# 🚀 Replit Deployment Setup - Fix Environment Variables

## Step-by-Step Environment Configuration

### 1. Access Deployment Settings

1. In your Replit project, click on the **"Deploy"** button in the sidebar
2. If you haven't deployed before, click **"Create deployment"**
3. If you have an existing deployment, click on it to edit settings

### 2. Add Environment Variables

In the deployment configuration, you need to add these **exact** environment variables:

```
ADMIN_PASSWORD_HASH
$2b$12$Z8cxRsmpYX407nddWpppPOvNyQsVMkkxl2rBjUDvytU.VIWx07ZsS

ADMIN_USERNAME
primorpho_admin

NODE_ENV
production

SESSION_SECRET
PrimorphoSecureSession2025!@#$%^&*()_+
```

### 3. How to Add Each Variable

For each environment variable above:

1. **Variable Name**: Enter the name (e.g., `ADMIN_PASSWORD_HASH`)
2. **Variable Value**: Enter the corresponding value
3. Click **"Add"** or **"Save"**
4. Repeat for all variables

### 4. Deploy

Once all environment variables are added:
1. Click **"Deploy"** to start the deployment
2. The deployment should succeed without the environment variable errors

## Important Notes

- **Copy the values exactly** - any typos will cause authentication to fail
- **ADMIN_PASSWORD_HASH** is the most critical one - without it, the app crashes immediately
- **NODE_ENV=production** tells the app it's in production mode

## Default Admin Login After Deployment

- **URL**: `your-deployment-url.replit.app/admin/login`
- **Username**: `primorpho_admin`
- **Password**: `PrimorphoSecure2025!@#$`

## Troubleshooting

If deployment still fails:
1. Double-check all environment variable names are spelled correctly
2. Ensure no extra spaces in variable names or values
3. Make sure ADMIN_PASSWORD_HASH value starts with `$2b$12$`
4. Try deleting the deployment and creating a new one

Your deployment should work once these environment variables are properly configured in Replit's deployment interface.