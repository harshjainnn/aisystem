import os
import logging
from contextlib import asynccontextmanager
from fastapi import FastAPI, Depends, BackgroundTasks
from fastapi.responses import HTMLResponse
from sqlalchemy.orm import Session
from pydantic import BaseModel, EmailStr
from typing import List, Optional
from datetime import datetime
from models import Lead
from database import get_db, init_db

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

groq_client = None
USE_GROQ = False

try:
    import groq
    groq_api_key = os.getenv("GROQ_API_KEY")
    if groq_api_key:
        groq_client = groq.Groq(api_key=groq_api_key)
        USE_GROQ = True
        logger.info("Groq API client initialized successfully")
    else:
        logger.error("GROQ_API_KEY not found! Please set the environment variable.")
except ImportError:
    logger.error("Groq package not installed. Run: pip install groq")
except Exception as e:
    logger.error(f"Failed to initialize Groq client: {e}")

@asynccontextmanager
async def lifespan(app: FastAPI):
    init_db()
    yield

app = FastAPI(lifespan=lifespan)

class LeadCreate(BaseModel):
    name: str
    email: EmailStr
    product_interest: str
    message: str

class LeadResponse(BaseModel):
    id: int
    name: str
    email: str
    product_interest: str
    message: str
    intent: str
    status: str
    created_at: datetime

    class Config:
        from_attributes = True

def classify_intent(message: str) -> str:
    prompt = f"""Classify the following customer inquiry into exactly one of these three categories: "High Intent", "Medium Intent", or "Low Intent".

Consider these factors:
- Urgency indicators (immediate, urgent, asap, soon)
- Pricing questions (cost, price, budget, quote)
- Bulk order mentions (multiple, bulk, quantity, enterprise)
- Timeline references (deadline, timeline, when, schedule)

Customer message: "{message}"

Respond with ONLY one of these exact labels: High Intent, Medium Intent, or Low Intent."""

    try:
        if USE_GROQ and groq_client:
            response = groq_client.chat.completions.create(
                model="llama-3.1-8b-instant",
                messages=[{"role": "user", "content": prompt}],
                temperature=0.3
            )
            intent = response.choices[0].message.content.strip()
        else:
            logger.warning("Groq client not available, defaulting to Medium Intent")
            return "Medium Intent"
        
        valid_intents = ["High Intent", "Medium Intent", "Low Intent"]
        if intent not in valid_intents:
            intent = "Medium Intent"
        
        return intent
    except Exception as e:
        logger.error(f"AI classification error: {e}")
        return "Medium Intent"

def process_automation(intent: str, lead_id: int, db: Session):
    lead = db.query(Lead).filter(Lead.id == lead_id).first()
    if not lead:
        return
    
    if intent == "High Intent":
        lead.status = "Needs Human Follow-up"
        logger.info(f"Notify sales team for lead ID: {lead_id}")
    elif intent == "Medium Intent":
        lead.status = "Auto Follow-up Scheduled"
        logger.info(f"Follow-up scheduled for lead ID: {lead_id}")
    elif intent == "Low Intent":
        lead.status = "Auto Responded"
        logger.info(f"Auto response sent for lead ID: {lead_id}")
    
    db.commit()

def simulate_followup(lead_id: int):
    logger.info(f"Simulating follow-up email for lead ID: {lead_id}")

@app.post("/lead", response_model=LeadResponse)
async def create_lead(lead: LeadCreate, background_tasks: BackgroundTasks, db: Session = Depends(get_db)):
    try:
        intent = classify_intent(lead.message)
        
        db_lead = Lead(
            name=lead.name,
            email=lead.email,
            product_interest=lead.product_interest,
            message=lead.message,
            intent=intent,
            status=""
        )
        
        db.add(db_lead)
        db.commit()
        db.refresh(db_lead)
        
        process_automation(intent, db_lead.id, db)
        db.refresh(db_lead)
        
        if intent == "Medium Intent":
            background_tasks.add_task(simulate_followup, db_lead.id)
        
        return db_lead
    except Exception as e:
        logger.error(f"Error creating lead: {e}", exc_info=True)
        db.rollback()
        raise

@app.get("/leads", response_model=List[LeadResponse])
async def get_leads(db: Session = Depends(get_db)):
    leads = db.query(Lead).all()
    return leads

@app.get("/", response_class=HTMLResponse)
async def read_root():
    with open("templates/index.html", "r") as f:
        return HTMLResponse(content=f.read())

@app.get("/view-leads", response_class=HTMLResponse)
async def view_leads():
    with open("templates/leads.html", "r") as f:
        return HTMLResponse(content=f.read())

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

