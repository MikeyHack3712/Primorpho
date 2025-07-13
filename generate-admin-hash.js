/**
 * Admin Password Hash Generator
 * Generates secure bcrypt hash for production deployment
 */

import bcrypt from 'bcryptjs';

// Default secure password for production
const DEFAULT_PASSWORD = 'PrimorphoSecure2025!@#$';

function generateHash(password = DEFAULT_PASSWORD) {
  console.log('🔐 Generating secure admin password hash...\n');
  
  // Generate salt and hash with cost factor 12 (recommended for production)
  const salt = bcrypt.genSaltSync(12);
  const hash = bcrypt.hashSync(password, salt);
  
  console.log('✅ Hash generated successfully!\n');
  console.log('📋 Add these environment variables to your deployment:\n');
  console.log('ADMIN_USERNAME=primorpho_admin');
  console.log(`ADMIN_PASSWORD_HASH=${hash}`);
  console.log('\n🔒 Security Notes:');
  console.log('- Password hash uses bcrypt with cost factor 12');
  console.log('- Change the default password before production deployment');
  console.log('- Store environment variables securely in your deployment platform');
  console.log('\n⚡ Quick test verification:');
  console.log(`- Password: ${password}`);
  console.log(`- Hash: ${hash}`);
  console.log(`- Verification: ${bcrypt.compareSync(password, hash) ? 'PASS' : 'FAIL'}`);
}

// Check if custom password provided via command line
const customPassword = process.argv[2];
if (customPassword) {
  console.log(`Using custom password: ${customPassword}\n`);
  generateHash(customPassword);
} else {
  console.log(`Using default secure password: ${DEFAULT_PASSWORD}\n`);
  generateHash();
}