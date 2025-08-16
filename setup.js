#!/usr/bin/env node

const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

console.log('🚀 Promptopia Setup Script');
console.log('==========================\n');

// Generate NextAuth secret
const nextAuthSecret = crypto.randomBytes(32).toString('base64');

// Create .env.local content
const envContent = `# Google OAuth
GOOGLE_ID=your_google_client_id_here
GOOGLE_CLIENT_SECRET=your_google_client_secret_here

# MongoDB
MONGODB_URI=your_mongodb_connection_string_here

# NextAuth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=${nextAuthSecret}

# Note: Replace the placeholder values above with your actual credentials
`;

// Check if .env.local already exists
const envPath = path.join(process.cwd(), '.env.local');
if (fs.existsSync(envPath)) {
  console.log('⚠️  .env.local already exists. Skipping creation.');
} else {
  // Create .env.local file
  fs.writeFileSync(envPath, envContent);
  console.log('✅ Created .env.local file');
}

console.log('\n📋 Next Steps:');
console.log('1. Get your Google OAuth credentials from Google Cloud Console');
console.log('2. Set up a MongoDB database and get your connection string');
console.log('3. Update the values in .env.local');
console.log('4. Run "npm run dev" to start the development server');
console.log('\n🔑 Generated NextAuth Secret:', nextAuthSecret);
console.log('\n📚 For detailed setup instructions, see README.md');
