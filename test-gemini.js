const { GoogleGenerativeAI } = require('@google/generative-ai');

// Hardcode the API key from server/.env
const GEMINI_API_KEY = 'AIzaSyC4kY0sofiIXur6r_EuEE8zA6lUH71Wde4';

async function testGemini() {
  console.log('🔑 Testing Gemini API...');
  console.log('API Key:', GEMINI_API_KEY ? 'Present (length: ' + GEMINI_API_KEY.length + ')' : 'MISSING');
  
  try {
    const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });
    
    console.log('📤 Sending test request...');
    const result = await model.generateContent('Say hello in one sentence.');
    const response = await result.response;
    const text = response.text();
    
    console.log('✅ Gemini API is working!');
    console.log('Response:', text);
  } catch (error) {
    console.error('❌ Gemini API Error:', error.message);
    console.error('Full error:', error);
  }
}

testGemini();
