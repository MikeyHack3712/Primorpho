import { createHash, randomBytes } from 'crypto';
import bcrypt from 'bcryptjs';

export interface ClientSession {
  clientId: number;
  email: string;
  firstName: string;
  lastName: string;
}

// Enhanced password hashing with bcrypt (industry standard)
export function hashPassword(password: string): string {
  return bcrypt.hashSync(password, 12); // High cost factor for security
}

export function verifyPassword(password: string, hash: string): boolean {
  return bcrypt.compareSync(password, hash);
}

// Legacy SHA-256 support for existing client passwords (will be migrated)
export function hashPasswordLegacy(password: string, salt?: string): { hash: string; salt: string } {
  const passwordSalt = salt || randomBytes(32).toString('hex');
  const hash = createHash('sha256')
    .update(password + passwordSalt)
    .digest('hex');
  
  return { hash, salt: passwordSalt };
}

export function verifyPasswordLegacy(password: string, hash: string, salt: string): boolean {
  const { hash: newHash } = hashPasswordLegacy(password, salt);
  return newHash === hash;
}

export function generateInvoiceNumber(): string {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substring(2, 5);
  return `INV-${timestamp}-${random}`.toUpperCase();
}

export function formatCurrency(amount: string | number): string {
  const num = typeof amount === 'string' ? parseFloat(amount) : amount;
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(num);
}

export function getStatusColor(status: string): string {
  const colorMap: Record<string, string> = {
    // Project status
    'Discovery': 'bg-blue-100 text-blue-800',
    'Design Phase': 'bg-purple-100 text-purple-800',
    'Development': 'bg-yellow-100 text-yellow-800',
    'Testing': 'bg-orange-100 text-orange-800',
    'Complete': 'bg-green-100 text-green-800',
    'On Hold': 'bg-gray-100 text-gray-800',
    
    // Milestone status
    'pending': 'bg-gray-100 text-gray-800',
    'in_progress': 'bg-blue-100 text-blue-800',
    'completed': 'bg-green-100 text-green-800',
    'blocked': 'bg-red-100 text-red-800',
    
    // Invoice status
    'paid': 'bg-green-100 text-green-800',
    'overdue': 'bg-red-100 text-red-800',
    'cancelled': 'bg-gray-100 text-gray-800',
  };
  
  return colorMap[status] || 'bg-gray-100 text-gray-800';
}