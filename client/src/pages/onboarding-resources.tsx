import { useState } from "react";
import { useLocation } from "wouter";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  FileText, 
  Video, 
  MessageCircle, 
  Download, 
  ExternalLink,
  CheckCircle2,
  Clock,
  Lightbulb,
  Users,
  Target,
  ArrowLeft,
  Play
} from "lucide-react";
import PersonalizedGreeting from "@/components/ui/personalized-greeting";

const onboardingGuides = [
  {
    id: 1,
    title: "Getting Started Guide",
    description: "Everything you need to know about working with our team",
    type: "PDF Guide",
    duration: "10 min read",
    category: "essentials",
    downloadUrl: "#",
  },
  {
    id: 2,
    title: "Project Communication Best Practices",
    description: "How to effectively communicate with your development team",
    type: "Video",
    duration: "8 minutes",
    category: "communication",
    downloadUrl: "#",
  },
  {
    id: 3,
    title: "Understanding Your Project Timeline",
    description: "What to expect during each phase of development",
    type: "Interactive Guide",
    duration: "5 min read",
    category: "planning",
    downloadUrl: "#",
  },
];

const faqs = [
  {
    id: 1,
    question: "How often will I receive project updates?",
    answer: "You'll receive weekly progress updates through your client portal, plus immediate notifications for major milestones and when your input is needed.",
    category: "communication"
  },
  {
    id: 2,
    question: "Can I request changes during development?",
    answer: "Yes! Each package includes revision rounds. Minor adjustments are welcome throughout the process, while major changes may affect timeline and budget.",
    category: "process"
  },
  {
    id: 3,
    question: "What happens after my website launches?",
    answer: "We provide ongoing support, training materials, and optional maintenance packages to keep your site running smoothly and up-to-date.",
    category: "post-launch"
  },
  {
    id: 4,
    question: "How do payments work?",
    answer: "Payments are milestone-based for transparency and security. Typically: 33% deposit, 33% at design approval, and 34% at launch.",
    category: "billing"
  },
  {
    id: 5,
    question: "What if I need additional features later?",
    answer: "We're always happy to discuss additional features or enhancements. We can provide quotes for new functionality after your initial project is complete.",
    category: "expansion"
  },
];

const pastWorkExamples = [
  {
    id: 1,
    title: "TechStart E-commerce Platform",
    description: "Complete online store with inventory management and payment processing",
    industry: "Technology",
    features: ["Custom Shopping Cart", "Payment Integration", "Admin Dashboard", "Mobile Responsive"],
    timeline: "6 weeks",
    package: "Growth Engine"
  },
  {
    id: 2,
    title: "HealthCare Professional Website",
    description: "Medical practice website with appointment booking and patient portal",
    industry: "Healthcare",
    features: ["Appointment Booking", "Patient Portal", "HIPAA Compliance", "Contact Forms"],
    timeline: "4 weeks",
    package: "Foundation"
  },
  {
    id: 3,
    title: "Enterprise SaaS Platform",
    description: "Multi-tenant application with advanced analytics and reporting",
    industry: "Software",
    features: ["User Management", "Analytics Dashboard", "API Integration", "Custom Reports"],
    timeline: "12 weeks",
    package: "Market Leader"
  },
];

