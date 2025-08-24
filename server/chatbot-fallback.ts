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
    return `We specialize in custom web development with these core services:

• **Custom Website Design** - Unique, professional designs that reflect your brand
• **Full Website Development** - Custom coded websites (no templates!)
• **Mobile Optimization** - Perfect performance on all devices
• **SEO Fundamentals** - Built-in optimization to help you get found online
• **E-commerce Setup** - Complete online stores with payment processing
• **Maintenance & Support** - Ongoing technical support and updates

**Popular Add-ons:**
• E-commerce Store: $1,500
• Professional Photography: $800
• Advanced SEO Package: $700
• Premium Animations: $750

Ready to get started? Contact us for a free consultation!`;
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
To create websites that work as your best salesperson - available 24/7 to showcase your expertise, tell your story, and convert visitors into customers.

Ready to transform your online presence? Let's discuss your project!`;
  }
  
  // E-commerce questions
  if (message.includes('ecommerce') || message.includes('e-commerce') || message.includes('online store') || message.includes('shop')) {
    return `We create powerful e-commerce solutions that drive sales:

**E-commerce Features:**
• Product catalog management
• Secure payment processing (Stripe, PayPal, etc.)
• Inventory tracking & management
• Order management system
• Shipping integration
• Customer accounts & profiles
• Mobile-optimized shopping experience

**E-commerce Add-on: $1,500**
Perfect for Business Engine and Custom Enterprise packages.

**Included:**
• Complete store setup
• Payment gateway integration
• Product upload & organization
• Tax & shipping configuration
• Order management training

**Popular E-commerce Platforms:**
• Custom solutions for maximum flexibility
• Shopify integration when preferred
• WooCommerce for WordPress sites

Ready to start selling online? Let's build your digital storefront!`;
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