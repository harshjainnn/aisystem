# AI-Powered Lead Capture and Automation System

A full-stack AI-first lead capture system built with NextJS (App Router), ExpressJS, MongoDB, and Groq AI. This system helps material brands in India capture, analyze, and automate follow-up for website inquiries.

## 🏗️ Architecture Overview

```
┌─────────────────┐         ┌─────────────────┐         ┌─────────────────┐
│   NextJS App    │────────▶│  Express API    │────────▶│    MongoDB      │
│   (Frontend)    │  HTTP   │   (Backend)     │  ODM    │   (Database)    │
│   Port: 3000    │         │   Port: 5000    │         │   Port: 27017   │
└─────────────────┘         └─────────────────┘         └─────────────────┘
                                      │
                                      │ API Calls
                                      ▼
                              ┌─────────────────┐
                              │   Groq AI SDK   │
                              │  (LLM Analysis) │
                              └─────────────────┘
```

### Tech Stack

- **Frontend**: NextJS 14 (App Router) with React 18
- **Backend**: ExpressJS (Node.js) with ES Modules
- **Database**: JSON file storage (no database installation required - `leads.json`)
- **AI**: Groq SDK (Llama 3.1 8B Instant)
- **Deployment**: Vercel (Frontend) + Render (Backend)

## 📁 Project Structure

```
ai-lead-capture-system/
├── frontend/                  # NextJS application
│   ├── app/
│   │   ├── layout.js         # Root layout
│   │   ├── page.js           # Home page
│   │   ├── enquiry/          # Enquiry form page
│   │   │   └── page.js
│   │   └── dashboard/        # Admin dashboard
│   │       └── page.js
│   ├── package.json
│   └── next.config.js
│
├── backend/                   # ExpressJS server
│   ├── models/
│   │   └── Lead.js           # Lead data model
│   ├── database.js           # JSON file storage
│   ├── routes/
│   │   └── leads.js          # API routes for leads
│   ├── services/
│   │   ├── aiService.js      # Groq AI integration
│   │   └── automationService.js  # Automation logic
│   ├── server.js             # Express server entry point
│   ├── package.json
│   └── .env.example
│
├── package.json              # Root package.json
└── README.md
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- MongoDB (local or MongoDB Atlas)
- Groq API key ([Get one here](https://console.groq.com/))

### 1. Install Dependencies

```bash
# Install root dependencies
npm install

# Install frontend dependencies
cd frontend && npm install && cd ..

# Install backend dependencies
cd backend && npm install && cd ..
```

Or use the convenience script:
```bash
npm run install:all
```

### 2. Set Up Environment Variables

**Backend** (create `backend/.env`):
```env
PORT=5000
GROQ_API_KEY=your_groq_api_key_here
NODE_ENV=development
```

**Frontend** (create `frontend/.env.local`):
```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

### 3. Start MongoDB

**Local MongoDB:**
```bash
# Windows
net start MongoDB

# macOS/Linux
brew services start mongodb-community
# or
sudo systemctl start mongod
```

### 3. Run the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

The application will be available at:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

## 📋 Features

### 1. Lead Capture Form (`/enquiry`)
- Simple form with: name, email, phone, product interest, message
- Real-time validation
- Success/error feedback
- Auto-submits to backend with AI analysis

### 2. AI Analysis
When a lead is submitted, the system:
- Sends lead data to Groq AI (Llama 3.1)
- Analyzes intent (high/medium/low)
- Categorizes inquiry (pricing/dealership/product_info/complaint/other)
- Determines urgency (immediate/follow_up/nurture)
- Generates score (0-100)
- Recommends action (call_now/email/whatsapp_followup)

### 3. Automation Logic
- **High Intent**: Status → `pending_approval`, logs "Notify sales immediately"
- **Medium Intent**: Status → `pending_approval`, logs "Send follow-up email"
- **Low Intent**: Status → `pending`, logs "Add to nurture queue"

### 4. Admin Dashboard (`/dashboard`)
- View all leads with AI analysis
- Color-coded badges for intent, urgency, status
- **Actions**:
  - ✅ Approve AI recommended action
  - ✗ Reject AI recommendation
  - ✓ Mark as contacted

### 5. Human-in-the-Loop
- Leads requiring action appear as "pending_approval"
- Admin can approve/reject AI recommendations
- Status updates accordingly

## 🔌 API Endpoints

### POST `/api/leads`
Create a new lead with AI analysis.

