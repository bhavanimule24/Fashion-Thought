const fs = require('fs');
const path = require('path');

console.log('🚀 Fashion Thoughts Backend Setup');
console.log('=====================================\n');

// Check if .env exists
const envPath = path.join(__dirname, '.env');
const envExamplePath = path.join(__dirname, 'env.example');

if (!fs.existsSync(envPath)) {
    console.log('📝 Creating .env file from template...');
    
    if (fs.existsSync(envExamplePath)) {
        fs.copyFileSync(envExamplePath, envPath);
        console.log('✅ .env file created successfully!');
    } else {
        console.log('❌ env.example not found. Please create .env manually.');
        process.exit(1);
    }
} else {
    console.log('✅ .env file already exists');
}

console.log('\n📋 Next Steps:');
console.log('1. Edit the .env file with your credentials:');
console.log('   - MongoDB Atlas connection string');
console.log('   - Cloudinary API credentials');
console.log('   - JWT secret key');
console.log('\n2. Run the server:');
console.log('   npm run dev');
console.log('\n3. Open your browser to: http://localhost:3000');
console.log('\n🔗 Get your credentials from:');
console.log('   - MongoDB Atlas: https://www.mongodb.com/cloud/atlas');
console.log('   - Cloudinary: https://cloudinary.com/');
console.log('\n📖 See README.md for detailed setup instructions'); 