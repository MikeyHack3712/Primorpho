/**
 * Intelligent Form Generator
 * Analyzes chatbot conversations and generates detailed client requirement forms
 */

export interface ClientRequirements {
  businessInfo: {
    businessName?: string;
    industry?: string;
    targetAudience?: string;
    currentWebsite?: string;
  };
  projectDetails: {
    projectType?: string;
    desiredFeatures?: string[];
    designPreferences?: string;
    timeline?: string;
    budget?: string;
    urgency?: string;
  };
  contactInfo: {
    name?: string;
    email?: string;
    phone?: string;
    preferredContact?: string;
  };
  additionalNotes?: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export function analyzeConversation(messages: ChatMessage[]): ClientRequirements {
  const userMessages = messages.filter(msg => msg.role === 'user').map(msg => msg.content.toLowerCase());
  const fullConversation = userMessages.join(' ');
  
  const requirements: ClientRequirements = {
    businessInfo: {},
    projectDetails: {
      desiredFeatures: []
    },
    contactInfo: {},
    additionalNotes: ''
  };

  // Extract business information
  const businessPatterns = [
    { pattern: /(?:i'm|i am|we're|we are).*(restaurant|law firm|dental|medical|retail|e-commerce|consulting|manufacturing|real estate|fitness|salon|pharmacy|accounting|insurance)/i, key: 'industry' },
    { pattern: /(?:business|company|firm|practice|store|shop|clinic).{0,20}(?:called|named|is)\s+([^,.!?]+)/i, key: 'businessName' },
    { pattern: /(?:target|serve|help|work with).{0,30}(customers|clients|patients|businesses|homeowners|families|professionals)/i, key: 'targetAudience' },
    { pattern: /(?:current|existing|old).{0,20}(?:website|site).{0,30}([\w.-]+\.[\w]{2,})/i, key: 'currentWebsite' }
  ];

  businessPatterns.forEach(({ pattern, key }) => {
    const match = fullConversation.match(pattern);
    if (match && match[1]) {
      requirements.businessInfo[key as keyof typeof requirements.businessInfo] = match[1].trim();
    }
  });

  // Extract project requirements
  const projectPatterns = [
    { pattern: /(?:need|want|looking for).{0,50}(new website|website redesign|e-commerce|online store|landing page|portfolio|blog)/i, key: 'projectType' },
    { pattern: /(?:budget|afford|spend|investment).{0,30}(\$[\d,]+|\d+k?)/i, key: 'budget' },
    { pattern: /(?:timeline|deadline|need it|ready).{0,30}(asap|urgent|this week|this month|next month|\d+\s*weeks?|\d+\s*months?)/i, key: 'timeline' },
    { pattern: /(urgent|asap|rush|quickly|soon|emergency)/i, key: 'urgency' }
  ];

  projectPatterns.forEach(({ pattern, key }) => {
    const match = fullConversation.match(pattern);
    if (match && match[1]) {
      requirements.projectDetails[key as keyof typeof requirements.projectDetails] = match[1].trim();
    }
  });

  // Extract desired features
  const featureKeywords = [
    'e-commerce', 'online store', 'shopping cart', 'payment processing',
    'blog', 'news', 'articles', 'cms',
    'contact form', 'appointment booking', 'scheduling',
    'gallery', 'portfolio', 'showcase',
    'seo', 'search optimization', 'google ranking',
    'mobile responsive', 'mobile friendly',
    'social media integration', 'facebook', 'instagram',
    'analytics', 'tracking', 'reporting',
    'live chat', 'customer support',
    'membership', 'login', 'user accounts',
    'email marketing', 'newsletter',
    'reviews', 'testimonials', 'ratings'
  ];

  featureKeywords.forEach(keyword => {
    if (fullConversation.includes(keyword)) {
      if (!requirements.projectDetails.desiredFeatures?.includes(keyword)) {
        requirements.projectDetails.desiredFeatures?.push(keyword);
      }
    }
  });

  // Extract contact information
  const contactPatterns = [
    { pattern: /(?:my name is|i'm|call me)\s+([a-z]+(?:\s+[a-z]+)?)/i, key: 'name' },
    { pattern: /([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/i, key: 'email' },
    { pattern: /(?:phone|call|number).{0,20}([\d\s\-\(\)]{10,})/i, key: 'phone' }
  ];

  contactPatterns.forEach(({ pattern, key }) => {
    const match = fullConversation.match(pattern);
    if (match && match[1]) {
      requirements.contactInfo[key as keyof typeof requirements.contactInfo] = match[1].trim();
    }
  });

  // Extract design preferences
  const designKeywords = ['modern', 'classic', 'minimalist', 'bold', 'colorful', 'professional', 'creative', 'clean', 'elegant'];
  const designPrefs = designKeywords.filter(keyword => fullConversation.includes(keyword));
  if (designPrefs.length > 0) {
    requirements.projectDetails.designPreferences = designPrefs.join(', ');
  }

  // Add conversation summary as additional notes
  const importantPoints = userMessages.filter(msg => 
    msg.length > 20 && (
      msg.includes('important') || 
      msg.includes('need') || 
      msg.includes('must have') ||
      msg.includes('requirement')
    )
  ).slice(0, 3);
  
  if (importantPoints.length > 0) {
    requirements.additionalNotes = 'Key conversation points:\n' + importantPoints.map(point => `• ${point}`).join('\n');
  }

  return requirements;
}

export function generateFormHTML(requirements: ClientRequirements, conversationSummary: string): string {
  const currentDate = new Date().toLocaleDateString();
  
  return `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Client Requirements Form - Generated from Chatbot Conversation</title>
    <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; line-height: 1.6; color: #333; max-width: 800px; margin: 0 auto; padding: 20px; background: #f8f9fa; }
        .header { background: linear-gradient(135deg, #0ea5e9, #8b5cf6); color: white; padding: 30px; border-radius: 12px; margin-bottom: 30px; text-align: center; }
        .form-section { background: white; padding: 25px; margin-bottom: 20px; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
        .section-title { color: #1e40af; font-size: 1.3em; font-weight: 600; margin-bottom: 15px; border-bottom: 2px solid #e5e7eb; padding-bottom: 10px; }
        .field { margin-bottom: 15px; }
        .field-label { font-weight: 600; color: #374151; margin-bottom: 5px; display: block; }
        .field-value { background: #f3f4f6; padding: 12px; border-radius: 6px; border: 1px solid #d1d5db; }
        .features-list { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 10px; }
        .feature-tag { background: #dbeafe; color: #1e40af; padding: 8px 12px; border-radius: 20px; font-size: 0.9em; text-align: center; }
        .conversation-summary { background: #f0f9ff; border-left: 4px solid #0ea5e9; padding: 20px; margin: 20px 0; font-style: italic; }
        .footer { text-align: center; color: #6b7280; margin-top: 30px; padding: 20px; }
        .missing-info { color: #dc2626; font-style: italic; }
    </style>
</head>
<body>
    <div class="header">
        <h1>🤖 AI-Generated Client Requirements</h1>
        <p>Automatically extracted from chatbot conversation on ${currentDate}</p>
    </div>

    <div class="form-section">
        <h2 class="section-title">📋 Business Information</h2>
        <div class="field">
            <label class="field-label">Business Name:</label>
            <div class="field-value">${requirements.businessInfo.businessName || '<span class="missing-info">Not provided in conversation</span>'}</div>
        </div>
        <div class="field">
            <label class="field-label">Industry:</label>
            <div class="field-value">${requirements.businessInfo.industry || '<span class="missing-info">Not specified</span>'}</div>
        </div>
        <div class="field">
            <label class="field-label">Target Audience:</label>
            <div class="field-value">${requirements.businessInfo.targetAudience || '<span class="missing-info">Not discussed</span>'}</div>
        </div>
        <div class="field">
            <label class="field-label">Current Website:</label>
            <div class="field-value">${requirements.businessInfo.currentWebsite || '<span class="missing-info">No current website mentioned</span>'}</div>
        </div>
    </div>

    <div class="form-section">
        <h2 class="section-title">🎯 Project Requirements</h2>
        <div class="field">
            <label class="field-label">Project Type:</label>
            <div class="field-value">${requirements.projectDetails.projectType || '<span class="missing-info">To be determined</span>'}</div>
        </div>
        <div class="field">
            <label class="field-label">Budget Range:</label>
            <div class="field-value">${requirements.projectDetails.budget || '<span class="missing-info">Budget not discussed</span>'}</div>
        </div>
        <div class="field">
            <label class="field-label">Timeline:</label>
            <div class="field-value">${requirements.projectDetails.timeline || '<span class="missing-info">Timeline not specified</span>'}</div>
        </div>
        <div class="field">
            <label class="field-label">Design Preferences:</label>
            <div class="field-value">${requirements.projectDetails.designPreferences || '<span class="missing-info">Design style not discussed</span>'}</div>
        </div>
        <div class="field">
            <label class="field-label">Urgency Level:</label>
            <div class="field-value">${requirements.projectDetails.urgency || 'Standard timeline'}</div>
        </div>
    </div>

    <div class="form-section">
        <h2 class="section-title">⚡ Desired Features</h2>
        ${requirements.projectDetails.desiredFeatures && requirements.projectDetails.desiredFeatures.length > 0 ? 
          `<div class="features-list">
            ${requirements.projectDetails.desiredFeatures.map(feature => `<div class="feature-tag">${feature}</div>`).join('')}
          </div>` : 
          '<div class="missing-info">No specific features discussed in conversation</div>'
        }
    </div>

    <div class="form-section">
        <h2 class="section-title">📞 Contact Information</h2>
        <div class="field">
            <label class="field-label">Name:</label>
            <div class="field-value">${requirements.contactInfo.name || '<span class="missing-info">Name not provided</span>'}</div>
        </div>
        <div class="field">
            <label class="field-label">Email:</label>
            <div class="field-value">${requirements.contactInfo.email || '<span class="missing-info">Email not provided</span>'}</div>
        </div>
        <div class="field">
            <label class="field-label">Phone:</label>
            <div class="field-value">${requirements.contactInfo.phone || '<span class="missing-info">Phone not provided</span>'}</div>
        </div>
    </div>

    ${requirements.additionalNotes ? `
    <div class="form-section">
        <h2 class="section-title">📝 Additional Notes</h2>
        <div class="field-value">${requirements.additionalNotes.replace(/\n/g, '<br>')}</div>
    </div>
    ` : ''}

    <div class="conversation-summary">
        <h3>💬 Conversation Summary</h3>
        <p>${conversationSummary}</p>
    </div>

    <div class="footer">
        <p><strong>Generated by Primorpho AI Assistant "Eleven"</strong></p>
        <p>This form was automatically created based on the chatbot conversation. Please follow up with the client to confirm details and gather any missing information.</p>
    </div>
</body>
</html>
  `;
}

export function generateConversationSummary(messages: ChatMessage[]): string {
  const userMessages = messages.filter(msg => msg.role === 'user');
  const assistantMessages = messages.filter(msg => msg.role === 'assistant');
  
  const summary = [
    `Client initiated conversation with ${userMessages.length} messages.`,
    `Chatbot provided ${assistantMessages.length} responses.`,
    `Conversation duration: ${Math.round((new Date(messages[messages.length - 1].timestamp).getTime() - new Date(messages[0].timestamp).getTime()) / (1000 * 60))} minutes.`
  ];

  // Add key conversation highlights
  const lastUserMessage = userMessages[userMessages.length - 1]?.content;
  if (lastUserMessage && lastUserMessage.length > 20) {
    summary.push(`Client's final message: "${lastUserMessage.substring(0, 100)}${lastUserMessage.length > 100 ? '...' : ''}"`);
  }

  return summary.join(' ');
}