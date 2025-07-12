# Admin Security Setup for Production

## Overview

Your Primorpho platform now has a secure admin authentication system that is completely separate from the client portal. This ensures only you (the engineer) can access the admin dashboard in production.

## Default Credentials (Development Only)

**⚠️ WARNING: Change these immediately for production deployment!**

- **Username:** `primorpho_admin`
- **Password:** `SecurePrimorpho2025!`
- **Admin Login URL:** `/admin/login`

## Production Security Setup

### 1. Generate Secure Password Hash

For production, you should generate a strong password hash. Here's how:

```bash
# Install bcryptjs if not installed
npm install bcryptjs

# Generate password hash (replace YOUR_SECURE_PASSWORD)
node -e "console.log(require('bcryptjs').hashSync('YOUR_SECURE_PASSWORD', 10))"
```

### 2. Set Environment Variables

Add these to your production environment variables:

```bash
ADMIN_USERNAME=your_chosen_username
ADMIN_PASSWORD_HASH=your_generated_bcrypt_hash_here
```

### 3. Secure Access Flow

1. **Admin Login:** Navigate to `/admin/login`
2. **Authentication:** Enter your secure credentials
3. **Session Security:** 24-hour secure session with HTTP-only cookies
4. **Auto-Logout:** Sessions expire automatically for security

## Security Features

### ✅ Implemented Security Measures

- **Separate Authentication:** Admin system is completely independent from client portal
- **Password Hashing:** bcryptjs with salt rounds for secure password storage
- **Session Management:** Secure HTTP-only cookies with expiration
- **Route Protection:** All admin routes require valid authentication
- **Auto-Redirect:** Unauthorized access automatically redirects to login
- **Token Validation:** Server-side session validation on every request

### 🔒 Production Recommendations

1. **Strong Password:** Use 16+ characters with mixed case, numbers, symbols
2. **Unique Username:** Don't use common usernames like "admin" 
3. **Environment Variables:** Never hardcode credentials in source code
4. **Regular Updates:** Change passwords periodically for maximum security
5. **Access Logging:** Monitor admin login attempts (can be added if needed)

## Admin Dashboard Features

Once authenticated, you have access to:

- **Contact Submissions:** View and manage all contact form submissions
- **Slot Reservations:** Monitor and update project reservations
- **Website Audits:** Review all audit requests and results
- **Mood Board Requests:** Manage client mood board generations
- **Project Management:** Full client project oversight (via Admin Dashboard)
- **Secure Logout:** Clean session termination

## Client vs Admin Access

### Client Portal (`/portal/login`)
- **Purpose:** Client project management and communication
- **Authentication:** Email/password for specific clients
- **Access:** Project-specific information only
- **Security:** Isolated from admin functions

### Admin Dashboard (`/admin/login`)
- **Purpose:** Full system administration and oversight
- **Authentication:** Secure admin credentials
- **Access:** Complete platform management
- **Security:** Highest level access control

## Troubleshooting

### Login Issues
1. Verify credentials are correct
2. Check environment variables are set
3. Clear browser cookies and try again
4. Check server logs for authentication errors

### Session Problems
1. Sessions expire after 24 hours automatically
2. Clear localStorage and cookies if stuck
3. Multiple browser tabs share the same session

### Production Deployment
1. Set secure environment variables before deployment
2. Test admin login on production before going live
3. Verify all admin routes are properly protected
4. Confirm logout functionality works correctly

This setup ensures your admin panel is completely secure and separate from client access while maintaining the cyberpunk aesthetic you designed.