/**
 * Firebase Admin SDK: Assign Admin Custom Claim
 * 
 * This script grants admin privileges to a user by setting a custom claim.
 * The admin claim allows access to the Admin panel and protected Firebase data.
 * 
 * USAGE:
 * 1. Install Firebase Admin SDK: npm install firebase-admin
 * 2. Download service account key from Firebase Console:
 *    Project Settings > Service Accounts > Generate New Private Key
 * 3. Save as: firebase-admin-sdk.json (DO NOT commit to Git!)
 * 4. Run: node scripts/assign-admin-claim.js YOUR_EMAIL@example.com
 * 
 * SECURITY:
 * - Keep firebase-admin-sdk.json secret and add to .gitignore
 * - Only run this script locally or in secure CI/CD pipeline
 * - Admin claims are verified server-side in Firestore rules
 */

import { initializeApp, cert } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { readFileSync } from 'fs';

// Initialize Firebase Admin SDK
try {
  const serviceAccount = JSON.parse(
    readFileSync('./firebase-admin-sdk.json', 'utf-8')
  );
  
  initializeApp({
    credential: cert(serviceAccount)
  });
  
  console.log('✅ Firebase Admin SDK initialized');
} catch (error) {
  console.error('❌ Error: Could not load firebase-admin-sdk.json');
  console.error('   Details:', error.message);
  console.error('   Download it from Firebase Console:');
  console.error('   Project Settings > Service Accounts > Generate New Private Key');
  process.exit(1);
}

/**
 * Assign admin custom claim to a user by email
 */
async function assignAdminClaim(email) {
  if (!email) {
    console.error('❌ Error: Email is required');
    console.error('   Usage: node scripts/assign-admin-claim.js YOUR_EMAIL@example.com');
    process.exit(1);
  }

  try {
    const auth = getAuth();
    
    // Get user by email
    const user = await auth.getUserByEmail(email);
    console.log(`\n📧 Found user: ${user.email}`);
    console.log(`   UID: ${user.uid}`);

    // Check current custom claims
    const currentClaims = user.customClaims || {};
    console.log(`   Current claims:`, JSON.stringify(currentClaims, null, 2));

    // Set admin custom claim
    await auth.setCustomUserClaims(user.uid, {
      ...currentClaims,
      admin: true
    });

    console.log('\n✅ Admin claim successfully assigned!');
    console.log(`   ${user.email} is now an admin`);
    
    // Verify the claim was set
    const updatedUser = await auth.getUser(user.uid);
    console.log(`   Updated claims:`, JSON.stringify(updatedUser.customClaims, null, 2));

    console.log('\n📝 Next steps:');
    console.log('   1. User must sign out and sign back in for claim to take effect');
    console.log('   2. Admin panel will be accessible after re-authentication');
    console.log('   3. Firestore rules will now allow admin operations\n');

  } catch (error) {
    if (error.code === 'auth/user-not-found') {
      console.error(`\n❌ Error: No user found with email: ${email}`);
      console.error('   User must be registered in Firebase Auth first');
    } else {
      console.error('\n❌ Error assigning admin claim:', error.message);
    }
    process.exit(1);
  }
}

/**
 * Remove admin custom claim from a user
 */
async function removeAdminClaim(email) {
  try {
    const auth = getAuth();
    const user = await auth.getUserByEmail(email);
    const currentClaims = user.customClaims || {};
    
    // Remove admin claim
    delete currentClaims.admin;
    
    await auth.setCustomUserClaims(user.uid, currentClaims);
    console.log(`✅ Admin claim removed from ${email}`);
  } catch (error) {
    console.error('❌ Error removing admin claim:', error.message);
    process.exit(1);
  }
}

/**
 * List all users with admin claims
 */
async function listAdmins() {
  try {
    const auth = getAuth();
    console.log('\n👥 Users with admin privileges:\n');
    
    const listUsersResult = await auth.listUsers();
    let adminCount = 0;
    
    for (const user of listUsersResult.users) {
      if (user.customClaims && user.customClaims.admin === true) {
        console.log(`   ✅ ${user.email} (UID: ${user.uid})`);
        adminCount++;
      }
    }
    
    if (adminCount === 0) {
      console.log('   (No admins found)');
    }
    
    console.log(`\n   Total admins: ${adminCount}\n`);
  } catch (error) {
    console.error('❌ Error listing admins:', error.message);
    process.exit(1);
  }
}

// Parse command line arguments
const args = process.argv.slice(2);
const command = args[0];

if (!command) {
  console.log('\n📖 Firebase Admin Custom Claims Manager\n');
  console.log('Usage:');
  console.log('  node scripts/assign-admin-claim.js <email>         Assign admin claim');
  console.log('  node scripts/assign-admin-claim.js remove <email>  Remove admin claim');
  console.log('  node scripts/assign-admin-claim.js list            List all admins\n');
  console.log('Example:');
  console.log('  node scripts/assign-admin-claim.js itzsahilg1@gmail.com\n');
  process.exit(0);
}

// Execute command
if (command === 'list') {
  listAdmins().then(() => process.exit(0));
} else if (command === 'remove') {
  const email = args[1];
  removeAdminClaim(email).then(() => process.exit(0));
} else {
  const email = command;
  assignAdminClaim(email).then(() => process.exit(0));
}
