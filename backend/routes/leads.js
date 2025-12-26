import express from 'express';
import { Lead } from '../models/Lead.js';
import { analyzeLead } from '../services/aiService.js';
import { triggerAutomation, executeAutomation } from '../services/automationService.js';

const router = express.Router();

// POST /api/leads - Create a new lead with AI analysis
router.post('/', async (req, res) => {
  try {
    const { name, email, phone, product_interest, message } = req.body;

    // Validate required fields
    if (!name || !email || !phone || !product_interest || !message) {
      return res.status(400).json({ 
        error: 'Missing required fields: name, email, phone, product_interest, message' 
      });
    }

    // Get AI analysis
    console.log('🤖 Analyzing lead with AI...');
    const aiAnalysis = await analyzeLead(message, product_interest);
    console.log('✅ AI Analysis:', aiAnalysis);

    // Trigger automation and get status
    const status = triggerAutomation(
      aiAnalysis.intent,
      aiAnalysis.urgency,
      aiAnalysis.recommended_action,
      'temp'
    );

    // Create lead document with initial timeline entry
    const lead = Lead.create({
      name,
      email,
      phone,
      product_interest,
      message,
      intent: aiAnalysis.intent,
      category: aiAnalysis.category,
      urgency: aiAnalysis.urgency,
      score: aiAnalysis.score,
      recommended_action: aiAnalysis.recommended_action,
      ai_reasoning: aiAnalysis.reasoning,
      status,
      automation_log: [],
      activity_timeline: [
        {
          event: 'Lead submitted',
          details: 'New inquiry received from customer'
        },
        {
          event: 'AI categorized',
          details: `Intent: ${aiAnalysis.intent}, Urgency: ${aiAnalysis.urgency}, Score: ${aiAnalysis.score}`
        }
      ]
    });

    console.log(`✅ Lead saved: ${lead.id}`);

    res.status(201).json({
      success: true,
      lead: lead
    });
  } catch (error) {
    console.error('Error creating lead:', error);
    res.status(500).json({ error: 'Failed to create lead', details: error.message });
  }
});

// GET /api/leads - Get all leads
router.get('/', async (req, res) => {
  try {
    const leads = Lead.findAll();
    res.json({ success: true, leads });
  } catch (error) {
    console.error('Error fetching leads:', error);
    res.status(500).json({ error: 'Failed to fetch leads', details: error.message });
  }
});

// PATCH /api/leads/:id/approve - Approve AI recommended action
router.patch('/:id/approve', async (req, res) => {
  try {
    const lead = Lead.findById(parseInt(req.params.id));
    
    if (!lead) {
      return res.status(404).json({ error: 'Lead not found' });
    }

    // Execute automation
    const automationResult = executeAutomation(lead.recommended_action, lead.id, lead.email);
    
    // Add automation log
    Lead.addAutomationLog(lead.id, automationResult);
    
    // Add timeline entry
    Lead.addActivity(lead.id, {
      event: 'Action approved',
      details: `AI recommended action approved: ${automationResult.message}`
    });
    
    Lead.addActivity(lead.id, {
      event: 'Automation executed',
      details: automationResult.message
    });

    // Update status
    const updated = Lead.update(lead.id, { status: 'approved' });

    console.log(`✅ Approved and executed automation for lead ${lead.id}: ${lead.recommended_action}`);
    
    res.json({ 
      success: true, 
      lead: updated,
      automation_executed: automationResult
    });
  } catch (error) {
    console.error('Error approving lead:', error);
    res.status(500).json({ error: 'Failed to approve lead', details: error.message });
  }
});

// PATCH /api/leads/:id/contacted - Mark lead as contacted
router.patch('/:id/contacted', async (req, res) => {
  try {
    const lead = Lead.findById(parseInt(req.params.id));
    
    if (!lead) {
      return res.status(404).json({ error: 'Lead not found' });
    }

    // Add timeline entry
    Lead.addActivity(lead.id, {
      event: 'Marked as contacted',
      details: 'Lead has been contacted by sales team'
    });

    const updated = Lead.update(lead.id, { status: 'contacted' });

    console.log(`✅ Marked lead ${lead.id} as contacted`);
    
    res.json({ success: true, lead: updated });
  } catch (error) {
    console.error('Error updating lead:', error);
    res.status(500).json({ error: 'Failed to update lead', details: error.message });
  }
});

// PATCH /api/leads/:id/reject - Reject AI recommended action
router.patch('/:id/reject', async (req, res) => {
  try {
    const lead = Lead.findById(parseInt(req.params.id));
    
    if (!lead) {
      return res.status(404).json({ error: 'Lead not found' });
    }

    // Add timeline entry
    Lead.addActivity(lead.id, {
      event: 'Action rejected',
      details: `AI recommended action rejected: ${lead.recommended_action}`
    });

    const updated = Lead.update(lead.id, { status: 'rejected' });

    console.log(`❌ Rejected action for lead ${lead.id}`);
    
    res.json({ success: true, lead: updated });
  } catch (error) {
    console.error('Error rejecting lead:', error);
    res.status(500).json({ error: 'Failed to reject lead', details: error.message });
  }
});

export default router;

