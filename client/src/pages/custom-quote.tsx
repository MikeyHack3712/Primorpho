import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Neural3DOptimized from "@/components/ui/neural-3d-optimized";
import { ArrowRight, ArrowLeft, Calculator, CheckCircle, Plus, Minus } from "lucide-react";

export default function CustomQuote() {
  const [location] = useLocation();
  const urlParams = new URLSearchParams(location.split('?')[1] || '');
  const selectedPackage = urlParams.get('package') || 'business';

  const [basePackage, setBasePackage] = useState(selectedPackage);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [totalPrice, setTotalPrice] = useState(0);

  const packages = {
    essential: {
      name: "Foundation",
      price: 3500,
      description: "Professional web presence that establishes credibility and drives initial growth",
      features: [
        "Strategic brand positioning online",
        "Lead-generating contact systems",
        "Mobile-first responsive design",
        "Search engine optimization foundation",
        "Professional content presentation",
        "Performance-optimized delivery",
        "30-day launch support"
      ]
    },
    business: {
      name: "Growth Engine",
      price: 6000,
      description: "Advanced systems designed to scale your business and maximize conversions",
      features: [
        "Conversion-optimized user experience",
        "Advanced analytics and tracking",
        "Content management for ongoing updates",
        "Lead nurturing and automation features",
        "Enhanced SEO and marketing integration",
        "Performance monitoring dashboard",
        "90-day growth optimization support"
      ]
    },
    enterprise: {
      name: "Market Leader",
      price: 12000,
      description: "Enterprise-grade solutions that dominate your market and drive measurable business value",
      features: [
        "Custom application development",
        "Advanced e-commerce and payment systems",
        "Multi-system integrations and automation",
        "Database architecture and management",
        "Scalable infrastructure planning",
        "Priority development and support",
        "1-year strategic partnership",
        "Unlimited feature customization"
      ]
    }
  };

  const addons = [
    // Design Enhancements
    {
      id: "premium-animations",
      category: "Design",
      name: "Premium Animations",
      description: "Eye-catching moving effects that make your website come alive and grab attention",
      price: 750,
      badge: "Popular"
    },
    {
      id: "custom-illustrations",
      category: "Design", 
      name: "Custom Illustrations",
      description: "Original artwork made just for your business - no stock images, completely unique to you",
      price: 1200
    },
    {
      id: "logo-design",
      category: "Design",
      name: "Logo Design Package",
      description: "A professional logo for your business with 3 different designs to choose from",
      price: 800
    },
    {
      id: "brand-guidelines",
      category: "Design",
      name: "Brand Guidelines",
      description: "A complete guide showing exactly how to use your colors, fonts, and logo everywhere",
      price: 950
    },

    // Content Services
    {
      id: "professional-copywriting",
      category: "Content",
      name: "Professional Copywriting",
      description: "We write all the text for your website - clear, persuasive words that sell your business", 
      price: 400,
      badge: "Recommended"
    },
    {
      id: "photography-package",
      category: "Content",
      name: "Professional Photography", 
      description: "High-quality photos of your business, products, or team taken by a professional photographer",
      price: 800
    },
    {
      id: "video-production",
      category: "Content",
      name: "Video Production",
      description: "Professional videos showcasing your business - great for explaining what you do",
      price: 2500
    },

    // E-commerce Features
    {
      id: "basic-ecommerce",
      category: "E-commerce", 
      name: "Basic Online Store",
      description: "Sell products online - customers can browse, buy, and pay directly on your website",
      price: 1500,
      badge: "Popular"
    },
    {
      id: "advanced-ecommerce",
      category: "E-commerce",
      name: "Advanced E-commerce Platform",
      description: "Full-featured online store with inventory management, customer accounts, and advanced analytics",
      price: 2800,
      badge: "Recommended"
    },
    {
      id: "dropshipping-platform",
      category: "E-commerce",
      name: "Dropshipping Platform",
      description: "Automated dropshipping system with supplier integrations and order fulfillment",
      price: 3200,
      badge: "Hot"
    },
    {
      id: "multi-vendor-marketplace",
      category: "E-commerce",
      name: "Multi-Vendor Marketplace",
      description: "Allow multiple sellers to list products on your platform - like creating your own Amazon",
      price: 4500
    },
    {
      id: "subscription-ecommerce",
      category: "E-commerce",
      name: "Subscription E-commerce",
      description: "Recurring billing system for subscription boxes, memberships, or service plans",
      price: 2100
    },
    {
      id: "inventory-management",
      category: "E-commerce",
      name: "Advanced Inventory Management",
      description: "Real-time inventory tracking, low stock alerts, and automated reordering",
      price: 1200
    },

    // Technical Features
    {
      id: "booking-system",
      category: "Technical",
      name: "Booking System",
      description: "Let customers book appointments online 24/7 without calling - great for salons, doctors, consultants",
      price: 1300
    },
    {
      id: "membership-portal",
      category: "Technical",
      name: "Membership Portal",
      description: "Give special customers their own login area with exclusive content or services",
      price: 1800
    },
    {
      id: "ai-chatbot",
      category: "Technical",
      name: "AI Chatbot Integration",
      description: "A smart assistant that answers customer questions instantly, even when you're sleeping",
      price: 750,
      badge: "Hot"
    },
    {
      id: "multi-language",
      category: "Technical",
      name: "Multi-language Support",
      description: "Your website automatically speaks different languages to reach more customers worldwide",
      price: 1100
    },
    {
      id: "crm-integration",
      category: "Technical",
      name: "CRM Integration",
      description: "Connect with Salesforce, HubSpot, or other customer management systems",
      price: 1400
    },
    {
      id: "api-integrations",
      category: "Technical",
      name: "Custom API Integrations",
      description: "Connect your website to any third-party service or software your business uses",
      price: 1600
    },

    // Marketing & SEO
    {
      id: "advanced-seo",
      category: "Marketing",
      name: "Advanced SEO Package",
      description: "Help your website show up first on Google when people search for your type of business",
      price: 700,
      badge: "Recommended"
    },
    {
      id: "social-media-integration",
      category: "Marketing",
      name: "Social Media Integration",
      description: "Connect your website to Facebook, Instagram, etc. - posts appear automatically on your site",
      price: 400
    },
    {
      id: "email-marketing",
      category: "Marketing",
      name: "Email Marketing Setup",
      description: "Send newsletters and special offers to customers automatically - like having a marketing assistant",
      price: 650
    },
    {
      id: "analytics-dashboard",
      category: "Marketing",
      name: "Analytics Dashboard",
      description: "See exactly how many people visit your website and what they do - like a report card for your site",
      price: 800
    }
  ];

  const categories = ["Design", "Content", "E-commerce", "Technical", "Marketing"];

  const getBadgeColor = (badge: string) => {
    switch (badge) {
      case "Popular": return "bg-cyan-400/20 text-cyan-400 border-cyan-400/30";
      case "Recommended": return "bg-green-400/20 text-green-400 border-green-400/30";
      case "Hot": return "bg-red-400/20 text-red-400 border-red-400/30";
      default: return "bg-purple-400/20 text-purple-400 border-purple-400/30";
    }
  };

  const toggleAddon = (addonId: string) => {
    setSelectedAddons(prev => 
      prev.includes(addonId) 
        ? prev.filter(id => id !== addonId)
        : [...prev, addonId]
    );
  };

  useEffect(() => {
    const basePrice = packages[basePackage as keyof typeof packages].price;
    const addonsPrice = selectedAddons.reduce((total, addonId) => {
      const addon = addons.find(a => a.id === addonId);
      return total + (addon?.price || 0);
    }, 0);
    setTotalPrice(basePrice + addonsPrice);
  }, [basePackage, selectedAddons]);

  const selectedAddonsList = selectedAddons.map(id => addons.find(a => a.id === id)).filter(Boolean);

  return (
    <div className="min-h-screen bg-background relative md:pr-20">
      <Neural3DOptimized intensity="subtle" />
      
      {/* Header */}
      <section className="relative pt-20 md:pt-24 pb-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-6">
            <Button variant="outline" size="sm" asChild className="border-gray-600/50 text-gray-300">
              <Link href="/services">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Services
              </Link>
            </Button>
          </div>
          
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 md:mb-6 page-title">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-purple-300 to-yellow-300 animate-gradient">
              CUSTOM QUOTE BUILDER
            </span>
          </h1>
          <p className="text-base md:text-lg lg:text-xl text-readable max-w-3xl">
            Build your perfect website package by selecting your base plan and adding custom features.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 pb-16">
        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
          
          {/* Main Configuration */}
          <div className="lg:col-span-2 space-y-6 lg:space-y-8">
            
            {/* Base Package Selection */}
            <Card className="backdrop-blur-sm bg-gray-900/50 border-cyan-400/30 p-4 md:p-6">
              <CardHeader className="pb-3 md:pb-4">
                <CardTitle className="text-lg md:text-xl lg:text-2xl text-cyan-400 flex items-center gap-2 md:gap-3">
                  <div className="w-6 h-6 md:w-8 md:h-8 bg-cyan-400/20 rounded-full flex items-center justify-center">
                    <span className="text-cyan-400 font-bold text-xs md:text-sm">1</span>
                  </div>
                  <span className="break-words">Choose Your Base Package</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Select value={basePackage} onValueChange={setBasePackage}>
                  <SelectTrigger className="w-full mb-4 bg-gray-900/50 border-gray-600/50 text-white focus:border-cyan-300/50">
                    <SelectValue placeholder="Select a package" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-900/90 border-gray-600/50 backdrop-blur-sm">
                    <SelectItem value="essential" className="text-white hover:bg-gray-700/50 focus:bg-gray-700/50 py-3 cursor-pointer">
                      Foundation - Starting at $3,500
                    </SelectItem>
                    <SelectItem value="business" className="text-white hover:bg-gray-700/50 focus:bg-gray-700/50 py-3 cursor-pointer">
                      Growth Engine - Starting at $6,000
                    </SelectItem>
                    <SelectItem value="enterprise" className="text-white hover:bg-gray-700/50 focus:bg-gray-700/50 py-3 cursor-pointer">
                      Market Leader - Starting at $12,000
                    </SelectItem>
                  </SelectContent>
                </Select>
                
                <div className="backdrop-blur-sm bg-gray-800/30 rounded-lg p-4">
                  <h4 className="font-semibold text-white mb-2">
                    {packages[basePackage as keyof typeof packages].name}
                  </h4>
                  <p className="text-gray-400 text-sm mb-3">
                    {packages[basePackage as keyof typeof packages].description}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 md:gap-2">
                    {packages[basePackage as keyof typeof packages].features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <CheckCircle className="w-3 h-3 text-green-400 flex-shrink-0" />
                        <span className="text-xs sm:text-sm text-gray-300 break-words">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Add-ons Selection */}
            <Card className="backdrop-blur-sm bg-gray-900/50 border-purple-400/30 p-4 md:p-6">
              <CardHeader className="pb-3 md:pb-4">
                <CardTitle className="text-lg md:text-xl lg:text-2xl text-purple-400 flex items-center gap-2 md:gap-3">
                  <div className="w-6 h-6 md:w-8 md:h-8 bg-purple-400/20 rounded-full flex items-center justify-center">
                    <span className="text-purple-400 font-bold text-xs md:text-sm">2</span>
                  </div>
                  <span className="break-words">Add Custom Features</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {categories.map(category => (
                  <div key={category} className="mb-4 md:mb-6">
                    <h4 className="font-semibold text-gray-200 mb-2 md:mb-3 text-base md:text-lg break-words">{category} Enhancements</h4>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 md:gap-4">
                      {addons.filter(addon => addon.category === category).map(addon => (
                        <div 
                          key={addon.id}
                          className={`backdrop-blur-sm border rounded-lg p-3 md:p-4 cursor-pointer transition-all duration-300 ${
                            selectedAddons.includes(addon.id) 
                              ? 'bg-gray-700/50 border-cyan-400/50' 
                              : 'bg-gray-800/30 border-gray-600/30 hover:border-gray-500/50'
                          }`}
                          onClick={() => toggleAddon(addon.id)}
                        >
                          <div className="flex items-start justify-between mb-2 gap-2">
                            <div className="flex items-center gap-2 min-w-0 flex-1">
                              <Checkbox 
                                checked={selectedAddons.includes(addon.id)}
                                className="border-gray-500 flex-shrink-0"
                              />
                              <h5 className="font-medium text-white text-xs md:text-sm break-words">{addon.name}</h5>
                            </div>
                            {addon.badge && (
                              <Badge variant="outline" className={`text-xs flex-shrink-0 ${getBadgeColor(addon.badge)}`}>
                                {addon.badge}
                              </Badge>
                            )}
                          </div>
                          <p className="text-gray-400 text-xs mb-2 leading-relaxed break-words">{addon.description}</p>
                          <div className="text-cyan-400 font-semibold text-xs md:text-sm">+${addon.price.toLocaleString()}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Price Calculator Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-20 md:top-24">
              <Card className="backdrop-blur-sm bg-gray-900/50 border-yellow-400/30 p-4 md:p-6">
                <CardHeader className="pb-3 md:pb-4">
                  <CardTitle className="text-lg md:text-xl lg:text-2xl text-yellow-400 flex items-center gap-2 md:gap-3">
                    <Calculator className="w-5 h-5 md:w-6 md:h-6" />
                    <span className="break-words">Quote Summary</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 md:space-y-4">
                  
                  {/* Base Package */}
                  <div className="flex justify-between items-center pb-2 md:pb-3 border-b border-gray-700/50 gap-2">
                    <div className="min-w-0 flex-1">
                      <div className="font-medium text-white text-sm md:text-base break-words">
                        {packages[basePackage as keyof typeof packages].name}
                      </div>
                      <div className="text-xs text-gray-400">Base package</div>
                    </div>
                    <div className="text-white font-semibold text-sm md:text-base flex-shrink-0">
                      ${packages[basePackage as keyof typeof packages].price.toLocaleString()}
                    </div>
                  </div>

                  {/* Selected Add-ons */}
                  {selectedAddonsList.length > 0 && (
                    <div className="space-y-1 md:space-y-2">
                      <div className="text-xs md:text-sm font-medium text-gray-300 mb-1 md:mb-2">Selected Add-ons:</div>
                      {selectedAddonsList.map(addon => (
                        <div key={addon!.id} className="flex justify-between items-center text-xs md:text-sm gap-2">
                          <div className="text-gray-300 break-words min-w-0 flex-1">{addon!.name}</div>
                          <div className="text-cyan-400 flex-shrink-0">+${addon!.price.toLocaleString()}</div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Total */}
                  <div className="pt-3 md:pt-4 border-t border-gray-700/50">
                    <div className="flex justify-between items-center mb-3 md:mb-4 gap-2">
                      <div className="text-base md:text-lg font-bold text-white break-words">Total Investment:</div>
                      <div className="text-lg md:text-2xl font-bold text-yellow-400 flex-shrink-0">
                        ${totalPrice.toLocaleString()}
                      </div>
                    </div>
                    
                    {/* Maintenance Notice */}
                    <div className="backdrop-blur-sm bg-gray-800/30 rounded-lg p-3 mb-4">
                      <div className="text-xs text-gray-400 mb-1">Optional Maintenance:</div>
                      <div className="text-sm text-gray-300">$200/month</div>
                      <div className="text-xs text-gray-500">Ongoing support & updates</div>
                    </div>

                    {/* Action Buttons */}
                    <div className="space-y-3">
                      <Button 
                        className="w-full bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border-2 border-cyan-400/50 text-white hover:border-cyan-400/80"
                        asChild
                      >
                        <Link href={`/contact?package=${basePackage}&addons=${selectedAddons.join(',')}&total=${totalPrice}`}>
                          Request This Quote
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Link>
                      </Button>
                      
                      <Button 
                        variant="outline"
                        className="w-full border-purple-400/30 text-purple-400 hover:bg-purple-400/10"
                        asChild
                      >
                        <Link href="/book-consultation">
                          Schedule Consultation
                        </Link>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}