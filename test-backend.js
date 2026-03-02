// Quick test script to verify backend is working
const axios = require('axios');

const API_URL = 'http://localhost:5000/api';

async function testBackend() {
  console.log('🧪 Testing Backend API...\n');

  try {
    // Test 1: Health check
    console.log('1️⃣ Testing health endpoint...');
    const health = await axios.get(`${API_URL}/health`);
    console.log('✅ Health check:', health.data);
    console.log('');

    // Test 2: Signup
    console.log('2️⃣ Testing signup...');
    const testUser = {
      name: 'Test User',
      email: `test${Date.now()}@example.com`,
      password: 'test123456'
    };
    
    const signupRes = await axios.post(`${API_URL}/auth/signup`, testUser);
    console.log('✅ Signup successful:', signupRes.data.message);
    console.log('Token:', signupRes.data.token.substring(0, 20) + '...');
    console.log('');

    // Test 3: Login
    console.log('3️⃣ Testing login...');
    const loginRes = await axios.post(`${API_URL}/auth/login`, {
      email: testUser.email,
      password: testUser.password
    });
    console.log('✅ Login successful:', loginRes.data.message);
    console.log('');

    console.log('🎉 All tests passed! Backend is working correctly.\n');
    
  } catch (error) {
    console.error('❌ Test failed:', error.response?.data || error.message);
    console.log('\n💡 Make sure the backend server is running: cd server && npm run dev\n');
  }
}

testBackend();
