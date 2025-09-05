import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { ArrowRight, CheckCircle, Code, Palette, Smartphone, Search, Wrench, ShoppingCart, Zap, Clock, Award, TrendingUp, Package, CreditCard, Truck, BarChart, Users, Globe, Shield } from "lucide-react";
import Neural3DOptimized from "@/components/ui/neural-3d-optimized";

export default function Services() {
  const services = [
    {
      id: "custom-design",
      title: "Custom Website Design",
      icon: Palette,
      description: "Professional designs that reflect your brand and engage visitors.",
      features: [
        "Custom visual design",
        "User-friendly layouts",
        "Mobile-responsive design", 
        "Brand integration",
        "Professional graphics"
      ],
      color: "cyan"
    },
    {
      id: "full-development",
      title: "Full Website Development",
      icon: Code,
      description: "Custom websites built with modern technology and best practices.",
      features: [
        "Custom coded websites",
        "Fast loading speeds",
        "Content management",
        "Database integration",
        "API integrations"
      ],
      color: "purple"
    },
    {
      id: "ecommerce-solutions",
      title: "E-commerce Solutions",
      icon: ShoppingCart,
      description: "Complete online stores with advanced selling capabilities and payment processing.",
      features: [
        "Full product catalog management",
        "Secure payment gateways (Stripe, PayPal)",
        "Inventory tracking & alerts",
        "Order management system",
        "Shipping & tax calculations",
        "Customer accounts & profiles",
        "Advanced search & filtering",
        "Mobile shopping optimization"
      ],
      color: "orange",
      badge: "Popular"
    },
    {
      id: "dropshipping-platforms",
      title: "Dropshipping Platforms",
      icon: Zap,
      description: "Automated dropshipping systems with supplier integrations and order fulfillment.",
      features: [
        "Supplier API integrations",
        "Automated order processing",
        "Real-time inventory sync",
        "Multi-supplier management",
        "Profit margin calculators",
        "Customer service automation",
        "Performance analytics",
        "Return & refund handling"
      ],
      color: "green",
      badge: "Trending"
    },
    {
      id: "mobile-optimization",
      title: "Mobile Optimization",
      icon: Smartphone,
      description: "Perfect mobile experience on all devices and screen sizes.",
      features: [
        "Mobile-first design",
        "Touch-friendly interface",
        "Fast mobile loading",
        "Cross-device compatibility",
        "Mobile SEO",
        "Progressive Web App (PWA)",
        "Offline functionality"
      ],
      color: "blue"
    },
    {
      id: "seo-marketing",
      title: "SEO & Digital Marketing",
      icon: Search,
      description: "Search engine optimization and marketing tools to grow your online presence.",
      features: [
        "Technical SEO optimization",
        "Local SEO setup",
        "Content marketing integration",
        "Social media integration",
        "Email marketing automation",
        "Analytics & conversion tracking",
        "Google Ads integration",
        "Performance reporting"
      ],
      color: "yellow"
    },
    {
      id: "maintenance-support",
      title: "Maintenance & Support",
      icon: Wrench,
      description: "Ongoing maintenance and support to keep your website running smoothly.",
      features: [
        "Security updates & monitoring",
        "Performance optimization",
        "Content updates",
        "Technical support",
        "Backup & recovery",
        "SSL certificate management",
        "Uptime monitoring"
      ],
      color: "purple"
    }
  ];

  const pricingTiers = [
    {
      name: "Landing Page Package",
      subtitle: "Primorpho Landing Page Package",
      price: "Starting at $1,000+",
      timeline: "1-2 weeks",
      description: "A single, high-impact page designed to be cleaner, faster, and more custom than Wix, GoDaddy, or other template-based platforms. Perfect for product launches, events, or lead generation.",
      value: "Perfect entry point for focused projects requiring a single, high-converting page",
      features: [
        "Custom UX/UI design",
        "Fully responsive (desktop + mobile)",
        "Smooth hosting setup",
        "Contact form or lead capture",
        "Basic SEO setup",
        "One round of revisions included"
      ],
      addOns: [
        "Animation/motion effects",
        "Copywriting",
        "Embedded video/interactive features",
        "Email marketing integration",
        "Analytics & tracking setup"
      ],
      popular: false,
      color: "green",
      bestFor: "Product launches, events, and focused campaigns",
      isEntryLevel: true
    },
    {
      name: "Foundation",
      price: "Starting at $3,500+",
      timeline: "2-3 weeks",
      description: "Professional web presence built to the highest standards with reliable functionality",
      value: "Perfect for businesses ready to establish a strong professional foundation online",
      features: [
        "Strategic brand positioning online",
        "Lead-generating contact systems",
        "Mobile-first responsive design",
        "Search engine optimization foundation",
        "Professional content presentation",
        "Performance-optimized delivery",
        "30-day launch support"
      ],
      addOns: [
        "Advanced animations/interactions",
        "Content strategy and copywriting",
        "Additional pages beyond core structure",
        "Enhanced SEO optimization",
        "Social media integration",
        "Basic analytics and tracking setup"
      ],
      popular: false,
      color: "blue",
      bestFor: "New businesses, professionals, and service providers"
    },
    {
      name: "Growth Engine", 
      price: "Starting at $6,000+",
      timeline: "3-4 weeks",
      description: "Advanced systems built with scalable architecture and optimized user experience",
      value: "Built for businesses ready to expand their capabilities with sophisticated features",
      features: [
        "User-focused design and experience",
        "Advanced analytics and tracking",
        "Content management for ongoing updates",
        "Lead nurturing and automation features",
        "Enhanced SEO and marketing integration",
        "Performance monitoring dashboard",
        "90-day growth optimization support"
      ],
      addOns: [
        "E-commerce functionality",
        "Advanced integrations (CRM, email marketing)",
        "Custom admin dashboard",
        "Performance optimization suite",
        "Multi-language support",
        "Advanced security features"
      ],
      popular: true,
      color: "cyan",
      bestFor: "Growing businesses and established companies"
    },
    {
      name: "Market Leader",
      price: "Starting at $12,000+",
      timeline: "4-8 weeks",
      description: "Enterprise-grade solutions built with advanced technology and comprehensive functionality",
      value: "For businesses requiring sophisticated systems with extensive customization and integration",
      features: [
        "Custom application development",
        "Advanced e-commerce and payment systems",
        "Multi-system integrations and automation",
        "Database architecture and management",
        "Scalable infrastructure planning",
        "Priority development and support",
        "1-year strategic partnership",
        "Unlimited feature customization"
      ],
      addOns: [
        "Custom API development",
        "Third-party system integrations",
        "Advanced automation workflows",
        "Mobile app companion",
        "Advanced analytics and reporting",
        "Priority support and maintenance"
      ],
      popular: false,
      color: "purple",
      bestFor: "Established enterprises and high-growth companies"
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      cyan: "text-cyan-400 border-cyan-400/30 bg-cyan-400/10",
      purple: "text-purple-400 border-purple-400/30 bg-purple-400/10",
      green: "text-green-400 border-green-400/30 bg-green-400/10",
      yellow: "text-yellow-400 border-yellow-400/30 bg-yellow-400/10",
      blue: "text-blue-400 border-blue-400/30 bg-blue-400/10",
      orange: "text-orange-400 border-orange-400/30 bg-orange-400/10"
    };
    return colors[color as keyof typeof colors] || colors.cyan;
  };

  return (
    <div className="min-h-screen bg-background relative md:pr-20">
      <Neural3DOptimized intensity="normal" />
      
      {/* Header */}
      <section className="relative pt-20 md:pt-24 pb-6 md:pb-8 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 md:mb-6 page-title break-words hyphens-none whitespace-normal px-2">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-purple-300 to-yellow-300 animate-gradient">
              OUR SERVICES
            </span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-readable max-w-3xl mx-auto break-words hyphens-none overflow-wrap-anywhere px-4">
            Professional web design and development services to help your business grow online.
          </p>
        </div>
      </section>

      {/* Investment Tiers */}
      <section className="py-8 md:py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-4 md:mb-6 text-cyan-400 break-words hyphens-none px-2">
              Strategic Investment Levels
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-readable max-w-3xl mx-auto break-words hyphens-none overflow-wrap-anywhere mb-4 px-4">
              From focused landing pages to comprehensive business platforms - every project is custom-built for your unique goals. These levels represent starting points for our strategic partnership.
            </p>
            <div className="inline-flex items-center gap-2 bg-yellow-400/10 border border-yellow-400/30 rounded-lg px-4 py-2">
              <Award className="w-5 h-5 text-yellow-400" />
              <span className="text-yellow-400 font-semibold">All pricing includes full consultation and custom strategy</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {pricingTiers.map((tier) => (
              <Card key={tier.name} className={`backdrop-blur-sm bg-gray-900/50 border-gray-700/50 hover:border-${tier.color}-400/50 transition-all duration-300 relative ${tier.popular ? 'ring-2 ring-cyan-400/30 scale-105' : ''}`}>
                <CardHeader className="pb-4">
                  {tier.popular && (
                    <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-cyan-500 to-purple-500 text-white">
                      Most Chosen
                    </Badge>
                  )}
                  {tier.isEntryLevel && (
                    <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-green-500 to-emerald-500 text-white">
                      Entry Level
                    </Badge>
                  )}
                  <div className="text-center mb-4">
                    <CardTitle className={`text-xl md:text-2xl ${tier.isEntryLevel ? 'text-green-400' : 'text-cyan-400'} mb-2`}>
                      {tier.subtitle || tier.name}
                    </CardTitle>
                    <div className="text-xl md:text-2xl font-bold text-white mb-1">{tier.price}</div>
                    <div className="flex items-center justify-center gap-2 text-sm text-gray-400 mb-3">
                      <Clock className="w-4 h-4" />
                      <span>{tier.timeline}</span>
                    </div>
                  </div>
                  
                  <div className="bg-gray-800/50 rounded-lg p-4 mb-4">
                    <p className="text-sm font-semibold text-cyan-300 mb-2">{tier.value}</p>
                    <p className="text-sm text-gray-400">{tier.description}</p>
                  </div>
                  
                  <div className="text-xs font-semibold text-purple-300 mb-3">
                    BEST FOR: {tier.bestFor}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 mb-6">
                    {tier.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-300">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  {tier.addOns && (
                    <div className="space-y-3 mb-6">
                      <div className="text-xs font-semibold text-yellow-400 mb-2">
                        OPTIONAL ADD-ONS:
                      </div>
                      {tier.addOns.map((addOn, idx) => (
                        <div key={idx} className="flex items-start gap-3">
                          <div className="w-4 h-4 border-2 border-yellow-400/50 rounded mt-0.5 flex-shrink-0"></div>
                          <span className="text-xs text-gray-400">{addOn}</span>
                        </div>
                      ))}
                    </div>
                  )}
                  <div className="space-y-3">
                    <Button 
                      className={`glass-button w-full ${
                        tier.popular 
                          ? 'bg-cyan-400/10 border border-cyan-400/20 text-cyan-400 hover:bg-cyan-400/20' 
                          : tier.isEntryLevel 
                            ? 'bg-green-400/10 border border-green-400/20 text-green-400 hover:bg-green-400/20'
                            : 'bg-gray-800/50 border border-gray-600/50 text-gray-300 hover:bg-gray-700/50'
                      }`}
                      asChild
                    >
                      <Link href={`/contact?package=${tier.name === 'Landing Page Package' ? 'landing' : tier.name === 'Foundation' ? 'essential' : tier.name === 'Growth Engine' ? 'business' : 'enterprise'}`}>
                        Start Consultation
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Link>
                    </Button>
                    <Button 
                      variant="outline"
                      className="w-full border-gray-600/50 text-gray-400 hover:bg-gray-800/50 text-xs"
                      asChild
                    >
                      <Link href={`/custom-quote?package=${tier.name === 'Landing Page Package' ? 'landing' : tier.name === 'Foundation' ? 'essential' : tier.name === 'Growth Engine' ? 'business' : 'enterprise'}`}>
                        Get Detailed Quote
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Value Proposition */}
          <div className="mt-12">
            <Card className="backdrop-blur-sm bg-gradient-to-br from-cyan-400/5 to-purple-400/5 border-cyan-400/30 p-6 md:p-8">
              <div className="text-center">
                <h3 className="text-xl md:text-2xl font-bold text-cyan-400 mb-4">
                  Why Invest in Professional Web Development?
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-400 mb-2">VALUE</div>
                    <p className="text-sm text-gray-300">Professional websites deliver measurable business value</p>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-yellow-400 mb-2">24/7</div>
                    <p className="text-sm text-gray-300">Your website works around the clock to generate leads</p>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-purple-400 mb-2">GROWTH</div>
                    <p className="text-sm text-gray-300">Scalable foundation that grows with your business</p>
                  </div>
                </div>
                <p className="text-sm text-gray-400 max-w-2xl mx-auto">
                  Professional web development helps businesses achieve their goals through better lead generation, improved conversion rates, and enhanced credibility. Results vary based on your business, market, and implementation.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-6 md:py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {services.map((service) => (
              <Card key={service.id} className={`backdrop-blur-sm bg-gray-900/50 border-gray-700/50 hover:${getColorClasses(service.color).split(' ')[1]} transition-all duration-300 relative overflow-hidden`}>
                <CardHeader>
                  <div className="flex items-center gap-4 mb-4">
                    <div className={`p-3 rounded-lg ${getColorClasses(service.color)}`}>
                      <service.icon className="w-6 h-6" />
                    </div>
                    {service.badge && (
                      <Badge variant="outline" className={service.badge === 'Popular' ? 'text-orange-400 border-orange-400/30' : service.badge === 'Trending' ? 'text-green-400 border-green-400/30' : 'text-yellow-400 border-yellow-400/30'}>
                        {service.badge}
                      </Badge>
                    )}
                  </div>
                  <CardTitle className="text-xl text-cyan-400 mb-3">
                    {service.title}
                  </CardTitle>
                  <p className="text-readable leading-relaxed">
                    {service.description}
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-300">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Specialized Services */}
      <section className="py-8 md:py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold mb-4 text-purple-400 break-words">
              Specialized E-commerce & Business Solutions
            </h2>
            <p className="text-base md:text-lg text-readable max-w-3xl mx-auto break-words">
              Advanced features and integrations for serious online businesses ready to scale.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="backdrop-blur-sm bg-gray-900/50 border-purple-400/30 p-6">
              <div className="text-center">
                <CreditCard className="w-8 h-8 text-purple-400 mx-auto mb-3" />
                <h3 className="font-semibold text-purple-400 mb-2">Payment Processing</h3>
                <ul className="text-sm text-gray-300 space-y-1">
                  <li>• Stripe & PayPal integration</li>
                  <li>• Subscription billing</li>
                  <li>• Multi-currency support</li>
                  <li>• Fraud protection</li>
                </ul>
              </div>
            </Card>

            <Card className="backdrop-blur-sm bg-gray-900/50 border-green-400/30 p-6">
              <div className="text-center">
                <Truck className="w-8 h-8 text-green-400 mx-auto mb-3" />
                <h3 className="font-semibold text-green-400 mb-2">Fulfillment & Shipping</h3>
                <ul className="text-sm text-gray-300 space-y-1">
                  <li>• Real-time shipping rates</li>
                  <li>• Order tracking</li>
                  <li>• Warehouse integrations</li>
                  <li>• International shipping</li>
                </ul>
              </div>
            </Card>

            <Card className="backdrop-blur-sm bg-gray-900/50 border-cyan-400/30 p-6">
              <div className="text-center">
                <BarChart className="w-8 h-8 text-cyan-400 mx-auto mb-3" />
                <h3 className="font-semibold text-cyan-400 mb-2">Analytics & Reporting</h3>
                <ul className="text-sm text-gray-300 space-y-1">
                  <li>• Sales performance tracking</li>
                  <li>• Customer behavior analysis</li>
                  <li>• Inventory forecasting</li>
                  <li>• Performance optimization</li>
                </ul>
              </div>
            </Card>

            <Card className="backdrop-blur-sm bg-gray-900/50 border-yellow-400/30 p-6">
              <div className="text-center">
                <Users className="w-8 h-8 text-yellow-400 mx-auto mb-3" />
                <h3 className="font-semibold text-yellow-400 mb-2">Customer Management</h3>
                <ul className="text-sm text-gray-300 space-y-1">
                  <li>• Customer profiles & history</li>
                  <li>• Loyalty programs</li>
                  <li>• Email automation</li>
                  <li>• Support ticket system</li>
                </ul>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Process Preview */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <Card className="backdrop-blur-sm bg-gray-900/50 border-cyan-400/30 p-8">
            <div className="text-center mb-8">
              <h3 className="text-2xl md:text-3xl font-bold text-cyan-400 mb-4">
                Our Development Process
              </h3>
              <p className="text-readable text-lg">
                A streamlined, transparent workflow designed to deliver exceptional results.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="text-center">
                <div className="w-12 h-12 bg-cyan-400/20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-cyan-400 font-bold">1</span>
                </div>
                <h4 className="font-semibold text-cyan-400 mb-2">Discovery</h4>
                <p className="text-sm text-gray-400">Understand your goals</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-purple-400/20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-purple-400 font-bold">2</span>
                </div>
                <h4 className="font-semibold text-purple-400 mb-2">Design</h4>
                <p className="text-sm text-gray-400">Create visual concept</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-yellow-400/20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-yellow-400 font-bold">3</span>
                </div>
                <h4 className="font-semibold text-yellow-400 mb-2">Develop</h4>
                <p className="text-sm text-gray-400">Build your website</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-green-400/20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-green-400 font-bold">4</span>
                </div>
                <h4 className="font-semibold text-green-400 mb-2">Launch</h4>
                <p className="text-sm text-gray-400">Go live & support</p>
              </div>
            </div>

            <div className="text-center">
              <Button 
                size="lg" 
                variant="outline"
                className="border-purple-400/20 text-purple-400 hover:bg-purple-400/10 px-8 py-4"
                asChild
              >
                <Link href="/process">
                  View Detailed Process
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
            </div>
          </Card>
        </div>
      </section>

      {/* Consultation Process */}
      <section className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <Card className="backdrop-blur-sm bg-gray-900/50 border-purple-400/30 p-8">
            <div className="text-center mb-8">
              <h3 className="text-2xl md:text-3xl font-bold text-purple-400 mb-4">
                Our Strategic Consultation Process
              </h3>
              <p className="text-readable text-lg max-w-3xl mx-auto">
                Every successful project starts with understanding your unique business goals, challenges, and opportunities.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-cyan-400/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-cyan-400 font-bold text-xl">1</span>
                </div>
                <h4 className="font-semibold text-cyan-400 mb-2 text-lg">Discovery Call</h4>
                <p className="text-sm text-gray-400">Deep dive into your business objectives, target audience, and competitive landscape</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-400/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-purple-400 font-bold text-xl">2</span>
                </div>
                <h4 className="font-semibold text-purple-400 mb-2 text-lg">Strategic Planning</h4>
                <p className="text-sm text-gray-400">Custom strategy development with detailed project roadmap and success metrics</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-yellow-400/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-yellow-400 font-bold text-xl">3</span>
                </div>
                <h4 className="font-semibold text-yellow-400 mb-2 text-lg">Partnership</h4>
                <p className="text-sm text-gray-400">Transparent execution with regular updates and collaborative refinement</p>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl md:text-4xl font-bold mb-4 text-cyan-400">
            Ready to Transform Your Business Online?
          </h3>
          <p className="text-lg text-readable mb-6">
            Let's discuss your vision and create a strategic plan for your digital growth.
          </p>
          <div className="bg-gray-800/30 rounded-lg p-6 mb-8 max-w-2xl mx-auto">
            <p className="text-sm text-yellow-400 font-semibold mb-2">FREE STRATEGY SESSION INCLUDES:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-gray-300">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-400" />
                <span>Business goal analysis</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-400" />
                <span>Competitive landscape review</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-400" />
                <span>Custom strategy recommendations</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-400" />
                <span>Investment level guidance</span>
              </div>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border-2 border-cyan-400/50 text-white hover:border-cyan-400/80 px-8 py-4"
              asChild
            >
              <Link href="/contact">
                Book Free Strategy Session
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="border-purple-400/20 text-purple-400 hover:bg-purple-400/10 px-8 py-4"
              asChild
            >
              <Link href="/portfolio">
                View Success Stories
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}