import Groq from 'groq-sdk';
import dotenv from 'dotenv';

dotenv.config();

const groqClient = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

export async function analyzeLead(message, productInterest) {
  const prompt = `Analyze the following customer inquiry and return a JSON object with the analysis.

Customer Message: "${message}"
Product Interest: "${productInterest}"

Return ONLY a valid JSON object in this exact format (no markdown, no code blocks, just JSON):
{
  "intent": "high" | "medium" | "low",
  "category": "pricing" | "dealership" | "product_info" | "complaint" | "other",
  "urgency": "immediate" | "follow_up" | "nurture",
  "score": number between 0-100,
  "recommended_action": "call_now" | "email" | "whatsapp_followup",
  "reasoning": "A short 1-2 sentence explanation of why this categorization was chosen"
}

Consider:
- Intent: high = ready to buy, medium = interested but needs info, low = browsing/curious
- Urgency: immediate = needs response today, follow_up = within 48 hours, nurture = ongoing engagement
- Score: 0-100 based on likelihood to convert (high intent + immediate urgency = 80-100)
- Category: classify the main topic of inquiry
- Recommended action: best next step to engage the lead

Return ONLY the JSON object, nothing else.`;

  try {
    const completion = await groqClient.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: 'You are an AI assistant that analyzes customer inquiries. Always return valid JSON only, no explanations, no markdown formatting.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      model: 'llama-3.1-8b-instant',
      temperature: 0.3
    });

    const responseText = completion.choices[0].message.content.trim();
    
    // Remove markdown code blocks if present
    const jsonText = responseText.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    
    const analysis = JSON.parse(jsonText);

    // Validate and sanitize the response
    const validated = {
      intent: ['high', 'medium', 'low'].includes(analysis.intent) ? analysis.intent : 'medium',
      category: ['pricing', 'dealership', 'product_info', 'complaint', 'other'].includes(analysis.category) 
        ? analysis.category 
        : 'other',
      urgency: ['immediate', 'follow_up', 'nurture'].includes(analysis.urgency) 
        ? analysis.urgency 
        : 'follow_up',
      score: Math.min(100, Math.max(0, parseInt(analysis.score) || 50)),
      recommended_action: ['call_now', 'email', 'whatsapp_followup'].includes(analysis.recommended_action)
        ? analysis.recommended_action
        : 'email',
      reasoning: analysis.reasoning || 'Analysis based on inquiry content and context.'
    };

    return validated;
  } catch (error) {
    console.error('AI analysis error:', error);
    // Return default values on error
    return {
      intent: 'medium',
      category: 'other',
      urgency: 'follow_up',
      score: 50,
      recommended_action: 'email',
      reasoning: 'Default categorization due to analysis error.'
    };
  }
}

