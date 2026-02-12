import bcrypt from 'bcryptjs';
import { adminOps } from './db';

const DEFAULT_ADMIN_USERNAME = 'admin';
const DEFAULT_ADMIN_PASSWORD = 'admin123';

let initialized = false;

export async function initializeDatabase() {
  if (initialized) {
    return;
  }

  const admins = adminOps.getAll();
  
  if (admins.length === 0) {
    console.log('Creating default admin account...');
    const passwordHash = await bcrypt.hash(DEFAULT_ADMIN_PASSWORD, 10);
    adminOps.create(DEFAULT_ADMIN_USERNAME, passwordHash);
    console.log(`Default admin account created:`);
    console.log(`  Username: ${DEFAULT_ADMIN_USERNAME}`);
    console.log(`  Password: ${DEFAULT_ADMIN_PASSWORD}`);
    console.log('Please change these credentials after first login!');
  }

  initialized = true;
}

export function isInitialized(): boolean {
  return initialized;
}
