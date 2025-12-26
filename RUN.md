# 🚀 Quick Start Commands

## Step 1: Install Dependencies

Open PowerShell or Terminal in the project root folder, then run:

```bash
# Install all dependencies (root, frontend, backend)
npm run install:all
```

**OR manually:**
```bash
npm install
cd frontend && npm install && cd ..
cd backend && npm install && cd ..
```

---

## Step 2: Set Up Environment Variables

### Backend Setup:

**Windows PowerShell:**
```powershell
Copy-Item backend\env.example backend\.env
```

**Linux/Mac:**
```bash
cp backend/env.example backend/.env
```

**Then edit `backend/.env` file** and add your Groq API key:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/lead_capture
GROQ_API_KEY=your_groq_api_key_here
NODE_ENV=development
```

### Frontend Setup:

**Windows PowerShell:**
```powershell
Copy-Item frontend\env.local.example frontend\.env.local
```

**Linux/Mac:**
```bash
cp frontend/env.local.example frontend/.env.local
```

The frontend `.env.local` should already be correct (points to localhost:5000).

---

## Step 3: Start MongoDB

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

**OR use MongoDB Atlas (cloud - easier!):**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account and cluster
3. Get connection string
4. Update `MONGODB_URI` in `backend/.env`

---

## Step 4: Run the Application

### Option A: Two Separate Terminals (Recommended)

**Terminal 1 - Start Backend:**
```bash
cd backend
npm run dev
```

You should see:
```
✅ Connected to MongoDB
🚀 Server running on http://localhost:5000
```

**Terminal 2 - Start Frontend:**
```bash
cd frontend
npm run dev
```

You should see:
```
✓ Ready in Xms
○ Local: http://localhost:3000
```

### Option B: One Terminal (Background Process)

**Windows PowerShell:**
```powershell
# Start backend in background
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd backend; npm run dev"

# Start frontend
cd frontend
npm run dev
```

**Linux/Mac:**
```bash
# Start backend in background
cd backend && npm run dev &

# Start frontend
cd frontend && npm run dev
```

---

## Step 5: Open in Browser

Open your browser and go to:
```
http://localhost:3000
```

---

## 🧪 Test the System

1. Click **"Submit Enquiry"** on the home page
2. Fill out the form:
   - Name: Test User
   - Email: test@example.com
   - Phone: +91 9876543210
   - Product Interest: Material A
   - Message: "I need urgent pricing for bulk order"
3. Click **Submit**
4. Check the backend terminal - you should see AI analysis logs
5. Click **"View Dashboard"** to see your lead with AI analysis

---

## 🛑 Stop the Servers

Press `Ctrl + C` in each terminal window to stop the servers.

---

## ❌ Troubleshooting Commands

### Port Already in Use (Windows):
```powershell
# Find process using port 5000
netstat -ano | findstr :5000

# Kill the process (replace PID with number from above)
taskkill /PID <PID> /F

# Same for port 3000
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### MongoDB Not Running:
```powershell
# Windows - Check if MongoDB is running
Get-Service MongoDB

# Start MongoDB if not running
net start MongoDB
```

### Clear Dependencies and Reinstall:
```bash
# Remove node_modules and reinstall
cd backend
rm -rf node_modules
npm install
cd ../frontend
rm -rf node_modules
npm install
```

---

## 📝 Complete Command Sequence (Copy-Paste Ready)

**Windows PowerShell:**
```powershell
# 1. Install dependencies
npm run install:all

# 2. Set up backend .env
Copy-Item backend\env.example backend\.env
# (Then edit backend\.env and add your GROQ_API_KEY)

# 3. Set up frontend .env
Copy-Item frontend\env.local.example frontend\.env.local

# 4. Start MongoDB
net start MongoDB

# 5. Start backend (Terminal 1)
cd backend
npm run dev

# 6. Start frontend (Terminal 2 - new window)
cd frontend
npm run dev
```

**Linux/Mac:**
```bash
# 1. Install dependencies
npm run install:all

# 2. Set up backend .env
cp backend/env.example backend/.env
# (Then edit backend/.env and add your GROQ_API_KEY)

# 3. Set up frontend .env
cp frontend/env.local.example frontend/.env.local

# 4. Start MongoDB
sudo systemctl start mongod
# OR: brew services start mongodb-community

# 5. Start backend (Terminal 1)
cd backend
npm run dev

# 6. Start frontend (Terminal 2 - new window)
cd frontend
npm run dev
```


