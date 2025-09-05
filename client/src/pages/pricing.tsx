import { Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Neural3DOptimized from "@/components/ui/neural-3d-optimized";
import { CheckCircle, ArrowRight, DollarSign, Calendar, Shield, Clock, RotateCcw, Edit, Lightbulb } from "lucide-react";

export default function Pricing() {
  // Get URL parameters to detect selected package
  const urlParams = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : new URLSearchParams();
  const selectedPackage = urlParams.get('package') || 'essential';
  
  // Package configurations
  const packageConfig = {
    'landing': { name: 'Landing Page Package', basePrice: 1000, revisions: 1 },
    'essential': { name: 'Foundation', basePrice: 3500, revisions: 1 },
    'business': { name: 'Growth Engine', basePrice: 6000, revisions: 2 },
    'enterprise': { name: 'Market Leader', basePrice: 12000, revisions: 3 }
  };
  
  const currentPackage = packageConfig[selectedPackage as keyof typeof packageConfig] || packageConfig.essential;
  const fullPayPrice = currentPackage.basePrice;
  const planPrice = Math.round(currentPackage.basePrice * 1.15); // 15% markup for payment plans
  const monthlyPayment = Math.round(planPrice / 3);
  const biweeklyPayment = Math.round(planPrice / 4);

  const paymentOptions = [
    {
      id: "full-payment",
      title: "Pay in Full",
      subtitle: "Best Value",
      price: `$${fullPayPrice.toLocaleString()}+`, 
      totalPrice: fullPayPrice,
      description: "Pay upfront and save. This includes the full design, development, and launch of your website.",
      badge: "BEST VALUE",
      badgeColor: "bg-green-400/20 text-green-400 border-green-400/30",
      perks: [
        "Priority scheduling",
        "No additional fees",
        "Immediate project start",
        "Full ownership on completion",
        "Best value pricing"
      ],
      paymentStructure: "Single upfront payment",
      popular: true,
      icon: DollarSign,
      color: "green"
    },
    {
      id: "payment-plan",
      title: "Payment Plan", 
      subtitle: "More Flexible",
      price: `$${planPrice.toLocaleString()}+`,
      totalPrice: planPrice,
      description: "Spread the cost over time. Great for managing cash flow.",
      badge: "FLEXIBLE",
      badgeColor: "bg-cyan-400/20 text-cyan-400 border-cyan-400/30",
      perks: [
        `3 monthly payments of $${monthlyPayment.toLocaleString()}`,
        `OR 4 bi-weekly payments of $${biweeklyPayment.toLocaleString()}`,
        "Project starts after first payment",
        "Site launches after 80% paid",
        "Flexible scheduling"
      ],
      paymentStructure: "Spread over 3-4 payments",
      popular: false,
      icon: Calendar,
      color: "cyan"
    }
  ];

  return (
    <div className="min-h-screen bg-background relative overflow-x-hidden">
      <Neural3DOptimized intensity="subtle" />
      
      {/* Header */}
      <section className="relative pt-20 md:pt-24 pb-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 page-title">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-purple-300 to-yellow-300 animate-gradient">
              PAYMENT OPTIONS
            </span>
          </h1>
          <div className="mb-6">
            <h2 className="text-lg md:text-xl text-cyan-400 mb-2 break-words">{currentPackage.name}</h2>
            <p className="text-base md:text-lg text-readable max-w-3xl mx-auto mb-8 break-words hyphens-auto">
              Choose the payment option that works best for your business. Both options include the same complete service.
            </p>
          </div>
          
          {/* Value Proposition */}
          <div className="flex flex-wrap justify-center gap-6 mb-12">
            <div className="flex items-center gap-2 text-gray-300">
              <Shield className="w-5 h-5 text-green-400" />
              <span className="text-sm">Signed service agreement</span>
            </div>
            <div className="flex items-center gap-2 text-gray-300">
              <Clock className="w-5 h-5 text-cyan-400" />
              <span className="text-sm">2-4 week delivery</span>
            </div>
            <div className="flex items-center gap-2 text-gray-300">
              <CheckCircle className="w-5 h-5 text-purple-400" />
              <span className="text-sm">Full ownership transfer</span>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="relative py-12 px-4">
        <div className="max-w-6xl mx-auto px-2">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-16">
            {paymentOptions.map((option) => (
              <Card 
                key={option.id} 
                className={`backdrop-blur-sm bg-gray-900/50 border-gray-700/50 hover:border-${option.color}-400/50 transition-all duration-300 relative overflow-hidden ${
                  option.popular ? 'ring-2 ring-green-400/30 scale-105' : ''
                }`}
              >
                {option.popular && (
                  <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-green-500 to-emerald-500 text-white">
                    Best Value
                  </Badge>
                )}
                
                <CardHeader className="text-center pb-6">
                  <div className="flex justify-center mb-4">
                    <div className={`w-16 h-16 bg-${option.color}-400/20 rounded-full flex items-center justify-center`}>
                      <option.icon className={`w-8 h-8 text-${option.color}-400`} />
                    </div>
                  </div>
                  
                  <CardTitle className={`text-xl md:text-2xl text-${option.color}-400 mb-2 break-words`}>
                    {option.title}
                  </CardTitle>
                  <div className="text-sm text-gray-400 mb-3">{option.subtitle}</div>
                  
                  <div className="text-3xl md:text-4xl font-bold text-white mb-2 break-words">{option.price}</div>
                  <div className="text-xs md:text-sm text-gray-400 mb-4 break-words">{option.paymentStructure}</div>
                  
                  <Badge variant="outline" className={`${option.badgeColor} text-xs`}>
                    {option.badge}
                  </Badge>
                </CardHeader>
                
                <CardContent>
                  <p className="text-gray-300 text-center mb-6 leading-relaxed text-sm md:text-base break-words">
                    {option.description}
                  </p>
                  
                  <div className="space-y-3 mb-8">
                    {option.perks.map((perk, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <CheckCircle className={`w-4 h-4 text-${option.color}-400 mt-0.5 flex-shrink-0`} />
                        <span className="text-xs md:text-sm text-gray-300 break-words">{perk}</span>
                      </div>
                    ))}
                  </div>
                  
                  <Button 
                    className={`glass-button w-full ${
                      option.popular 
                        ? 'bg-gradient-to-r from-green-500/20 to-emerald-500/20 border-2 border-green-400/50 text-green-400 hover:border-green-400/80 shadow-lg shadow-green-400/20 hover:shadow-green-400/40' 
                        : 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border-2 border-cyan-400/50 text-cyan-400 hover:border-cyan-400/80 shadow-lg shadow-cyan-400/20 hover:shadow-cyan-400/40'
                    } transition-all duration-300`}
                    asChild
                  >
                    <Link href={`/contact?pricing=${option.id}&amount=${option.totalPrice}`}>
                      Choose This Plan
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
          
          {/* Payment Plan Details */}
          <Card className="backdrop-blur-sm bg-gray-900/50 border-purple-400/30 p-4 md:p-6 mb-8">
            <CardHeader className="pb-4">
              <CardTitle className="text-xl text-purple-400 text-center">Payment Plan Details</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                <div className="space-y-3">
                  <h4 className="font-semibold text-cyan-400">Timeline & Process:</h4>
                  <ul className="space-y-2 text-xs md:text-sm text-gray-300">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-3 h-3 text-green-400 mt-1 flex-shrink-0" />
                      <span className="break-words">Project starts immediately after first payment</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-3 h-3 text-green-400 mt-1 flex-shrink-0" />
                      <span className="break-words">Website launches after 80% payment received</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-3 h-3 text-green-400 mt-1 flex-shrink-0" />
                      <span className="break-words">Full ownership transfers after final payment</span>
                    </li>
                  </ul>
                </div>
                <div className="space-y-3">
                  <h4 className="font-semibold text-cyan-400">Payment Options:</h4>
                  <ul className="space-y-2 text-xs md:text-sm text-gray-300">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-3 h-3 text-cyan-400 mt-1 flex-shrink-0" />
                      3 monthly payments of ${monthlyPayment.toLocaleString()}
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-3 h-3 text-cyan-400 mt-1 flex-shrink-0" />
                      4 bi-weekly payments of ${biweeklyPayment.toLocaleString()}
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-3 h-3 text-yellow-400 mt-1 flex-shrink-0" />
                      Late payments incur $25 fee
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
          
          {/* Revision Policy */}
          <Card className="backdrop-blur-sm bg-gray-900/50 border-cyan-400/30 p-6 mb-8">
            <CardHeader className="pb-4">
              <CardTitle className="text-xl text-cyan-400 text-center flex items-center justify-center gap-2">
                <RotateCcw className="w-5 h-5" />
                Revision Policy
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-300 text-center mb-6 leading-relaxed">
                We want your website to feel exactly right — here's how our revision process works:
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-6">
                {/* What's Included */}
                <div className="backdrop-blur-sm bg-cyan-400/5 border border-cyan-400/20 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Lightbulb className="w-4 h-4 text-cyan-400" />
                    <h4 className="font-semibold text-cyan-400">What's Included:</h4>
                  </div>
                  <ul className="space-y-2 text-sm text-gray-300">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-3 h-3 text-green-400 mt-1 flex-shrink-0" />
                      <span><strong>Your Package</strong> → {currentPackage.revisions} round{currentPackage.revisions > 1 ? 's' : ''} of revisions included</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-3 h-3 text-green-400 mt-1 flex-shrink-0" />
                      <span>Changes grouped efficiently per round</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-3 h-3 text-green-400 mt-1 flex-shrink-0" />
                      <span>Clear feedback process for best results</span>
                    </li>
                  </ul>
                  <div className="mt-3 p-2 bg-gray-800/50 rounded text-xs text-gray-400 italic">
                    One "round" means we collect your feedback and apply all requested changes at once.
                  </div>
                </div>

                {/* Boundaries */}
                <div className="backdrop-blur-sm bg-purple-400/5 border border-purple-400/20 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Shield className="w-4 h-4 text-purple-400" />
                    <h4 className="font-semibold text-purple-400">Boundaries:</h4>
                  </div>
                  <ul className="space-y-2 text-sm text-gray-300">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-3 h-3 text-green-400 mt-1 flex-shrink-0" />
                      <span>Design tweaks & layout refinements</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-3 h-3 text-green-400 mt-1 flex-shrink-0" />
                      <span>Copy edits & content updates</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-3 h-3 text-yellow-400 mt-1 flex-shrink-0" />
                      <span>Major changes = <strong>new work</strong> (billed separately)</span>
                    </li>
                  </ul>
                </div>

                {/* Additional Revisions */}
                <div className="backdrop-blur-sm bg-yellow-400/5 border border-yellow-400/20 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Edit className="w-4 h-4 text-yellow-400" />
                    <h4 className="font-semibold text-yellow-400">Need More Revisions?</h4>
                  </div>
                  <ul className="space-y-2 text-sm text-gray-300">
                    <li className="flex items-start gap-2">
                      <DollarSign className="w-3 h-3 text-yellow-400 mt-1 flex-shrink-0" />
                      <span><strong>$100 per round</strong> for grouped changes</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Clock className="w-3 h-3 text-yellow-400 mt-1 flex-shrink-0" />
                      <span><strong>$75/hour</strong> for complex updates</span>
                    </li>
                  </ul>
                  <div className="mt-3 p-2 bg-gray-800/50 rounded text-xs text-gray-400 italic">
                    We encourage grouping feedback into rounds for efficiency.
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          {/* Legal & Assurance */}
          <div className="backdrop-blur-sm bg-gray-800/30 rounded-lg p-6 border border-gray-700/50">
            <div className="flex items-start gap-3 mb-4">
              <Shield className="w-5 h-5 text-cyan-400 mt-0.5 flex-shrink-0" />
              <h4 className="font-semibold text-cyan-400">Legal & Assurance</h4>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed">
              All projects require a signed service agreement and deposit. Ownership of the website transfers after final payment. 
              Payment plans include a small markup to cover timeline and processing. All work is backed by our professional 
              guarantee and delivered according to agreed specifications and timeline.
            </p>
          </div>
          
          {/* AI Assistant Notice */}
          <div className="backdrop-blur-sm bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-400/30 rounded-lg p-4 mb-8">
            <div className="flex items-center justify-center gap-3 text-center">
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
              <div>
                <p className="text-white text-sm font-semibold">💬 Need help choosing? Our AI assistant is available 24/7</p>
                <p className="text-gray-400 text-xs mt-1">Ask about pricing, compare packages, or get instant answers about our services</p>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center mt-12">
            <h3 className="text-2xl font-bold text-white mb-4">Ready to Get Started?</h3>
            <p className="text-gray-300 mb-6 break-words">Questions about pricing or want to discuss your {currentPackage.name} project?</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                className="bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border-2 border-cyan-400/50 text-white hover:border-cyan-400/80 shadow-lg shadow-cyan-400/20 hover:shadow-cyan-400/40 transition-all duration-300"
                asChild
              >
                <Link href={`/contact?package=${selectedPackage}`}>
                  Get Started Today
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
              <Button 
                variant="outline"
                className="border-purple-400/30 text-purple-400 hover:bg-purple-400/10 shadow-lg shadow-purple-400/20 hover:shadow-purple-400/40 transition-all duration-300"
                asChild
              >
                <Link href={`/client-intake?package=${selectedPackage}`}>
                  Start Project Consultation
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}