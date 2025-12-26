# 📖 Detailed Step-by-Step Guide to Run the System

## Prerequisites Check

First, let's verify you have everything installed:

### 1. Check Node.js Installation

Open PowerShell (Windows) or Terminal (Mac/Linux) and run:

```bash
node --version
npm --version
```

**Expected Output:**
- Node.js version should be 18 or higher
- npm version should be 9 or higher

**If not installed:**
- Download from: https://nodejs.org/
- Install the LTS version

### 2. Check MongoDB

**Windows:**
```powershell
Get-Service MongoDB
```

**Linux/Mac:**
```bash
mongod --version
```

**If MongoDB is not installed:**
- **Windows**: Download MongoDB Community Server from https://www.mongodb.com/try/download/community
- **Mac**: `brew install mongodb-community`
- **Linux**: Follow official MongoDB installation guide

**OR use MongoDB Atlas (Cloud - Recommended):**
1. Go to https://www.mongodb.com/cloud/atlas/register
2. Create a free account
3. Create a free cluster (takes 3-5 minutes)
4. Get your connection string (we'll use this later)

---

## Step 1: Navigate to Project Directory

Open PowerShell/Terminal and navigate to your project:

```bash
cd C:\Users\jainr\OneDrive\Desktop\insyd
```

Verify you're in the right place:
```bash
dir
# You should see: frontend, backend, package.json, README.md
```

---

## Step 2: Install Dependencies

### Option A: Install All at Once (Recommended)

```bash
npm run install:all
```

This will install dependencies for:
- Root project
- Frontend (NextJS)
- Backend (ExpressJS)

**Expected Output:**
```
> ai-lead-capture-system@1.0.0 install:all
> npm install && cd frontend && npm install && cd ../backend && npm install

added XXX packages
added XXX packages
added XXX packages
```

**Time:** This may take 2-5 minutes depending on your internet speed.

### Option B: Install Manually (If Option A fails)

```bash
# 1. Install root dependencies
npm install

# 2. Install frontend dependencies
cd frontend
npm install
cd ..

# 3. Install backend dependencies
cd backend
npm install
cd ..
```

---

## Step 3: Set Up Environment Variables

### 3.1 Backend Environment Setup

**Windows PowerShell:**
```powershell
Copy-Item backend\env.example backend\.env
```

**Linux/Mac:**
```bash
cp backend/env.example backend/.env
```

**Now edit the `.env` file:**

1. Open `backend/.env` in a text editor (Notepad, VS Code, etc.)
2. Update it with your values:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/lead_capture
GROQ_API_KEY=your_groq_api_key_here
NODE_ENV=development
```

**Important Notes:**
- Keep `PORT=5000` (don't change)
- `MONGODB_URI`: 
  - If using local MongoDB: `mongodb://localhost:27017/lead_capture`
  - If using MongoDB Atlas: `mongodb+srv://username:password@cluster.mongodb.net/lead_capture`
- `GROQ_API_KEY`: Your actual Groq API key (already provided above)

### 3.2 Frontend Environment Setup

**Windows PowerShell:**
```powershell
Copy-Item frontend\env.local.example frontend\.env.local
```

**Linux/Mac:**
```bash
cp frontend/env.local.example frontend/.env.local
```

**Edit `frontend/.env.local`** (should already be correct):
```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

**Verify the file exists:**
```bash
# Windows
dir frontend\.env.local

# Linux/Mac
ls frontend/.env.local
```

---

## Step 4: Start MongoDB

### Option A: Local MongoDB (If installed locally)

**Windows:**
```powershell
# Check if MongoDB is running
Get-Service MongoDB

# If not running, start it:
net start MongoDB

# Verify it's running:
Get-Service MongoDB
# Status should show "Running"
```

**Linux:**
```bash
sudo systemctl start mongod
sudo systemctl status mongod
```

**Mac:**
```bash
brew services start mongodb-community
brew services list
```

### Option B: MongoDB Atlas (Cloud - Easier!)

1. **Sign up/Login**: https://www.mongodb.com/cloud/atlas
2. **Create Cluster** (if you don't have one):
   - Click "Build a Database"
   - Choose FREE tier (M0)
   - Select cloud provider and region
   - Click "Create"
3. **Get Connection String**:
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your database password
4. **Update `backend/.env`**:
   ```env
   MONGODB_URI=mongodb+srv://yourusername:yourpassword@cluster0.xxxxx.mongodb.net/lead_capture?retryWrites=true&w=majority
   ```

---

## Step 5: Start the Backend Server

**Open a NEW Terminal/PowerShell window** (keep MongoDB terminal open if using local MongoDB)

**Navigate to backend:**
```bash
cd C:\Users\jainr\OneDrive\Desktop\insyd\backend
```

**Start the server:**
```bash
npm run dev
```

**Expected Output:**
```
[nodemon] starting `node server.js`
✅ Connected to MongoDB
🚀 Server running on http://localhost:5000
```

**If you see errors:**

**Error: "Cannot find module"**
```bash
# Make sure you're in the backend folder
cd backend
npm install
npm run dev
```

**Error: "MongoDB connection error"**
- Check if MongoDB is running (Step 4)
- Verify `MONGODB_URI` in `backend/.env` is correct
- If using Atlas, make sure your IP is whitelisted (Atlas dashboard → Network Access → Add IP Address)

**Error: "Port 5000 already in use"**
```powershell
# Windows - Find and kill the process
netstat -ano | findstr :5000
# Note the PID number
taskkill /PID <PID_NUMBER> /F

# Then try again:
npm run dev
```

**Keep this terminal open!** The backend must keep running.

---

## Step 6: Start the Frontend Server

**Open ANOTHER NEW Terminal/PowerShell window**

**Navigate to frontend:**
```bash
cd C:\Users\jainr\OneDrive\Desktop\insyd\frontend
```

**Start the frontend:**
```bash
npm run dev
```

**Expected Output:**
```
   ▲ Next.js 14.0.4
   - Local:        http://localhost:3000
   - Ready in 2.5s
```

**If you see errors:**

**Error: "Cannot find module"**
```bash
cd frontend
npm install
npm run dev
```

**Error: "Port 3000 already in use"**
```powershell
# Windows - Kill the process
netstat -ano | findstr :3000
taskkill /PID <PID_NUMBER> /F

# Then try again:
npm run dev
```

**Keep this terminal open too!** Both servers need to run simultaneously.

---

## Step 7: Open the Application

1. Open your web browser (Chrome, Firefox, Edge, etc.)
2. Go to: **http://localhost:3000**

You should see:
- A page titled "AI Lead Capture System"
- Two buttons: "Submit Enquiry" and "View Dashboard"

---

## Step 8: Test the System

### Test 1: Submit a Lead

1. Click **"Submit Enquiry"**
2. Fill out the form:
   ```
   Name: John Doe
   Email: john@example.com
   Phone: +91 9876543210
   Product Interest: Material A
   Message: I need urgent pricing for a bulk order of 1000 units. Can you send me a quote today?
   ```
3. Click **"Submit Enquiry"**

**Check Backend Terminal** - You should see:
```
🤖 Analyzing lead with AI...
✅ AI Analysis: { intent: 'high', urgency: 'immediate', score: 85, ... }
🔴 URGENT: Lead new - Notify sales immediately
✅ Lead saved: 65abc123...
```

**Check Frontend** - You should see:
```
✅ Enquiry submitted successfully! Our team will get back to you soon.
```

### Test 2: View Dashboard

1. Click **"View Dashboard"** (or go to http://localhost:3000/dashboard)
2. You should see your submitted lead with:
   - AI analysis (Intent: HIGH, Urgency: IMMEDIATE, Score: 85)
   - Color-coded badges
   - Action buttons (Approve, Mark as Contacted)

3. Click **"✓ Approve Action"** - The status should update
4. Click **"✓ Mark as Contacted"** - The status should change to "CONTACTED"

---

## 🎉 Success Checklist

- [ ] Both terminals show servers running
- [ ] Backend shows "✅ Connected to MongoDB"
- [ ] Frontend shows "Ready" on http://localhost:3000
- [ ] Can access http://localhost:3000 in browser
- [ ] Can submit a lead successfully
- [ ] Can view leads in dashboard
- [ ] AI analysis appears in backend logs
- [ ] Can approve/mark leads as contacted

---

## 🔧 Troubleshooting Common Issues

### Issue: "Module not found" errors

**Solution:**
```bash
# Clean install
cd backend
rm -rf node_modules
npm install

cd ../frontend
rm -rf node_modules
npm install
```

### Issue: Frontend can't connect to backend

**Check:**
1. Backend is running on port 5000
2. `frontend/.env.local` has: `NEXT_PUBLIC_API_URL=http://localhost:5000`
3. No firewall blocking port 5000

**Test backend directly:**
```bash
# Open browser and go to:
http://localhost:5000/api/health

# Should see: {"status":"ok","message":"Server is running"}
```

### Issue: MongoDB connection errors

**Local MongoDB:**
```bash
# Check MongoDB is running
# Windows:
Get-Service MongoDB

# Try reconnecting:
# Stop backend (Ctrl+C)
# Restart MongoDB service
# Start backend again
```

**MongoDB Atlas:**
1. Check connection string in `backend/.env`
2. Verify IP is whitelisted (Atlas Dashboard → Network Access)
3. Check database user has correct permissions

### Issue: AI analysis not working

**Check:**
1. `GROQ_API_KEY` is set correctly in `backend/.env`
2. No extra spaces or quotes around the API key
3. Backend logs show "🤖 Analyzing lead with AI..."

**Verify API key:**
```bash
# In backend/.env, make sure it looks like:
GROQ_API_KEY=your_groq_api_key_here
# No quotes, no spaces
```

### Issue: Ports already in use

**Kill all Node processes (Windows):**
```powershell
taskkill /F /IM node.exe
```

**Then restart both servers.**

---

## 📝 Quick Reference: All Commands

```bash
# 1. Install dependencies
npm run install:all

# 2. Set up environment files
Copy-Item backend\env.example backend\.env          # Windows
cp backend/env.example backend/.env                 # Linux/Mac
Copy-Item frontend\env.local.example frontend\.env.local  # Windows
cp frontend/env.local.example frontend/.env.local   # Linux/Mac

# 3. Start MongoDB (Local)
net start MongoDB                                   # Windows
sudo systemctl start mongod                         # Linux
brew services start mongodb-community               # Mac

# 4. Start Backend (Terminal 1)
cd backend
npm run dev

# 5. Start Frontend (Terminal 2)
cd frontend
npm run dev

# 6. Open browser
# Go to: http://localhost:3000
```

---

## 🆘 Still Having Issues?

1. **Check all terminal windows** - Both backend and frontend must be running
2. **Check environment files** - Make sure `.env` files exist and have correct values
3. **Check MongoDB** - Make sure it's running (local or Atlas)
4. **Clear and reinstall**:
   ```bash
   # Delete all node_modules
   Remove-Item -Recurse -Force node_modules, frontend\node_modules, backend\node_modules
   
   # Reinstall
   npm run install:all
   ```
5. **Check Node.js version**: `node --version` (should be 18+)

---

## ✅ Next Steps After Setup

Once everything is running:
1. Test with different message types to see AI classifications
2. Try the approval workflow in the dashboard
3. Check MongoDB to see stored leads (use MongoDB Compass or Atlas UI)
4. Review the code to understand the flow
5. Customize the product options in the form


