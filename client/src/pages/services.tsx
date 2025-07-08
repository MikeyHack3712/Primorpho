import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { ArrowRight, Check, Rocket, Zap, Shield } from "lucide-react";
import { useLocation } from "wouter";
import Neural3D from "@/components/ui/neural-3d";


interface Package {
  id: string;
  name: string;
  basePrice: number;
  monthlyPrice?: number;
  duration: string;
  color: string;
  icon: React.ReactNode;
  description: string;
  features: string[];
  popular?: boolean;
}

const packages: Package[] = [
  {
    id: "basic",
    name: "ESSENTIAL PRESENCE",
    basePrice: 4000,
    duration: "1-2 WEEKS",
    color: "yellow-400",
    icon: <Rocket className="w-8 h-8 text-yellow-400" />,
    description: "Essential foundation for small businesses entering the digital marketplace.",
    features: [
      "5-page custom website",
      "Mobile-responsive design",
      "Custom branding integration",
      "Contact forms & lead capture",
      "Basic SEO optimization",
      "Social media integration",
      "Google Analytics setup",
      "30-day post-launch support",
      "Content management training"
    ]
  },
  {
    id: "professional",
    name: "BUSINESS ENGINE", 
    basePrice: 8500,
    duration: "2-3 WEEKS",
    color: "purple-400",
    icon: <Zap className="w-8 h-8 text-purple-400" />,
    description: "Comprehensive platform designed to power business growth and drive conversions.",
    features: [
      "10-15 page custom website",
      "Advanced responsive design",
      "Custom CMS integration",
      "Blog/news management system",
      "Advanced SEO package",
      "Lead generation forms",
      "Third-party integrations",
      "Performance optimization",
      "E-commerce ready foundation",
      "90-day premium support"
    ],
    popular: true
  },
  {
    id: "premium",
    name: "CUSTOM ENTERPRISE",
    basePrice: 15000,
    monthlyPrice: 1500,
    duration: "3-4 WEEKS + ONGOING",
    color: "cyan-400", 
    icon: <Shield className="w-8 h-8 text-cyan-400" />,
    description: "Enterprise-level solution with custom features and ongoing optimization.",
    features: [
      "Unlimited custom pages",
      "Custom web application",
      "Advanced database design",
      "API development & integrations",
      "E-commerce functionality",
      "User authentication system",
      "Advanced analytics dashboard",
      "Performance monitoring",
      "Monthly optimization",
      "Priority 24/7 support",
      "Dedicated project manager",
      "Quarterly strategy reviews"
    ]
  }
];

