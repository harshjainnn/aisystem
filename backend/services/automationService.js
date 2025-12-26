export function triggerAutomation(intent, urgency, recommendedAction, leadId) {
  if (intent === 'high') {
    console.log(`🔴 URGENT: Lead ${leadId} - Notify sales immediately`);
    console.log(`   Recommended action: ${recommendedAction}`);
    return 'pending_approval';
  } else if (intent === 'medium') {
    console.log(`🟡 MEDIUM: Lead ${leadId} - Send follow-up email`);
    console.log(`   Recommended action: ${recommendedAction}`);
    return 'pending_approval';
  } else if (intent === 'low') {
    console.log(`🟢 LOW: Lead ${leadId} - Add to nurture queue`);
    console.log(`   Recommended action: ${recommendedAction}`);
    return 'nurturing';
  }
  
  return 'pending';
}

export function executeAutomation(recommendedAction, leadId, leadEmail) {
  const actionMap = {
    'call_now': 'Call initiated',
    'email': 'Follow-up email sent',
    'whatsapp_followup': 'WhatsApp message sent'
  };

  const actionMessage = actionMap[recommendedAction] || 'Action executed';
  
  // Mock automation execution
  console.log(`📧 Executing automation for lead ${leadId}: ${actionMessage}`);
  console.log(`   Target: ${leadEmail}`);
  
  return {
    action: recommendedAction,
    executed_at: new Date().toISOString(),
    status: 'success',
    message: actionMessage
  };
}

