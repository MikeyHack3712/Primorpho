#!/usr/bin/env node

/**
 * Replit Deployment Variables Helper
 * Shows exactly what to copy into Replit deployment configuration
 */

console.log('\n🚀 COPY THESE EXACT VALUES TO REPLIT DEPLOYMENT\n');

const vars = [
  {
    name: 'ADMIN_PASSWORD_HASH',
    value: '$2b$12$Z8cxRsmpYX407nddWpppPOvNyQsVMkkxl2rBjUDvytU.VIWx07ZsS'
  },
  {
    name: 'ADMIN_USERNAME', 
    value: 'primorpho_admin'
  },
  {
    name: 'NODE_ENV',
    value: 'production'
  },
  {
    name: 'SESSION_SECRET',
    value: 'PrimorphoSecureSession2025!@#$%^&*()_+'
  }
];

console.log('📋 Environment Variables for Replit Deployment:\n');

vars.forEach((envVar, index) => {
  console.log(`${index + 1}. Variable Name: ${envVar.name}`);
  console.log(`   Variable Value: ${envVar.value}`);
  console.log('');
});

console.log('🔧 How to add in Replit:');
console.log('1. Click Deploy button in sidebar');
console.log('2. Find "Environment Variables" section');
console.log('3. Add each variable name and value exactly as shown above');
console.log('4. Click Deploy');
console.log('\n✅ After deployment succeeds:');
console.log('- Admin login: your-app-url.replit.app/admin/login');
console.log('- Username: primorpho_admin');
console.log('- Password: PrimorphoSecure2025!@#$');
console.log('\n🔐 The app will now deploy successfully with these variables set!');