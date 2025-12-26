# Quick Setup Guide

## Prerequisites Check
- ✅ Node.js 18+ installed
- ✅ MongoDB running (local or Atlas)
- ✅ Groq API key

## Step-by-Step Setup

### 1. Install Dependencies

```bash
# Install all dependencies (root, frontend, backend)
npm run install:all
```

Or manually:
```bash
npm install
cd frontend && npm install && cd ..
cd backend && npm install && cd ..
```

### 2. Configure Backend

Copy the example env file:
```bash
# Windows PowerShell
Copy-Item backend\env.example backend\.env

# Linux/Mac
cp backend/env.example backend/.env
```

Edit `backend/.env` and add your values:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/lead_capture
GROQ_API_KEY=your_groq_api_key_here
NODE_ENV=development
```

### 3. Configure Frontend

Copy the example env file:
```bash
# Windows PowerShell
Copy-Item frontend\env.local.example frontend\.env.local

# Linux/Mac
cp frontend/env.local.example frontend/.env.local
```

Edit `frontend/.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

### 4. Start MongoDB

**Windows:**
```powershell
net start MongoDB
```

**macOS (Homebrew):**
```bash
brew services start mongodb-community
```

**Linux:**
```bash
sudo systemctl start mongod
```

**Or use MongoDB Atlas** (cloud database):
- Sign up at https://www.mongodb.com/cloud/atlas
- Create a free cluster
- Get connection string
- Update `MONGODB_URI` in `backend/.env`

### 5. Start the Application

**Terminal 1 - Backend Server:**
```bash
cd backend
npm run dev
```

You should see:
```
✅ Connected to MongoDB
🚀 Server running on http://localhost:5000
```

**Terminal 2 - Frontend Server:**
```bash
cd frontend
npm run dev
```

You should see:
```
✓ Ready in Xms
○ Local: http://localhost:3000
```

### 6. Test the System

1. Open http://localhost:3000 in your browser
2. Click "Submit Enquiry"
3. Fill out the form and submit
4. Check backend console for AI analysis logs
5. Go to Dashboard to see the lead with AI analysis

## Troubleshooting

### Port Already in Use
```bash
# Windows - Kill process on port 5000
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Linux/Mac - Kill process on port 5000
lsof -ti:5000 | xargs kill -9
```

### MongoDB Not Running
- Check if MongoDB service is running
- Or use MongoDB Atlas cloud database
- Verify connection string in `.env` file

### Module Not Found Errors
```bash
# Reinstall dependencies
cd backend && rm -rf node_modules && npm install
cd ../frontend && rm -rf node_modules && npm install
```

### API Connection Errors
- Verify backend is running on port 5000
- Check `NEXT_PUBLIC_API_URL` in frontend `.env.local`
- Ensure CORS is enabled (already configured in backend)


