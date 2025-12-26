# Quick Start Guide

## 1. Install Dependencies
```bash
npm run install:all
```

## 2. Set Up Environment Files

**Backend:**
```powershell
Copy-Item backend\env.example backend\.env
```
Edit `backend/.env` and set your Groq API key:
```env
GROQ_API_KEY=your_groq_api_key_here
MONGODB_URI=mongodb://localhost:27017/lead_capture
```

**Frontend:**
```powershell
Copy-Item frontend\env.local.example frontend\.env.local
```
(Already configured correctly)

## 3. No Database Setup Needed! ✅

**We're using SQLite (file-based database) - no installation required!**
The database file (`leads.db`) will be created automatically when you start the backend.

## 4. Run Backend (Terminal 1)
```bash
cd backend
npm run dev
```
Should see: `🚀 Server running on http://localhost:5000`

## 5. Run Frontend (Terminal 2)
```bash
cd frontend
npm run dev
```
Should see: `○ Local: http://localhost:3000`

## 6. Open Browser
Go to: **http://localhost:3000**

## Test It
1. Click "Submit Enquiry"
2. Fill form and submit
3. Click "View Dashboard" to see your lead

---

## Troubleshooting

**Port in use:**
```powershell
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

**Module not found:**
```bash
cd backend && npm install
cd ../frontend && npm install
```

