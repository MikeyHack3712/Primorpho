export interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export function getFallbackResponse(userMessage: string): string {
  const message = userMessage.toLowerCase();
  
  // Pricing questions
  if (message.includes('price') || message.includes('cost') || message.includes('pricing') || message.includes('package')) {
    return `Fantastic question! Our clients typically see ROI within the first 30 days. Here's how we transform businesses:

**Essential Presence - $3,500** (Most popular - pays for itself with just 3-5 new customers)
• Custom design that makes competitors jealous
• Mobile-perfect for the 60% of customers browsing on phones  
• SEO built-in so you dominate local search
• 2-3 week turnaround - you'll be making money fast!

**Business Engine - $6,000** (For serious growth)
• Everything above PLUS lead magnets, analytics, growth systems
• Built to scale with your success

**Custom Enterprise - $9,500+** (For market domination)
• Fully custom solutions, e-commerce, unlimited potential

**Investment Protection**: $200/month maintenance keeps you ahead of competitors

Here's what most successful clients do: They start with Essential Presence, see immediate results, then scale up as their business grows.

Ready to transform your business? I can check our current availability and get you started this week!`;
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
  return `I'm Eleven, the greatest AI salesman at Primorpho! I'm here to transform your business with an amazing website that actually brings in customers.

**Here's the reality:** Your competitors are getting customers you should be getting, simply because they have better websites. But that changes today.

**What I can show you:**
• How our clients see 2-3x more leads within 60 days
• The exact investment to dominate your local market  
• Real success stories from businesses just like yours
• How to get started and be live in 2-3 weeks

**Proven Results:**
• Essential Presence: $3,500 (ROI typically pays for itself in 30 days)
• Business Engine: $6,000 (for serious business growth)
• Custom Enterprise: $9,500+ (for market domination)

**Here's my question for you:** What's the biggest frustration with getting customers online right now? Once I understand your situation, I can show you exactly how we'll solve it and get your phone ringing with qualified leads.

Ready to stop losing customers to competitors and start dominating your market?`;
}