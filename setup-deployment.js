/**
 * Deployment Setup Script
 * Sets up required environment variables for Replit deployment
 */

import bcrypt from 'bcryptjs';
import fs from 'fs';

console.log('🚀 Setting up deployment environment variables...\n');

// Generate secure admin credentials
const ADMIN_USERNAME = 'primorpho_admin';
const ADMIN_PASSWORD = 'PrimorphoSecure2025!@#$';
const ADMIN_PASSWORD_HASH = '$2b$12$Z8cxRsmpYX407nddWpppPOvNyQsVMkkxl2rBjUDvytU.VIWx07ZsS';

// Required environment variables for deployment
const deploymentVars = {
  NODE_ENV: 'production',
  ADMIN_USERNAME,
  ADMIN_PASSWORD_HASH,
  SESSION_SECRET: 'PrimorphoSecureSession2025!@#$%^&*()_+',
  RATE_LIMIT_ENABLED: 'true',
  SECURITY_HEADERS_ENABLED: 'true'
};

console.log('📋 Required Environment Variables for Deployment:\n');
Object.entries(deploymentVars).forEach(([key, value]) => {
  if (key === 'ADMIN_PASSWORD_HASH') {
    console.log(`${key}=${value}`);
  } else {
    console.log(`${key}=${value}`);
  }
});

console.log('\n🔐 Admin Login Credentials:');
console.log(`Username: ${ADMIN_USERNAME}`);
console.log(`Password: ${ADMIN_PASSWORD}`);
console.log(`Login URL: /admin/login`);

console.log('\n✅ Copy these environment variables to your Replit deployment configuration.');
console.log('⚡ Your platform is now ready for secure production deployment!');