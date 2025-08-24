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
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 md:py-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="w-full sm:w-auto">
                <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-white break-words hyphens-none">Onboarding Resources</h1>
                <p className="text-gray-400 mt-1 text-sm sm:text-base break-words hyphens-none overflow-wrap-anywhere">Guides, FAQs, and examples to help you understand our process</p>
              </div>
              <Button
                variant="outline"
                onClick={() => setLocation('/onboarding')}
                className="border-cyan-400/30 text-cyan-400 hover:bg-cyan-400/10 w-full sm:w-auto whitespace-nowrap"
              >
                <ArrowLeft className="mr-2 w-4 h-4 flex-shrink-0" />
                <span className="break-words">Back to Onboarding</span>
              </Button>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 md:py-8">
          {/* Personalized Greeting */}
          <div className="mb-6 md:mb-8">
            <PersonalizedGreeting />
          </div>

          <Tabs defaultValue="guides" className="space-y-4 md:space-y-6">
            <TabsList className="grid w-full grid-cols-1 sm:grid-cols-3 lg:w-auto lg:grid-cols-3 bg-black/40 border border-cyan-400/20 gap-1 sm:gap-0">
              <TabsTrigger value="guides" className="data-[state=active]:bg-cyan-400/20 flex items-center justify-center gap-2 text-xs sm:text-sm">
                <FileText className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                <span className="break-words">Guides & Resources</span>
              </TabsTrigger>
              <TabsTrigger value="faqs" className="data-[state=active]:bg-cyan-400/20 flex items-center justify-center gap-2 text-xs sm:text-sm">
                <MessageCircle className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                <span className="break-words">FAQs</span>
              </TabsTrigger>
              <TabsTrigger value="examples" className="data-[state=active]:bg-cyan-400/20 flex items-center justify-center gap-2 text-xs sm:text-sm">
                <Target className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                <span className="break-words">Past Work Examples</span>
              </TabsTrigger>
            </TabsList>

            {/* Guides Tab */}
            <TabsContent value="guides" className="space-y-4 md:space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                {onboardingGuides.map((guide) => (
                  <Card key={guide.id} className="bg-black/40 border-cyan-400/20 backdrop-blur-sm">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1 min-w-0">
                          <CardTitle className="text-white text-base sm:text-lg break-words hyphens-none leading-tight">{guide.title}</CardTitle>
                          <CardDescription className="text-gray-400 mt-2 text-sm break-words hyphens-none overflow-wrap-anywhere">
                            {guide.description}
                          </CardDescription>
                        </div>
                        <div className="flex-shrink-0">
                          {guide.type === "Video" ? (
                            <Video className="w-4 h-4 sm:w-5 sm:h-5 text-purple-400" />
                          ) : guide.type === "Interactive Guide" ? (
                            <Lightbulb className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-400" />
                          ) : (
                            <FileText className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-400" />
                          )}
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3 md:space-y-4 pt-0">
                      <div className="flex items-center justify-between gap-2">
                        <Badge variant="outline" className="border-gray-400/30 text-xs break-words">
                          {guide.type}
                        </Badge>
                        <span className="text-xs sm:text-sm text-gray-400 break-words">{guide.duration}</span>
                      </div>
                      
                      <div className="flex flex-col sm:flex-row gap-2">
                        <Button 
                          className="flex-1 bg-cyan-500 hover:bg-cyan-600 text-black text-xs sm:text-sm"
                          onClick={() => window.open(guide.downloadUrl, '_blank')}
                        >
                          {guide.type === "Video" ? (
                            <>
                              <Play className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2 flex-shrink-0" />
                              <span className="break-words">Watch</span>
                            </>
                          ) : (
                            <>
                              <ExternalLink className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2 flex-shrink-0" />
                              <span className="break-words">View</span>
                            </>
                          )}
                        </Button>
                        <Button 
                          variant="outline"
                          size="sm"
                          className="border-cyan-400/30 text-cyan-400 hover:bg-cyan-400/10 flex-shrink-0"
                          onClick={() => window.open(guide.downloadUrl, '_blank')}
                        >
                          <Download className="w-3 h-3 sm:w-4 sm:h-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Quick Tips */}
              <Card className="bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border-cyan-400/30">
                <CardHeader>
                  <div className="flex items-start gap-3">
                    <Lightbulb className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-400 flex-shrink-0 mt-0.5" />
                    <div className="min-w-0 flex-1">
                      <CardTitle className="text-white text-base sm:text-lg break-words hyphens-none">Quick Tips for Success</CardTitle>
                      <CardDescription className="text-gray-400 text-sm break-words hyphens-none overflow-wrap-anywhere">
                        Key points to ensure a smooth project experience
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                    <div className="space-y-3">
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-green-400 mt-0.5 flex-shrink-0" />
                        <div className="min-w-0 flex-1">
                          <div className="text-white font-medium text-sm sm:text-base break-words hyphens-none">Prepare Your Content</div>
                          <div className="text-xs sm:text-sm text-gray-400 break-words hyphens-none overflow-wrap-anywhere">Gather text, images, and brand materials early</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-green-400 mt-0.5 flex-shrink-0" />
                        <div className="min-w-0 flex-1">
                          <div className="text-white font-medium text-sm sm:text-base break-words hyphens-none">Set Clear Expectations</div>
                          <div className="text-xs sm:text-sm text-gray-400 break-words hyphens-none overflow-wrap-anywhere">Communicate your goals and preferences upfront</div>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-green-400 mt-0.5 flex-shrink-0" />
                        <div className="min-w-0 flex-1">
                          <div className="text-white font-medium text-sm sm:text-base break-words hyphens-none">Stay Responsive</div>
                          <div className="text-xs sm:text-sm text-gray-400 break-words hyphens-none overflow-wrap-anywhere">Quick feedback keeps your project on schedule</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-green-400 mt-0.5 flex-shrink-0" />
                        <div className="min-w-0 flex-1">
                          <div className="text-white font-medium text-sm sm:text-base break-words hyphens-none">Use Your Portal</div>
                          <div className="text-xs sm:text-sm text-gray-400 break-words hyphens-none overflow-wrap-anywhere">Monitor progress and communicate through your dashboard</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* FAQs Tab */}
            <TabsContent value="faqs" className="space-y-4 md:space-y-6">
              <Card className="bg-black/40 border-cyan-400/20 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white text-base sm:text-lg break-words hyphens-none">Frequently Asked Questions</CardTitle>
                  <CardDescription className="text-gray-400 text-sm break-words hyphens-none overflow-wrap-anywhere">
                    Find answers to common questions about our process
                  </CardDescription>
                  <div className="flex flex-wrap gap-1 sm:gap-2 mt-4">
                    {faqCategories.map((category) => (
                      <Button
                        key={category.value}
                        variant={activeCategory === category.value ? "default" : "outline"}
                        size="sm"
                        onClick={() => setActiveCategory(category.value)}
                        className={`text-xs sm:text-sm break-words ${activeCategory === category.value 
                          ? "bg-cyan-500 text-black" 
                          : "border-gray-400/30 text-gray-400 hover:bg-gray-400/10"
                        }`}
                      >
                        {category.label}
                      </Button>
                    ))}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 md:space-y-4">
                    {filteredFAQs.map((faq) => (
                      <div key={faq.id} className="p-3 md:p-4 bg-white/5 rounded-lg">
                        <div className="font-medium text-white mb-2 text-sm sm:text-base break-words hyphens-none">{faq.question}</div>
                        <div className="text-gray-300 text-sm break-words hyphens-none overflow-wrap-anywhere">{faq.answer}</div>
                        <Badge 
                          variant="outline" 
                          className="border-gray-400/30 text-gray-400 mt-2 text-xs break-words"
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
            <TabsContent value="examples" className="space-y-4 md:space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
                {pastWorkExamples.map((example) => (
                  <Card key={example.id} className="bg-black/40 border-cyan-400/20 backdrop-blur-sm">
                    <CardHeader>
                      <div className="flex flex-col sm:flex-row items-start justify-between gap-3">
                        <div className="flex-1 min-w-0">
                          <CardTitle className="text-white text-base sm:text-lg break-words hyphens-none leading-tight">{example.title}</CardTitle>
                          <CardDescription className="text-gray-400 mt-2 text-sm break-words hyphens-none overflow-wrap-anywhere">
                            {example.description}
                          </CardDescription>
                        </div>
                        <Badge variant="default" className="bg-purple-500/20 text-purple-400 border-purple-400/30 text-xs break-words flex-shrink-0">
                          {example.package}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3 md:space-y-4">
                      <div className="flex items-center justify-between text-xs sm:text-sm">
                        <span className="text-gray-400 break-words">Industry:</span>
                        <span className="text-white break-words">{example.industry}</span>
                      </div>
                      <div className="flex items-center justify-between text-xs sm:text-sm">
                        <span className="text-gray-400 break-words">Timeline:</span>
                        <span className="text-white break-words">{example.timeline}</span>
                      </div>
                      
                      <div>
                        <div className="text-xs sm:text-sm text-gray-400 mb-2 break-words">Key Features:</div>
                        <div className="flex flex-wrap gap-1 sm:gap-2">
                          {example.features.map((feature, index) => (
                            <Badge 
                              key={index}
                              variant="outline" 
                              className="border-cyan-400/30 text-cyan-400 text-xs break-words"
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
                <CardContent className="pt-4 md:pt-6">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-base sm:text-lg font-semibold text-white break-words hyphens-none">Ready to Start Your Project?</h3>
                      <p className="text-gray-400 text-sm break-words hyphens-none overflow-wrap-anywhere">Let's discuss how we can bring your vision to life.</p>
                    </div>
                    <Button
                      className="bg-cyan-500 hover:bg-cyan-600 text-black font-semibold px-4 sm:px-8 w-full sm:w-auto text-sm break-words"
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