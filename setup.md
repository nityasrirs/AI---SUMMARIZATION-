# Quick Setup Guide

## Step 1: Install Dependencies

### Backend
```bash
cd server
npm install
```

### Frontend
```bash
cd client
npm install
```

## Step 2: Configure Environment Variables

### Backend (.env)
Create `server/.env` file:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ai-paper-summarizer
JWT_SECRET=your_secret_key_change_this_in_production
GEMINI_API_KEY=your_gemini_api_key_here
NODE_ENV=development
```

### Frontend (.env)
Create `client/.env` file:
```
REACT_APP_API_URL=http://localhost:5000/api
```

## Step 3: Get Gemini API Key

1. Visit: https://makersuite.google.com/app/apikey
2. Create a new API key
3. Copy the key to your `server/.env` file

## Step 4: Start MongoDB

Make sure MongoDB is running on your system:
```bash
# Windows (if installed as service)
net start MongoDB

# macOS/Linux
mongod
```

Or use MongoDB Atlas (cloud):
1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Get connection string
4. Update MONGODB_URI in server/.env

## Step 5: Run the Application

### Terminal 1 - Backend
```bash
cd server
npm run dev
```

### Terminal 2 - Frontend
```bash
cd client
npm start
```

## Step 6: Access the Application

Open your browser and navigate to:
```
http://localhost:3000
```

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check MONGODB_URI in .env file
- For Atlas, ensure IP is whitelisted

### Gemini API Error
- Verify API key is correct
- Check API quota/limits
- Ensure internet connection

### Port Already in Use
- Change PORT in server/.env
- Update REACT_APP_API_URL in client/.env

### Module Not Found
- Run `npm install` in both client and server directories
- Delete node_modules and package-lock.json, then reinstall

## Default Test Account

After starting the app, create an account through the signup page.

## Next Steps

1. Sign up for a new account
2. Upload a research paper (PDF)
3. Generate summary
4. Explore features: compare, history, profile

Enjoy using the AI Research Paper Summarizer!
