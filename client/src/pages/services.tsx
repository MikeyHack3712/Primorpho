import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { ArrowRight, CheckCircle, Code, Palette, Smartphone, Search, Wrench, ShoppingCart, Zap, Clock, Award } from "lucide-react";
import Neural3DOptimized from "@/components/ui/neural-3d-optimized";

export default function Services() {
  const services = [
    {
      id: "custom-design",
      title: "Custom Website Design",
      icon: Palette,
      description: "Unique, professional designs that reflect your brand and engage your audience.",
      features: [
        "Custom visual design & branding",
        "User experience (UX) optimization",
        "Responsive design for all devices",
        "Brand identity integration",
        "Professional imagery & graphics"
      ],
      color: "cyan"
    },
    {
      id: "full-development",
      title: "Full Website Development",
      icon: Code,
      description: "Complete website development using modern technologies and best practices.",
      features: [
        "Custom coded websites (no templates)",
        "Fast loading & optimized performance",
        "Content management systems",
        "Database integration",
        "Third-party API integrations"
      ],
      color: "purple"
    },
    {
      id: "mobile-optimization",
      title: "Mobile Optimization",
      icon: Smartphone,
      description: "Ensure your website works perfectly on all devices and screen sizes.",
      features: [
        "Mobile-first responsive design",
        "Touch-friendly interfaces",
        "Fast mobile loading speeds",
        "Cross-device compatibility",
        "Mobile SEO optimization"
      ],
      color: "green"
    },
    {
      id: "seo-fundamentals",
      title: "SEO Fundamentals",
      icon: Search,
      description: "Built-in search engine optimization to help your website get found online.",
      features: [
        "On-page SEO optimization",
        "Meta tags & structured data",
        "Page speed optimization",
        "Google Analytics setup",
        "Search engine submission"
      ],
      color: "yellow"
    },
    {
      id: "maintenance-support",
      title: "Maintenance & Support",
      icon: Wrench,
      description: "Ongoing website maintenance and technical support to keep your site running smoothly.",
      features: [
        "Regular security updates",
        "Performance monitoring",
        "Content updates & changes",
        "Technical support & troubleshooting",
        "Backup & recovery services"
      ],
      color: "blue"
    },
    {
      id: "ecommerce-setup",
      title: "E-commerce Setup",
      icon: ShoppingCart,
      description: "Complete online store setup with payment processing and inventory management.",
      features: [
        "Product catalog management",
        "Secure payment processing",
        "Inventory tracking",
        "Order management system",
        "Shipping integration"
      ],
      color: "orange",
      badge: "Optional"
    }
  ];

  const pricingTiers = [
    {
      name: "Essential Presence",
      price: "$3,500",
      description: "Perfect for small businesses and personal websites",
      features: [
        "Up to 5 pages",
        "Custom design",
        "Mobile optimization",
        "Basic SEO setup",
        "Contact forms",
        "30-day support"
      ],
      popular: false,
      color: "blue"
    },
    {
      name: "Business Engine", 
      price: "$6,000",
      description: "Ideal for growing businesses and professional services",
      features: [
        "Up to 15 pages",
        "Advanced design & animations",
        "Content management system",
        "Enhanced SEO optimization",
        "Analytics integration",
        "90-day support",
        "Performance optimization"
      ],
      popular: true,
      color: "cyan"
    },
    {
      name: "Custom Enterprise",
      price: "$9,500+",
      description: "Enterprise solution for complex business needs",
      features: [
        "Unlimited pages",
        "Custom web applications",
        "E-commerce functionality",
        "Advanced integrations",
        "Database design",
        "1-year support",
        "Priority maintenance",
        "Custom features"
      ],
      popular: false,
      color: "purple"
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
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 page-title break-words">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-purple-300 to-yellow-300 animate-gradient">
              OUR SERVICES
            </span>
          </h1>
          <p className="text-lg md:text-xl text-readable max-w-3xl mx-auto break-words">
            Professional web design and development services to help your business grow online.
          </p>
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
                      <Badge variant="outline" className="text-yellow-400 border-yellow-400/30">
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

      {/* Pricing Tiers */}
      <section className="py-6 md:py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-6 md:mb-8">
            <h2 className="text-2xl md:text-3xl font-bold mb-3 md:mb-4 text-cyan-400 break-words">
              Service Packages
            </h2>
            <p className="text-base md:text-lg text-readable max-w-2xl mx-auto break-words">
              Choose the package that best fits your needs. All quotes are customized based on your specific requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingTiers.map((tier) => (
              <Card key={tier.name} className={`backdrop-blur-sm bg-gray-900/50 border-gray-700/50 hover:border-${tier.color}-400/50 transition-all duration-300 relative ${tier.popular ? 'ring-2 ring-cyan-400/30' : ''}`}>
                <CardHeader className="text-center pb-6">
                  {tier.popular && (
                    <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-cyan-500 to-purple-500 text-white">
                      Most Popular
                    </Badge>
                  )}
                  <CardTitle className="text-2xl text-cyan-400 mb-2">{tier.name}</CardTitle>
                  <div className="text-3xl font-bold text-white mb-2">{tier.price}</div>
                  <p className="text-sm text-gray-400">{tier.description}</p>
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
                  <Button 
                    className={`glass-button w-full ${tier.popular ? 'bg-cyan-400/10 border border-cyan-400/20 text-cyan-400 hover:bg-cyan-400/20' : 'bg-gray-800/50 border border-gray-600/50 text-gray-300 hover:bg-gray-700/50'}`}
                    asChild
                  >
                    <Link href={`/custom-quote?package=${tier.name === 'Essential Presence' ? 'essential' : tier.name === 'Business Engine' ? 'business' : 'enterprise'}`}>
                      Get Custom Quote
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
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

      {/* CTA Section */}
      <section className="py-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl md:text-4xl font-bold mb-4 text-cyan-400">
            Ready to Start Your Project?
          </h3>
          <p className="text-lg text-readable mb-8">
            Let's discuss your vision and create a custom quote for your website project.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border-2 border-cyan-400/50 text-white hover:border-cyan-400/80 px-8 py-4"
              asChild
            >
              <Link href="/contact">
                Request Free Quote
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="border-purple-400/20 text-purple-400 hover:bg-purple-400/10 px-8 py-4"
              asChild
            >
              <Link href="/testimonials">
                Read Client Reviews
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}