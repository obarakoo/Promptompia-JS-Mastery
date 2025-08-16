const { MongoClient } = require('mongodb');
require('dotenv').config({ path: '.env.local' });

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error('❌ MONGODB_URI not found in .env.local');
  process.exit(1);
}

const samplePrompts = [
  {
    prompt: "Create a professional email template for following up after a job interview. Make it polite, concise, and memorable.",
    tag: "email",
    createdAt: new Date(),
  },
  {
    prompt: "Write a creative story about a time traveler who accidentally changes a major historical event. Include vivid descriptions and unexpected consequences.",
    tag: "storytelling",
    createdAt: new Date(),
  },
  {
    prompt: "Design a user interface for a mobile app that helps people track their daily water intake. Focus on simplicity and motivation.",
    tag: "ui-design",
    createdAt: new Date(),
  },
  {
    prompt: "Compose a motivational speech for students starting their final year of university. Address common fears and inspire confidence.",
    tag: "motivation",
    createdAt: new Date(),
  },
  {
    prompt: "Create a business plan outline for a sustainable coffee shop that sources beans directly from local farmers.",
    tag: "business",
    createdAt: new Date(),
  },
  {
    prompt: "Write a recipe for a healthy, protein-rich breakfast that can be prepared in under 10 minutes.",
    tag: "cooking",
    createdAt: new Date(),
  },
  {
    prompt: "Design a workout routine for beginners who want to build strength at home with minimal equipment.",
    tag: "fitness",
    createdAt: new Date(),
  },
  {
    prompt: "Create a social media marketing strategy for a small local restaurant. Include content ideas and engagement tactics.",
    tag: "marketing",
    createdAt: new Date(),
  },
];

async function seedData() {
  const client = new MongoClient(MONGODB_URI);
  
  try {
    await client.connect();
    console.log('✅ Connected to MongoDB');
    
    const db = client.db();
    
    // Check if prompts collection exists and has data
    const existingPrompts = await db.collection('prompts').countDocuments();
    
    if (existingPrompts > 0) {
      console.log(`⚠️  Database already has ${existingPrompts} prompts. Skipping seed.`);
      return;
    }
    
    // Insert sample prompts
    const result = await db.collection('prompts').insertMany(samplePrompts);
    
    console.log(`✅ Successfully inserted ${result.insertedCount} sample prompts`);
    console.log('🎉 Your database is now populated with sample data!');
    console.log('\n📱 You can now:');
    console.log('1. Start the app with "npm run dev"');
    console.log('2. View the sample prompts on the homepage');
    console.log('3. Test the search functionality');
    console.log('4. Create your own prompts (after setting up authentication)');
    
  } catch (error) {
    console.error('❌ Error seeding data:', error);
  } finally {
    await client.close();
  }
}

seedData();
