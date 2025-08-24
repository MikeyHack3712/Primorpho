import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Clock, ArrowRight, FileText, CreditCard, Settings, MessageSquare } from "lucide-react";
import PersonalizedGreeting from "@/components/ui/personalized-greeting";

// Mock data - in real implementation, this would come from the database
const mockOnboardingSteps = [
  { id: 1, step: "welcome", title: "Welcome", status: "completed", description: "Introduction to your project" },
  { id: 2, step: "intake", title: "Project Details", status: "completed", description: "Tell us about your vision" },
  { id: 3, step: "overview", title: "Service Overview", status: "in-progress", description: "What to expect from us" },
  { id: 4, step: "contract", title: "Contract Review", status: "pending", description: "Review and sign agreements" },
  { id: 5, step: "payment", title: "Payment Setup", status: "pending", description: "Secure payment processing" },
  { id: 6, step: "portal-setup", title: "Portal Access", status: "pending", description: "Your project dashboard" },
];

const mockClient = {
  name: "Alex Johnson",
  company: "TechStart Solutions",
  email: "alex@techstart.com",
  serviceType: "Growth Engine",
  projectTitle: "E-commerce Platform Redesign"
};

export default function OnboardingPage() {
  const [, setLocation] = useLocation();
  const [currentStep, setCurrentStep] = useState(3);
  const [steps] = useState(mockOnboardingSteps);
  
  const progress = (steps.filter(s => s.status === "completed").length / steps.length) * 100;
  const activeStep = steps.find(s => s.status === "in-progress") || steps[0];

  const getStepIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle2 className="w-5 h-5 text-green-400" />;
      case "in-progress":
        return <Clock className="w-5 h-5 text-cyan-400" />;
      default:
        return <div className="w-5 h-5 rounded-full border-2 border-gray-400" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge variant="default" className="bg-green-500/20 text-green-400 border-green-400/30">Completed</Badge>;
      case "in-progress":
        return <Badge variant="default" className="bg-cyan-500/20 text-cyan-400 border-cyan-400/30">In Progress</Badge>;
      default:
        return <Badge variant="outline" className="border-gray-400/30">Pending</Badge>;
    }
  };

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
                <h1 className="text-3xl font-bold text-white">Client Onboarding</h1>
                <p className="text-gray-400 mt-1">Welcome to your project journey</p>
              </div>
              <Button
                variant="outline"
                onClick={() => setLocation('/client-portal')}
                className="border-cyan-400/30 text-cyan-400 hover:bg-cyan-400/10"
              >
                Skip to Portal
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Personalized Greeting */}
          <div className="mb-8">
            <PersonalizedGreeting />
          </div>

          {/* Progress Overview */}
          <Card className="mb-8 bg-black/40 border-cyan-400/20 backdrop-blur-sm">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-white">Onboarding Progress</CardTitle>
                  <CardDescription className="text-gray-400">
                    Complete these steps to get started with your {mockClient.serviceType} project
                  </CardDescription>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-cyan-400">{Math.round(progress)}%</div>
                  <div className="text-sm text-gray-400">Complete</div>
                </div>
              </div>
              <Progress value={progress} className="mt-4" />
            </CardHeader>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Steps Sidebar */}
            <div className="lg:col-span-1">
              <Card className="bg-black/40 border-cyan-400/20 backdrop-blur-sm sticky top-8">
                <CardHeader>
                  <CardTitle className="text-white">Onboarding Steps</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {steps.map((step, index) => (
                    <div 
                      key={step.id}
                      className={`flex items-center gap-3 p-3 rounded-lg transition-all cursor-pointer ${
                        step.status === "in-progress" 
                          ? "bg-cyan-400/10 border border-cyan-400/30" 
                          : "hover:bg-white/5"
                      }`}
                      onClick={() => setCurrentStep(index + 1)}
                    >
                      {getStepIcon(step.status)}
                      <div className="flex-1">
                        <div className="font-medium text-white">{step.title}</div>
                        <div className="text-sm text-gray-400">{step.description}</div>
                      </div>
                      {getStatusBadge(step.status)}
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-2">
              <Card className="bg-black/40 border-cyan-400/20 backdrop-blur-sm">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-cyan-400/20 rounded-lg">
                      <FileText className="w-6 h-6 text-cyan-400" />
                    </div>
                    <div>
                      <CardTitle className="text-white">{activeStep.title}</CardTitle>
                      <CardDescription className="text-gray-400">
                        {activeStep.description}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {activeStep.step === "overview" && (
                    <div className="space-y-6">
                      <div className="bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-400/30 rounded-lg p-6">
                        <h3 className="text-xl font-semibold text-white mb-4">Your {mockClient.serviceType} Journey</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-3">
                            <div className="flex items-center gap-2">
                              <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                              <span className="text-gray-300">Discovery & Strategy</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                              <span className="text-gray-300">Design & Prototyping</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                              <span className="text-gray-300">Development & Testing</span>
                            </div>
                          </div>
                          <div className="space-y-3">
                            <div className="flex items-center gap-2">
                              <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                              <span className="text-gray-300">Quality Assurance</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                              <span className="text-gray-300">Launch & Deployment</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                              <span className="text-gray-300">Support & Optimization</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="bg-white/5 border border-gray-600/30 rounded-lg p-4">
                          <CreditCard className="w-8 h-8 text-cyan-400 mb-3" />
                          <h4 className="font-semibold text-white mb-2">Payment Structure</h4>
                          <p className="text-sm text-gray-400">
                            Secure milestone-based payments with full transparency
                          </p>
                        </div>
                        <div className="bg-white/5 border border-gray-600/30 rounded-lg p-4">
                          <MessageSquare className="w-8 h-8 text-purple-400 mb-3" />
                          <h4 className="font-semibold text-white mb-2">Communication</h4>
                          <p className="text-sm text-gray-400">
                            Regular updates through your dedicated project portal
                          </p>
                        </div>
                        <div className="bg-white/5 border border-gray-600/30 rounded-lg p-4">
                          <Settings className="w-8 h-8 text-yellow-400 mb-3" />
                          <h4 className="font-semibold text-white mb-2">Project Management</h4>
                          <p className="text-sm text-gray-400">
                            Track progress, milestones, and deliverables in real-time
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <Button 
                          className="bg-cyan-500 hover:bg-cyan-600 text-black"
                          onClick={() => setCurrentStep(4)}
                        >
                          Continue to Contract
                          <ArrowRight className="ml-2 w-4 h-4" />
                        </Button>
                        <Button 
                          variant="outline"
                          className="border-cyan-400/30 text-cyan-400 hover:bg-cyan-400/10"
                          onClick={() => setLocation('/resources')}
                        >
                          View Resources
                        </Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}