export default function OnboardingResourcesPage() {
  const [, setLocation] = useLocation();
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredFAQs = activeCategory === "all" 
    ? faqs 
    : faqs.filter(faq => faq.category === activeCategory);

  const faqCategories = [
    { value: "all", label: "All Questions" },
    { value: "communication", label: "Communication" },
    { value: "process", label: "Process" },
    { value: "billing", label: "Billing" },
    { value: "post-launch", label: "Post-Launch" },
    { value: "expansion", label: "Expansion" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Neural Grid Background */}
      <div className="fixed inset-0 opacity-20">
        <div className="absolute inset-0" 
             style={{
               backgroundImage: `
                 linear-gradient(rgba(34, 197, 194, 0.1) 1px, transparent 1px),
                 linear-gradient(90deg, rgba(34, 197, 194, 0.1) 1px, transparent 1px)
               `,
               backgroundSize: '50px 50px'
             }} />
      </div>

      <div className="relative z-10">
        {/* Header */}
        <div className="border-b border-cyan-400/20 bg-black/40 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-white">Onboarding Resources</h1>
                <p className="text-gray-400 mt-1">Guides, FAQs, and examples to help you understand our process</p>
              </div>
              <Button
                variant="outline"
                onClick={() => setLocation('/onboarding')}
                className="border-cyan-400/30 text-cyan-400 hover:bg-cyan-400/10"
              >
                <ArrowLeft className="mr-2 w-4 h-4" />
                Back to Onboarding
              </Button>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Personalized Greeting */}
          <div className="mb-8">
            <PersonalizedGreeting />
          </div>

          <Tabs defaultValue="guides" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3 lg:w-auto lg:grid-cols-3 bg-black/40 border border-cyan-400/20">
              <TabsTrigger value="guides" className="data-[state=active]:bg-cyan-400/20">
                <FileText className="w-4 h-4 mr-2" />
                Guides & Resources
              </TabsTrigger>
              <TabsTrigger value="faqs" className="data-[state=active]:bg-cyan-400/20">
                <MessageCircle className="w-4 h-4 mr-2" />
                FAQs
              </TabsTrigger>
              <TabsTrigger value="examples" className="data-[state=active]:bg-cyan-400/20">
                <Target className="w-4 h-4 mr-2" />
                Past Work Examples
              </TabsTrigger>
            </TabsList>

            {/* Guides Tab */}
            <TabsContent value="guides" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {onboardingGuides.map((guide) => (
                  <Card key={guide.id} className="bg-black/40 border-cyan-400/20 backdrop-blur-sm">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <CardTitle className="text-white text-lg">{guide.title}</CardTitle>
                          <CardDescription className="text-gray-400 mt-2">
                            {guide.description}
                          </CardDescription>
                        </div>
                        <div className="ml-3">
                          {guide.type === "Video" ? (
                            <Video className="w-5 h-5 text-purple-400" />
                          ) : guide.type === "Interactive Guide" ? (
                            <Lightbulb className="w-5 h-5 text-yellow-400" />
                          ) : (
                            <FileText className="w-5 h-5 text-cyan-400" />
                          )}
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between">
                        <Badge variant="outline" className="border-gray-400/30">
                          {guide.type}
                        </Badge>
                        <span className="text-sm text-gray-400">{guide.duration}</span>
                      </div>
                      
                      <div className="flex gap-2">
                        <Button 
                          className="flex-1 bg-cyan-500 hover:bg-cyan-600 text-black"
                          onClick={() => window.open(guide.downloadUrl, '_blank')}
                        >
                          {guide.type === "Video" ? (
                            <>
                              <Play className="w-4 h-4 mr-2" />
                              Watch
                            </>
                          ) : (
                            <>
                              <ExternalLink className="w-4 h-4 mr-2" />
                              View
                            </>
                          )}
                        </Button>
                        <Button 
                          variant="outline"
                          size="sm"
                          className="border-cyan-400/30 text-cyan-400 hover:bg-cyan-400/10"
                          onClick={() => window.open(guide.downloadUrl, '_blank')}
                        >
                          <Download className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Quick Tips */}
              <Card className="bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border-cyan-400/30">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <Lightbulb className="w-6 h-6 text-yellow-400" />
                    <div>
                      <CardTitle className="text-white">Quick Tips for Success</CardTitle>
                      <CardDescription className="text-gray-400">
                        Key points to ensure a smooth project experience
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-3">
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                        <div>
                          <div className="text-white font-medium">Prepare Your Content</div>
                          <div className="text-sm text-gray-400">Gather text, images, and brand materials early</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                        <div>
                          <div className="text-white font-medium">Set Clear Expectations</div>
                          <div className="text-sm text-gray-400">Communicate your goals and preferences upfront</div>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                        <div>
                          <div className="text-white font-medium">Stay Responsive</div>
                          <div className="text-sm text-gray-400">Quick feedback keeps your project on schedule</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                        <div>
                          <div className="text-white font-medium">Use Your Portal</div>
                          <div className="text-sm text-gray-400">Monitor progress and communicate through your dashboard</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* FAQs Tab */}
            <TabsContent value="faqs" className="space-y-6">
              <Card className="bg-black/40 border-cyan-400/20 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white">Frequently Asked Questions</CardTitle>
                  <CardDescription className="text-gray-400">
                    Find answers to common questions about our process
                  </CardDescription>
                  <div className="flex flex-wrap gap-2 mt-4">
                    {faqCategories.map((category) => (
                      <Button
                        key={category.value}
                        variant={activeCategory === category.value ? "default" : "outline"}
                        size="sm"
                        onClick={() => setActiveCategory(category.value)}
                        className={activeCategory === category.value 
                          ? "bg-cyan-500 text-black" 
                          : "border-gray-400/30 text-gray-400 hover:bg-gray-400/10"
                        }
                      >
                        {category.label}
                      </Button>
                    ))}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {filteredFAQs.map((faq) => (
                      <div key={faq.id} className="p-4 bg-white/5 rounded-lg">
                        <div className="font-medium text-white mb-2">{faq.question}</div>
                        <div className="text-gray-300">{faq.answer}</div>
                        <Badge 
                          variant="outline" 
                          className="border-gray-400/30 text-gray-400 mt-2"
                        >
                          {faq.category}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Examples Tab */}
            <TabsContent value="examples" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {pastWorkExamples.map((example) => (
                  <Card key={example.id} className="bg-black/40 border-cyan-400/20 backdrop-blur-sm">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-white">{example.title}</CardTitle>
                          <CardDescription className="text-gray-400 mt-2">
                            {example.description}
                          </CardDescription>
                        </div>
                        <Badge variant="default" className="bg-purple-500/20 text-purple-400 border-purple-400/30">
                          {example.package}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-400">Industry:</span>
                        <span className="text-white">{example.industry}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-400">Timeline:</span>
                        <span className="text-white">{example.timeline}</span>
                      </div>
                      
                      <div>
                        <div className="text-sm text-gray-400 mb-2">Key Features:</div>
                        <div className="flex flex-wrap gap-2">
                          {example.features.map((feature, index) => (
                            <Badge 
                              key={index}
                              variant="outline" 
                              className="border-cyan-400/30 text-cyan-400"
                            >
                              {feature}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card className="bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border-cyan-400/30">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-white">Ready to Start Your Project?</h3>
                      <p className="text-gray-400">Let's discuss how we can bring your vision to life.</p>
                    </div>
                    <Button
                      className="bg-cyan-500 hover:bg-cyan-600 text-black font-semibold px-8"
                      onClick={() => setLocation('/client-intake')}
                    >
                      Start Your Project
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}