export interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export function getFallbackResponse(userMessage: string): string {
  const message = userMessage.toLowerCase();
  
  // Pricing questions
  if (message.includes('price') || message.includes('cost') || message.includes('pricing') || message.includes('package')) {
    return `Great question! Here's how our pricing works:

**Foundation - Starting at $3,500** (Professional foundation for growth)
• Strategic brand positioning online
• Lead-generating contact systems
• Mobile-first responsive design
• Search engine optimization foundation
• Takes 2-3 weeks with full consultation

**Growth Engine - Starting at $6,000** (Advanced scaling systems)
• Conversion-optimized user experience
• Advanced analytics and tracking
• Content management for ongoing updates
• Enhanced SEO and marketing integration
• Takes 3-4 weeks with strategic planning

**Market Leader - Starting at $12,000+** (Enterprise dominance)
• Custom application development
• Advanced e-commerce and payment systems
• Multi-system integrations and automation
• 1-year strategic partnership included
• Takes 4-8 weeks with comprehensive consultation

**Maintenance - $200/month** (Optional ongoing support)
• Keeps everything updated, secure, and running smoothly

Most businesses start with Foundation since it establishes a strong professional presence. Each level includes full consultation and custom strategy. Would you like to know more about what's included in any of these investment levels?`;
  }
  
  // Service questions
  if (message.includes('service') || message.includes('what do you do') || message.includes('development')) {
    return `We specialize in custom web development with these comprehensive services:

**Core Services:**
• **Custom Website Design** - Unique, professional designs that reflect your brand
• **Full Website Development** - Custom coded websites (no templates!)
• **E-commerce Solutions** - Complete online stores with advanced selling capabilities
• **Dropshipping Platforms** - Automated systems with supplier integrations
• **Mobile Optimization** - Perfect performance on all devices
• **SEO & Digital Marketing** - Built-in optimization and marketing tools
• **Maintenance & Support** - Ongoing technical support and updates

**E-commerce & Business Features:**
• Multi-vendor marketplaces
• Subscription billing systems
• Inventory management
• Payment processing (Stripe, PayPal)
• Shipping integrations
• Customer management systems
• Analytics & reporting

**Popular Add-ons:**
• Advanced E-commerce Platform: $2,800
• Dropshipping System: $3,200
• AI Chatbot Integration: $750
• Professional Photography: $800

Ready to get started? Contact us for a free strategy consultation!`;
  }
  
  // Timeline/process questions
  if (message.includes('how long') || message.includes('timeline') || message.includes('process') || message.includes('take')) {
    return `Great question! Here's our typical timeline:

**Project Timeline:**
• **Essential Presence**: 2-3 weeks
• **Business Engine**: 4-6 weeks  
• **Custom Enterprise**: 6-12 weeks (depending on complexity)

**Our Process:**
1. Strategy consultation & planning
2. Custom design & wireframing
3. Development & programming
4. Testing & optimization
5. Launch & training
6. Ongoing support

We work efficiently while ensuring quality. Each project includes regular updates and your feedback throughout the process.

Want to discuss your specific timeline? Let's schedule a consultation!`;
  }
  
  // Contact/getting started
  if (message.includes('contact') || message.includes('get started') || message.includes('begin') || message.includes('hire')) {
    return `Ready to get started? Here are the best ways to connect with us:

**Next Steps:**
• **Custom Quote**: Get a detailed proposal tailored to your needs
• **Free Consultation**: Discuss your project and get expert advice
• **Website Audit**: Get a professional analysis of your current site

**Contact Options:**
• Use our contact form for detailed project discussions
• Book a consultation for immediate guidance
• Request a custom quote with our interactive builder

**Response Time**: We respond to all inquiries within 24 hours, usually much faster!

Which option works best for you?`;
  }
  
  // Maintenance questions
  if (message.includes('maintenance') || message.includes('support') || message.includes('update')) {
    return `Our maintenance service keeps your website secure and running smoothly:

**Monthly Maintenance ($200/month):**
• Security updates & monitoring
• Performance optimization
• Content updates & changes
• Technical support & troubleshooting
• Regular backups & recovery services
• Analytics monitoring

**What's Included:**
• Up to 2 hours of updates/changes monthly
• Priority technical support
• Security monitoring & patches
• Performance reports
• 24/7 uptime monitoring

**Additional Support:**
• Emergency fixes within 24 hours
• Extended update packages available
• Training for your team

Want to learn more about keeping your site updated? Contact us!`;
  }
  
  // About/company questions
  if (message.includes('about') || message.includes('who') || message.includes('company') || message.includes('experience')) {
    return `Welcome to Primorpho! Here's what makes us different:

**Our Approach:**
• 7+ years of web development experience
• 100% custom-coded websites (no templates!)
• Focus on performance, SEO, and user experience
• Modern technologies and best practices

**Why Choose Primorpho:**
• Custom solutions tailored to your business
• Fast, mobile-optimized websites
• Built-in SEO for better search rankings
• Ongoing support and maintenance
• 24-hour response time commitment

**Our Mission:**
To create websites that work as your professional foundation - available 24/7 to showcase your expertise, tell your story, and provide a reliable platform for your business.

Ready to discuss your project? Let's explore how we can build something exceptional together!`;
  }
  
  // E-commerce questions
  if (message.includes('ecommerce') || message.includes('e-commerce') || message.includes('online store') || message.includes('shop') || message.includes('dropship')) {
    return `We create comprehensive e-commerce and dropshipping solutions:

**E-commerce Solutions:**
• **Basic Online Store ($1,500)** - Essential selling features
• **Advanced E-commerce Platform ($2,800)** - Full-featured store with analytics
• **Dropshipping Platform ($3,200)** - Automated supplier integrations
• **Multi-Vendor Marketplace ($4,500)** - Your own Amazon-style platform
• **Subscription E-commerce ($2,100)** - Recurring billing systems

**Advanced Features:**
• Real-time inventory management & alerts
• Automated order processing & fulfillment
• Multi-supplier management systems
• Profit margin calculators
• Customer service automation
• Advanced analytics & reporting
• Mobile shopping optimization
• International shipping support

**Payment & Fulfillment:**
• Stripe, PayPal, and other gateways
• Real-time shipping calculations
• Tax management & compliance
• Order tracking systems
• Return & refund handling

**Perfect for:** Product sellers, dropshippers, subscription businesses, and multi-vendor platforms.

Ready to dominate online selling? Let's discuss your e-commerce strategy!`;
  }
  
  // Default helpful response
  return `Hi! I'm Sarah, your AI assistant at Primorpho. I help businesses figure out the best approach for their website projects.

**I can help you with:**
• Understanding our different packages and what's included
• Discussing timelines and project planning
• Explaining how our process works
• Answering questions about features and capabilities

**Our Strategic Investment Levels:**
• Foundation: Starting at $3,500 (professional foundation for growth)
• Growth Engine: Starting at $6,000 (advanced scaling systems)
• Market Leader: Starting at $12,000+ (enterprise-grade dominance)

**What I'd love to know:** What brings you here today? Are you exploring options for a new website, looking to upgrade what you have, or do you have specific questions about our services?

I'm here to help you figure out what makes the most sense for your situation.`;
}