export default function Services() {
  const [, setLocation] = useLocation();

  const handlePackageSelect = (packageId: string) => {
    setLocation(`/customize-package?package=${packageId}`);
  };

  return (
    <div className="min-h-screen bg-background neural-bg relative pr-20 md:pr-72">
      <Neural3D intensity="subtle" />
      {/* Header */}
      <section className="pt-20 md:pt-24 pb-6 md:pb-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 page-title">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-purple-300 to-yellow-300 animate-gradient">WEBSITE</span>{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-purple-300 to-yellow-300 animate-gradient">PACKAGES</span>
          </h1>
          <p className="text-lg md:text-xl text-readable mb-6 md:mb-8 max-w-3xl mx-auto px-4">
            Strategic website solutions designed for businesses that value efficiency and measurable results.
          </p>
        </div>
      </section>

      {/* Package Selection */}
      <section className="pb-6 md:pb-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-4 md:mb-8">
            <h2 className="text-2xl md:text-3xl font-bold font-cyber text-purple-400 mb-3 md:mb-4 text-subheading">
              PICK YOUR PACKAGE
            </h2>
            <p className="text-readable text-sm md:text-base">Click to add extras to any package</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 mb-4 md:mb-8">
            {packages.map((pkg) => (
              <Card 
                key={pkg.id}
                className={`glass-card cursor-pointer transition-all duration-300 hover:ring-2 hover:ring-${pkg.color} ${pkg.popular ? 'ring-2 ring-purple-400' : ''}`}
                onClick={() => handlePackageSelect(pkg.id)}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                    <Badge className="bg-gradient-to-r from-purple-500 to-cyan-400 text-black px-6 py-2 font-cyber tracking-wider">
                      MOST POPULAR
                    </Badge>
                  </div>
                )}
                
                <CardContent className="pt-8 pb-8 text-center">
                  <div className="mb-6">{pkg.icon}</div>
                  <h3 className={`text-2xl font-bold font-cyber text-${pkg.color} mb-4 tracking-wider`}>
                    {pkg.name}
                  </h3>
                  <div className="mb-6">
                    <div className={`text-4xl font-bold font-cyber text-${pkg.color} mb-2`}>
                      ${pkg.basePrice.toLocaleString()}
                    </div>
                    {pkg.monthlyPrice && (
                      <div className="text-lg text-gray-400 font-cyber mb-1">
                        + ${pkg.monthlyPrice}/month
                      </div>
                    )}
                    <div className="text-sm text-gray-500 font-cyber tracking-wider">
                      {pkg.duration}
                    </div>
                  </div>
                  <p className="text-readable mb-8">{pkg.description}</p>
                  
                  <div className="space-y-3 mb-8">
                    {pkg.features.map((feature, index) => (
                      <div key={index} className="flex items-center justify-center">
                        <Check className="w-4 h-4 text-green-400 mr-3 flex-shrink-0" />
                        <span className="text-readable text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <Button 
                    className={`w-full cyber-button bg-${pkg.color}/20 border-${pkg.color} text-${pkg.color} hover:bg-${pkg.color}/30 font-cyber py-3`}
                  >
                    <ArrowRight className="w-4 h-4 mr-2" />
                    CUSTOMIZE PACKAGE
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Optional Upgrades */}
      <section className="pb-8 md:pb-12 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold font-cyber text-cyan-400 mb-6 text-center text-subheading">
            OPTIONAL UPGRADES
          </h2>
          <Card className="glass-card">
            <CardContent className="p-6 md:p-8">
              <div className="flex items-start gap-4">
                <div className="text-cyan-400 text-2xl">🔹</div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-cyan-400 mb-2">AI Chatbot Integration</h3>
                  <p className="text-readable mb-4">
                    Add intelligence to your chatbot so it can answer questions, qualify leads, and help with bookings 24/7.
                  </p>
                  <div className="text-lg font-bold text-yellow-400">Starting at $750</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* My Process */}
      <section className="pb-8 md:pb-12 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold font-cyber text-purple-400 mb-8 text-center text-subheading">
            MY PROCESS
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <Card className="glass-card text-center">
              <CardContent className="p-6">
                <div className="w-16 h-16 mx-auto mb-4 bg-yellow-400/20 rounded-full flex items-center justify-center">
                  <span className="text-2xl">🎨</span>
                </div>
                <h3 className="text-xl font-bold text-yellow-400 mb-2">Design</h3>
                <p className="text-readable mb-2">1–2 weeks</p>
                <p className="text-sm text-gray-400">Creating your custom design and getting your approval</p>
              </CardContent>
            </Card>
            <Card className="glass-card text-center">
              <CardContent className="p-6">
                <div className="w-16 h-16 mx-auto mb-4 bg-purple-400/20 rounded-full flex items-center justify-center">
                  <span className="text-2xl">⚡</span>
                </div>
                <h3 className="text-xl font-bold text-purple-400 mb-2">Build</h3>
                <p className="text-readable mb-2">1–2 weeks</p>
                <p className="text-sm text-gray-400">Coding your website with all features and functionality</p>
              </CardContent>
            </Card>
            <Card className="glass-card text-center">
              <CardContent className="p-6">
                <div className="w-16 h-16 mx-auto mb-4 bg-cyan-400/20 rounded-full flex items-center justify-center">
                  <span className="text-2xl">🚀</span>
                </div>
                <h3 className="text-xl font-bold text-cyan-400 mb-2">Launch</h3>
                <p className="text-readable mb-2">Polishing, testing, and going live</p>
                <p className="text-sm text-gray-400">Final testing and making your site live for the world</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Maintenance & Support */}
      <section className="pb-8 md:pb-12 px-4">
        <div className="max-w-4xl mx-auto">
          <Card className="glass-card">
            <CardContent className="p-6 md:p-8">
              <div className="flex items-start gap-4">
                <div className="text-purple-400 text-2xl">💼</div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-purple-400 mb-2">Ongoing Maintenance & Support</h3>
                  <p className="text-readable mb-4">
                    $200/month — Includes monthly updates, bug fixes, security monitoring, backups, and priority support.
                  </p>
                  <p className="text-sm text-gray-400">(Optional add-on available for all packages)</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Testimonials */}
      <section className="pb-8 md:pb-12 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold font-cyber text-cyan-400 mb-8 text-center text-subheading">
            CLIENT FEEDBACK
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            <Card className="glass-card">
              <CardContent className="p-6">
                <div className="mb-4">
                  <div className="flex text-yellow-400 mb-2">★★★★★</div>
                  <p className="text-readable italic mb-4">
                    "Primorpho transformed my old site into a high-end experience. The process was smooth and the results exceeded my expectations."
                  </p>
                  <div className="text-sm text-gray-400">— Sarah M., Restaurant Owner</div>
                </div>
              </CardContent>
            </Card>
            <Card className="glass-card">
              <CardContent className="p-6">
                <div className="mb-4">
                  <div className="flex text-yellow-400 mb-2">★★★★★</div>
                  <p className="text-readable italic mb-4">
                    "Super clear process and reliable communication. Highly recommend! My website now actually brings in customers."
                  </p>
                  <div className="text-sm text-gray-400">— Mike T., Consulting Business</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="pb-16 px-4">
        <div className="max-w-4xl mx-auto">
          <Card className="glass-card">
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-bold font-cyber text-cyan-400 mb-4 text-subheading">
                READY TO GET STARTED?
              </h3>
              <p className="text-readable mb-6">
                Choose a package above or contact me for a custom solution tailored to your business needs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  className="cyber-button bg-purple-400/20 border-purple-400 text-purple-400 hover:bg-purple-400/30 font-cyber px-8 py-3"
                  asChild
                >
                  <Link href="/contact">
                    GET CUSTOM QUOTE
                  </Link>
                </Button>
                <Button 
                  className="cyber-button bg-cyan-400/20 border-cyan-400 text-cyan-400 hover:bg-cyan-400/30 font-cyber px-8 py-3"
                  asChild
                >
                  <Link href="/book-consultation">
                    BOOK CONSULTATION
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}