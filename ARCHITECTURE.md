# System Architecture

## Overview

This is an AI-first lead capture and automation system designed for material brands in India. It captures website inquiries, uses AI to understand lead intent and urgency, automates follow-ups, and allows human approval when needed.

## System Components

### 1. Frontend (NextJS App Router)
- **Technology**: Next.js 14 with React 18
- **Port**: 3000 (development)
- **Pages**:
  - `/` - Home page with navigation
  - `/enquiry` - Lead capture form
  - `/dashboard` - Admin dashboard to view and manage leads

### 2. Backend (ExpressJS)
- **Technology**: Node.js with Express
- **Port**: 5000
- **API Routes**:
  - `POST /api/leads` - Create lead with AI analysis
  - `GET /api/leads` - Get all leads
  - `PATCH /api/leads/:id/approve` - Approve AI action
  - `PATCH /api/leads/:id/contacted` - Mark as contacted
  - `PATCH /api/leads/:id/reject` - Reject AI action

### 3. Database (MongoDB)
- **Technology**: MongoDB with Mongoose ODM
- **Connection**: Configured via `MONGODB_URI`
- **Model**: Lead schema with all required fields

### 4. AI Service (Groq)
- **Technology**: Groq SDK with Llama 3.1 8B Instant
- **Function**: Analyzes lead messages and returns structured JSON
- **Output**: Intent, category, urgency, score, recommended action

## Data Flow

```
1. User submits form on /enquiry
   ↓
2. Frontend sends POST to /api/leads
   ↓
3. Backend receives lead data
   ↓
4. Backend calls AI Service (Groq)
   ↓
5. AI analyzes message and returns JSON
   ↓
6. Automation logic determines status
   ↓
7. Lead saved to MongoDB
   ↓
8. Response sent to frontend
   ↓
9. User sees success message
   ↓
10. Admin views lead in /dashboard
```

## AI Analysis Flow

When a lead is submitted:

1. **Message Analysis**: AI receives customer message + product interest
2. **Classification**: AI determines:
   - Intent: high/medium/low
   - Category: pricing/dealership/product_info/complaint/other
   - Urgency: immediate/follow_up/nurture
   - Score: 0-100
   - Recommended Action: call_now/email/whatsapp_followup

3. **Automation Trigger**:
   - High Intent → `pending_approval` + log "Notify sales immediately"
   - Medium Intent → `pending_approval` + log "Send follow-up email"
   - Low Intent → `pending` + log "Add to nurture queue"

## Human-in-the-Loop

1. Leads requiring action have status: `pending_approval`
2. Admin views leads in dashboard
3. Admin can:
   - **Approve**: Execute AI recommended action
   - **Reject**: Decline AI recommendation
   - **Mark Contacted**: Manual override

## Assumptions

1. **No Authentication**: Single admin user assumed
2. **Mock Actions**: Email/WhatsApp sending is logged, not executed
3. **AI Fallback**: On error, defaults to medium intent
4. **Development Focus**: Code prioritizes clarity and correctness

## Security Considerations

- Environment variables for sensitive data (API keys)
- Input validation on backend
- CORS configured for development
- No authentication (add in production)

## Scalability Notes

- MongoDB can scale horizontally
- Express server can be clustered
- NextJS can be deployed on Vercel edge network
- Groq API handles rate limiting

## Future Enhancements

- Authentication & authorization
- Real email/WhatsApp integrations
- Advanced filtering & search
- Analytics & reporting
- Real-time notifications
- Lead scoring refinement
- Multi-user support