**Request:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+91 9876543210",
  "product_interest": "Material A",
  "message": "I need urgent pricing for bulk order"
}
```

**Response:**
```json
{
  "success": true,
  "lead": {
    "_id": "...",
    "name": "John Doe",
    "intent": "high",
    "urgency": "immediate",
    "score": 85,
    "status": "pending_approval",
    ...
  }
}
```

### GET `/api/leads`
Get all leads (sorted by newest first).

**Response:**
```json
{
  "success": true,
  "leads": [...]
}
```

### PATCH `/api/leads/:id/approve`
Approve AI recommended action for a lead.

### PATCH `/api/leads/:id/contacted`
Mark a lead as contacted.

### PATCH `/api/leads/:id/reject`
Reject AI recommended action.

## 🗄️ Data Model

### Lead Schema
```javascript
{
  name: String (required)
  email: String (required)
  phone: String (required)
  product_interest: String (required)
  message: String (required)
  intent: 'high' | 'medium' | 'low'
  category: 'pricing' | 'dealership' | 'product_info' | 'complaint' | 'other'
  urgency: 'immediate' | 'follow_up' | 'nurture'
  score: Number (0-100)
  recommended_action: 'call_now' | 'email' | 'whatsapp_followup'
  status: 'pending' | 'pending_approval' | 'approved' | 'rejected' | 'contacted'
  created_at: Date
}
```

## 🚢 Deployment

### Frontend (Vercel)

1. Push code to GitHub
2. Import project in Vercel
3. Set environment variable: `NEXT_PUBLIC_API_URL` = your backend URL
4. Deploy

### Backend (Render)

1. Create new Web Service on Render
2. Connect GitHub repository
3. Set build command: `cd backend && npm install`
4. Set start command: `cd backend && npm start`
5. Add environment variables:
   - `GROQ_API_KEY`
   - `NODE_ENV=production`
   - `PORT=5000`

### Database

The system uses JSON file storage (`leads.json`) for simplicity. No database installation required. The file is created automatically in the `backend` folder.

## 🔧 Assumptions & System Notes

### Explicit Assumptions

1. **Single Sales User**: System assumes a single sales admin user (no authentication or role-based access)
2. **English-Only Inquiries**: AI analysis is optimized for English language inquiries
3. **One Product Category**: System is designed for a single product category/focus area
4. **Development Environment**: Code prioritizes clarity and correctness over production polish

### What is Mocked

1. **Email/WhatsApp Sending**: 
   - Email sending is mocked with console.log statements
   - WhatsApp integration is mocked with console.log statements
   - No actual email or messaging APIs are integrated
   - Automation logs are stored to show execution history

2. **Automation Execution**:
   - All automation actions (call_now, email, whatsapp_followup) are simulated
   - Execution is logged to database for transparency
   - Real-world integrations would replace these mocks

### What is Intentionally Out of Scope

1. **Authentication & Authorization**: No user login, sessions, or access control
2. **Real Email/WhatsApp APIs**: No SendGrid, Twilio, or similar integrations
3. **Advanced Features**:
   - No queues or background job processing (cron jobs)
   - No real-time notifications
   - No pagination (assumes manageable lead volumes)
   - No advanced filtering or search beyond basic display
4. **Production Infrastructure**:
   - No rate limiting
   - No API authentication
   - No database connection pooling (uses simple JSON file storage)
5. **Multi-tenancy**: Single organization/tenant only

### System Behavior

- **AI Fallback**: If AI analysis fails, defaults to medium intent with standard reasoning
- **Lead Status Flow**: 
  - High/Medium Intent → `pending_approval` (requires human approval)
  - Low Intent → `nurturing` (automatically assigned to nurture queue)
- **Activity Tracking**: All significant events are logged to activity timeline
- **Automation Transparency**: All automation executions are logged and visible in dashboard

## 🐛 Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running locally
- Or use MongoDB Atlas connection string
- Check `MONGODB_URI` in `.env` file

### API Connection Error
- Verify backend is running on port 5000
- Check `NEXT_PUBLIC_API_URL` in frontend `.env.local`
- Ensure CORS is enabled in backend

### Groq API Error
- Verify `GROQ_API_KEY` is set correctly
- Check API key is valid at https://console.groq.com/
- Ensure sufficient API credits

## 📝 License

MIT

## 🤝 Contributing

This is a minimal implementation focused on demonstrating the core flow. Feel free to extend with:
- Authentication & authorization
- Email/WhatsApp integrations
- Advanced filtering & search
- Analytics & reporting
- Real-time notifications
