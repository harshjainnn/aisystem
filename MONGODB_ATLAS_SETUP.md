# MongoDB Atlas Setup (Easy - No Installation Required)

## Step 1: Create Free Account

1. Go to: https://www.mongodb.com/cloud/atlas/register
2. Sign up with email (or use Google/GitHub)
3. Verify your email

## Step 2: Create Free Cluster (Takes 2-3 minutes)

1. After login, click **"Build a Database"**
2. Choose **FREE (M0)** tier
3. Select a Cloud Provider (AWS is fine)
4. Choose a region close to you (e.g., `Mumbai (ap-south-1)` for India)
5. Click **"Create"** (takes 1-2 minutes)

## Step 3: Create Database User

1. Choose **"Username and Password"**
2. Enter a username (e.g., `admin`)
3. Click **"Autogenerate Secure Password"** or create your own
4. **IMPORTANT**: Copy and save the password!
5. Click **"Create Database User"**

## Step 4: Allow Network Access

1. Click **"Add My Current IP Address"**
2. Or click **"Allow Access from Anywhere"** (0.0.0.0/0) - OK for development
3. Click **"Finish and Close"**

## Step 5: Get Connection String

1. Click **"Connect"** on your cluster
2. Choose **"Connect your application"**
3. Select **"Node.js"** and version **"5.5 or later"**
4. Copy the connection string (looks like):
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

## Step 6: Update Your Backend .env File

1. Open `backend/.env` file
2. Replace the connection string:
   ```env
   MONGODB_URI=mongodb+srv://admin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/lead_capture?retryWrites=true&w=majority
   ```
   
   **Replace:**
   - `admin` with your username
   - `YOUR_PASSWORD` with your password (no spaces, URL encode special chars if needed)
   - Keep `lead_capture` as the database name

## Example:
```env
PORT=5000
MONGODB_URI=mongodb+srv://admin:MyPass123@cluster0.abc123.mongodb.net/lead_capture?retryWrites=true&w=majority
GROQ_API_KEY=your_groq_api_key_here
NODE_ENV=development
```

## Done! ✅

Now you can skip the MongoDB installation and just start your backend:
```bash
cd backend
npm run dev
```

You should see: `✅ Connected to MongoDB`


