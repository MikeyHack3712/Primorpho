import { storage } from './server/storage';
import { hashPassword } from './server/auth-helpers';

async function updateDemoPassword() {
  try {
    console.log('Updating demo client password...');
    
    // Create proper hash for "demo1234" (8 characters)
    const { hash, salt } = hashPassword('demo1234');
    const hashedPassword = `${hash}:${salt}`;

    // Update the demo client password
    const client = await storage.getClientByEmail('demo@example.com');
    if (client) {
      await storage.updateClient(client.id, { password: hashedPassword });
      console.log('✅ Demo password updated successfully!');
      console.log('New login credentials:');
      console.log('Email: demo@example.com');
      console.log('Password: demo1234');
    } else {
      console.log('❌ Demo client not found');
    }
  } catch (error) {
    console.error('Error updating password:', error);
  }
}

updateDemoPassword();