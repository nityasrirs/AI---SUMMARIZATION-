// Quick fix script to test signup
const axios = require('axios');

async function testSignup() {
  console.log('🧪 Testing Signup API...\n');

  try {
    // Test 1: Check if backend is running
    console.log('1️⃣ Checking if backend is running...');
    try {
      const health = await axios.get('http://localhost:5000/api/health');
      console.log('✅ Backend is running');
      console.log('   Status:', health.data);
    } catch (error) {
      console.log('❌ Backend is NOT running!');
      console.log('   Please start backend: cd server && npm run dev');
      return;
    }

    // Test 2: Try signup
    console.log('\n2️⃣ Testing signup...');
    const testUser = {
      name: 'Test User',
      email: `test${Date.now()}@example.com`,
      password: 'test123456'
    };

    console.log('   Sending:', testUser);

    try {
      const response = await axios.post('http://localhost:5000/api/auth/signup', testUser);
      console.log('✅ Signup successful!');
      console.log('   User created:', response.data.user);
      console.log('   Token received:', response.data.token.substring(0, 20) + '...');
      console.log('\n🎉 Signup is working! The issue might be in the frontend.');
      console.log('   Try using a different email address.');
    } catch (error) {
      console.log('❌ Signup failed!');
      console.log('   Status:', error.response?.status);
      console.log('   Error:', error.response?.data?.error || error.message);
      
      if (error.response?.data?.error === 'Email already registered') {
        console.log('\n💡 Solution: Use a different email address');
      } else if (error.message.includes('ECONNREFUSED')) {
        console.log('\n💡 Solution: Start the backend server');
        console.log('   cd server && npm run dev');
      } else if (error.response?.data?.error?.includes('MongoDB')) {
        console.log('\n💡 Solution: Check MongoDB connection');
        console.log('   1. Verify MongoDB URI in server/.env');
        console.log('   2. Whitelist IP 0.0.0.0/0 in MongoDB Atlas');
        console.log('   3. Wait 2-3 minutes after whitelisting');
      }
    }

  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
}

testSignup();
