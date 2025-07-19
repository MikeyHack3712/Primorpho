import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, MessageCircle, FileText, Palette, RotateCcw, Rocket, Headphones } from "lucide-react";
import Neural3DOptimized from "@/components/ui/neural-3d-optimized";

export default function Process() {
  const processSteps = [
    {
      id: 1,
      title: "Discovery Call",
      icon: MessageCircle,
      description: "We start with a comprehensive discussion about your business goals, target audience, and project requirements.",
      duration: "30-60 minutes",
      deliverables: ["Project brief", "Timeline outline", "Budget estimate"]
    },
    {
      id: 2,
      title: "Proposal & Planning",
      icon: FileText,
      description: "Based on our discussion, we create a detailed proposal with project scope, timeline, and investment.",
      duration: "2-3 business days",
      deliverables: ["Detailed proposal", "Project timeline", "Contract terms"]
    },
    {
      id: 3,
      title: "Design Phase",
      icon: Palette,
      description: "Our design team creates wireframes, mockups, and the visual identity for your website.",
      duration: "1-2 weeks",
      deliverables: ["Wireframes", "Design mockups", "Style guide", "Asset library"]
    },
    {
      id: 4,
      title: "Development",
      icon: ArrowRight,
      description: "We bring your design to life with clean, optimized code and seamless functionality.",
      duration: "2-4 weeks",
      deliverables: ["Responsive website", "Content management", "Performance optimization"]
    },
    {
      id: 5,
      title: "Revisions & Testing",
      icon: RotateCcw,
      description: "We refine the website based on your feedback and conduct thorough testing across all devices.",
      duration: "3-5 business days",
      deliverables: ["Refined design", "Bug fixes", "Cross-browser testing", "Mobile optimization"]
    },
    {
      id: 6,
      title: "Launch & Handover",
      icon: Rocket,
      description: "Your website goes live with full training and documentation for easy management.",
      duration: "1-2 business days",
      deliverables: ["Live website", "Admin training", "Documentation", "SEO setup"]
    },
    {
      id: 7,
      title: "Ongoing Support",
      icon: Headphones,
      description: "We provide continued maintenance, updates, and support to keep your website running smoothly.",
      duration: "Ongoing",
      deliverables: ["Monthly updates", "Security monitoring", "Performance optimization", "24/7 support"]
    }
  ];

  return (
    <div className="min-h-screen bg-background relative md:pr-20">
      <Neural3DOptimized intensity="subtle" />
      
      {/* Header */}
      <section className="relative pt-20 md:pt-24 pb-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 page-title">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-purple-300 to-yellow-300 animate-gradient">
              OUR PROCESS
            </span>
          </h1>
          <p className="text-lg md:text-xl text-readable max-w-3xl mx-auto">
            A streamlined, transparent workflow designed to deliver exceptional results on time and within budget.
          </p>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid gap-8">
            {processSteps.map((step, index) => (
              <div key={step.id} className="relative">
                {/* Connecting Line */}
                {index < processSteps.length - 1 && (
                  <div className="absolute left-8 top-20 w-0.5 h-16 bg-gradient-to-b from-cyan-400/50 to-purple-400/50"></div>
                )}
                
                <Card className="backdrop-blur-sm bg-gray-900/50 border-gray-700/50 hover:border-cyan-400/50 transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-start gap-6">
                      <div className="flex-shrink-0">
                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-400/20 to-purple-400/20 border border-cyan-400/30 flex items-center justify-center">
                          <step.icon className="w-8 h-8 text-cyan-400" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-4 mb-2">
                          <span className="text-sm font-semibold text-yellow-400 bg-yellow-400/10 px-3 py-1 rounded-full">
                            Step {step.id}
                          </span>
                          <span className="text-sm text-gray-400">{step.duration}</span>
                        </div>
                        <CardTitle className="text-xl md:text-2xl text-cyan-400 mb-3">
                          {step.title}
                        </CardTitle>
                        <p className="text-readable leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="ml-22">
                      <h4 className="text-sm font-semibold text-purple-400 mb-3">Key Deliverables:</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {step.deliverables.map((deliverable, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-sm text-gray-300">
                            <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></div>
                            {deliverable}
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <Card className="backdrop-blur-sm bg-gray-900/50 border-cyan-400/30 p-8">
            <h3 className="text-2xl md:text-3xl font-bold text-cyan-400 mb-4">
              Ready to Start Your Project?
            </h3>
            <p className="text-readable mb-6 text-lg">
              Let's discuss your vision and create a website that drives real results for your business.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-cyan-400/10 border border-cyan-400/20 text-cyan-400 hover:bg-cyan-400/20 hover:border-cyan-400/40 px-8 py-4"
                asChild
              >
                <Link href="/contact">
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Schedule Discovery Call
                </Link>
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="border-purple-400/20 text-purple-400 hover:bg-purple-400/10 px-8 py-4"
                asChild
              >
                <Link href="/portfolio">
                  View Our Work
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}