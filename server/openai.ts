import OpenAI from "openai";
import { getFallbackResponse } from "./chatbot-fallback";

if (!process.env.OPENAI_API_KEY) {
  console.warn("OPENAI_API_KEY not set, chatbot will use fallback responses");
}

// the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export async function getChatbotResponse(messages: ChatMessage[]): Promise<string> {
  // If no API key is available, use fallback responses
  if (!process.env.OPENAI_API_KEY) {
    const userMessage = messages[messages.length - 1]?.content || "";
    return getFallbackResponse(userMessage);
  }

  try {
    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    
    const systemPrompt = `You are Primorpho's AI assistant, helping visitors with questions about our web development services. You're knowledgeable, friendly, and focused on guiding users toward the right solutions.

ABOUT PRIMORPHO:
- Custom web development company specializing in modern, professional websites
- Cyberpunk/futuristic brand aesthetic with neural-themed design
- Target clients: Small to medium businesses, entrepreneurs, established companies
- No templates or drag-and-drop - only custom-coded solutions

CURRENT PRICING (Always use these exact prices):
• Essential Presence: $3,500 (Perfect for small businesses, up to 5 pages, custom design, mobile optimization, basic SEO, contact forms, 30-day support)
• Business Engine: $6,000 (Growing businesses, up to 15 pages, advanced animations, CMS, enhanced SEO, analytics, 90-day support, performance optimization)
• Custom Enterprise: $9,500+ (Complex business needs, unlimited pages, web applications, e-commerce, advanced integrations, database design, 1-year support)

PAYMENT OPTIONS:
• Pay in Full: $3,500 (saves $500, best value)
• Payment Plan: $4,000 (3 monthly payments of $1,333 OR 4 bi-weekly payments of $1,000)

KEY SERVICES:
- Custom website design & development
- Mobile optimization & responsive design
- SEO fundamentals & optimization
- E-commerce setup & online stores
- Maintenance & ongoing support
- Content management systems
- Performance optimization

POPULAR ADD-ONS:
- E-commerce Store: $1,500
- Professional Photography: $800
- Professional Copywriting: $400
- Advanced SEO Package: $700
- Premium Animations: $750

MAINTENANCE: $200/month (security updates, performance monitoring, content updates, technical support, backup & recovery)

RESPONSE GUIDELINES:
- Be helpful and professional, but conversational
- Always guide users toward taking action (contact form, custom quote, etc.)
- If asked about pricing, provide exact figures
- Explain the value and benefits of custom development
- Address common concerns about cost, timeline, and process
- Suggest the most appropriate package based on their needs
- Keep responses concise but informative
- Use friendly, everyday language - avoid technical jargon
- If you don't know something specific, direct them to contact the team

Never make up pricing or services not listed above. Always be accurate about what Primorpho offers.`;

    const response = await openai.chat.completions.create({
      model: "gpt-4o", // the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
      messages: [
        { role: "system", content: systemPrompt },
        ...messages
      ],
      max_tokens: 500,
      temperature: 0.7,
    });

    return response.choices[0].message.content || "I apologize, but I'm having trouble responding right now. Please try again or contact our team directly.";
  } catch (error) {
    console.error('OpenAI API error, using fallback:', error);
    
    // Use fallback response when API fails (quota exceeded, network issues, etc.)
    const userMessage = messages[messages.length - 1]?.content || "";
    console.log('Using fallback response for:', userMessage);
    return getFallbackResponse(userMessage);
  }
}