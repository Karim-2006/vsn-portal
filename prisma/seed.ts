import prisma from '../api/lib/prisma.js';
import bcrypt from 'bcrypt';
import crypto from 'crypto';

// Configuration
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@domain.com';
const ADMIN_FIRST_NAME = process.env.ADMIN_FIRST_NAME || 'System';
const ADMIN_LAST_NAME = process.env.ADMIN_LAST_NAME || 'Administrator';
const ADMIN_PHONE = process.env.ADMIN_PHONE || '000-000-0000';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'Password123!';

/**
 * Generates a secure random password meeting requirements:
 * - Min 12 chars
 * - Uppercase, lowercase, numbers, special chars
 * - No predictable patterns
 */
function generateSecurePassword(length = 16): string {
  const charset = {
    upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    lower: 'abcdefghijklmnopqrstuvwxyz',
    number: '0123456789',
    special: '!@#$%^&*()_+-=[]{}|;:,.<>?'
  };

  const allChars = Object.values(charset).join('');
  let password = '';

  // Ensure at least one character from each category
  password += charset.upper[crypto.randomInt(charset.upper.length)];
  password += charset.lower[crypto.randomInt(charset.lower.length)];
  password += charset.number[crypto.randomInt(charset.number.length)];
  password += charset.special[crypto.randomInt(charset.special.length)];

  // Fill the rest randomly
  for (let i = password.length; i < length; i++) {
    password += allChars[crypto.randomInt(allChars.length)];
  }

  // Shuffle the password
  return password.split('').sort(() => 0.5 - Math.random()).join('');
}

function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

async function main() {
  console.log('🌱 Starting database seed...');

  if (!validateEmail(ADMIN_EMAIL)) {
    console.error('❌ Invalid admin email format.');
    process.exit(1);
  }

  // Check if admin already exists
  const existingUser = await prisma.user.findUnique({
    where: { email: ADMIN_EMAIL }
  });

  if (existingUser) {
    console.log('⚠️  Admin account already exists.');
    return;
  }

  const password = ADMIN_PASSWORD;
  const passwordHash = await bcrypt.hash(password, 12); // Using 12 rounds for extra security

  try {
    await prisma.$transaction(async (tx) => {
      // Create User
      const user = await tx.user.create({
        data: {
          email: ADMIN_EMAIL,
          password_hash: passwordHash,
          role: 'ADMIN',
          failed_attempts: 0,
          locked_until: null,
          two_factor_enabled: false // Can be enabled later via API
        }
      });

      // Create Admin profile
      const admin = await tx.admin.create({
        data: {
          user_id: user.id,
          first_name: ADMIN_FIRST_NAME,
          last_name: ADMIN_LAST_NAME,
          phone: ADMIN_PHONE
        }
      });

      return { user, admin };
    });

    console.log('\n✅ Admin account created successfully!');
    console.log('----------------------------------------');
    console.log(`Email:    ${ADMIN_EMAIL}`);
    console.log(`Password: ${password}`);
    console.log('----------------------------------------');
    console.log('IMPORTANT: Save these credentials immediately. They will not be shown again.');
    
  } catch (error) {
    console.error('❌ Error creating admin account:', error);
    process.exit(1);
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
