import { useState } from "react";
import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from "@/components/ui/form";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, ArrowLeft, CheckCircle2, Building, Target, DollarSign, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import cyberpunkHeroImage from "@assets/generated_images/cyberpunk_neural_network_hero_0b40173d.png";
import cyberpunkWorkspaceImage from "@assets/generated_images/cyberpunk_digital_workspace_e8f4a64b.png";
import cyberpunkCircuitImage from "@assets/generated_images/cyberpunk_circuit_board_pattern_c9ea4559.png";

const clientIntakeSchema = z.object({
  contactName: z.string().min(2, "Name must be at least 2 characters"),
  companyName: z.string().min(2, "Company name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional(),
  website: z.string().url("Please enter a valid website URL").optional().or(z.literal("")),
  industry: z.string().min(1, "Please select an industry"),
  serviceType: z.string().min(1, "Please select a service type"),
  budget: z.string().min(1, "Please select a budget range"),
  timeline: z.string().min(1, "Please select a timeline"),
  goals: z.string().min(20, "Please describe your goals in at least 20 characters"),
  currentChallenges: z.string().min(20, "Please describe your challenges in at least 20 characters"),
  targetAudience: z.string().min(10, "Please describe your target audience"),
  communicationPreference: z.string().min(1, "Please select a communication preference"),
  projectDescription: z.string().min(50, "Please provide a detailed project description (minimum 50 characters)"),
});

type ClientIntakeForm = z.infer<typeof clientIntakeSchema>;

const serviceTypes = [
  { value: "foundation", label: "Foundation ($3,500)", description: "Essential web presence" },
  { value: "growth-engine", label: "Growth Engine ($6,000)", description: "Advanced business features" },
  { value: "market-leader", label: "Market Leader ($12,000)", description: "Premium enterprise solution" },
];

const industries = [
  "Technology", "Healthcare", "Finance", "E-commerce", "Education", "Manufacturing",
  "Real Estate", "Consulting", "Marketing", "Legal", "Non-profit", "Other"
];

const budgetRanges = [
  "$3,000 - $5,000", "$5,000 - $10,000", "$10,000 - $20,000", "$20,000+", "Let's discuss"
];

const timelines = [
  "1-2 weeks", "2-4 weeks", "1-2 months", "2-3 months", "3+ months", "Flexible"
];

const communicationPreferences = [
  "Email", "Phone", "Video calls", "Slack/Teams", "Project portal only"
];

export default function ClientIntakePage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<ClientIntakeForm>({
    resolver: zodResolver(clientIntakeSchema),
    defaultValues: {
      contactName: "",
      companyName: "",
      email: "",
      phone: "",
      website: "",
      industry: "",
      serviceType: "",
      budget: "",
      timeline: "",
      goals: "",
      currentChallenges: "",
      targetAudience: "",
      communicationPreference: "",
      projectDescription: "",
    },
  });

  const onSubmit = async (data: ClientIntakeForm) => {
    setIsSubmitting(true);
    try {
      // In real implementation, this would save to database
      console.log("Client intake data:", data);
      
      toast({
        title: "Intake Form Submitted",
        description: "Thank you! We'll review your information and get back to you shortly.",
      });
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setLocation('/onboarding');
    } catch (error) {
      toast({
        title: "Submission Failed",
        description: "Please try again or contact us directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Enhanced Background with Cyberpunk Image */}
      <div className="fixed inset-0">
        {/* Neural Network Background */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-15"
          style={{ backgroundImage: `url(${cyberpunkHeroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-gray-900/90 via-gray-900/80 to-gray-900/90"></div>
        </div>
        
        {/* Circuit Pattern Overlay */}
        <div 
          className="absolute inset-0 opacity-8"
          style={{ backgroundImage: `url(${cyberpunkCircuitImage})`, backgroundSize: '400px 400px', backgroundRepeat: 'repeat' }}
        ></div>
      </div>

      <div className="relative z-10">
        {/* Header with Enhanced Background */}
        <div className="border-b border-cyan-400/20 bg-black/60 backdrop-blur-md relative overflow-hidden">
          {/* Additional Header Background */}
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-20"
            style={{ backgroundImage: `url(${cyberpunkWorkspaceImage})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-gray-900/80 via-gray-900/60 to-gray-900/80"></div>
          </div>
          
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 relative z-10">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-white">Client Intake Form</h1>
                <p className="text-gray-400 mt-1">Tell us about your project vision</p>
              </div>
              <Button
                variant="outline"
                onClick={() => setLocation('/')}
                className="border-cyan-400/30 text-cyan-400 hover:bg-cyan-400/10"
              >
                <ArrowLeft className="mr-2 w-4 h-4" />
                Back to Home
              </Button>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Progress Indicators */}
          <div className="mb-8">
            <div className="flex items-center gap-4 mb-4">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-400" />
                <span className="text-green-400 font-medium">Welcome</span>
              </div>
              <div className="flex-1 h-px bg-cyan-400/30"></div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-cyan-400 flex items-center justify-center">
                  <div className="w-2 h-2 bg-black rounded-full"></div>
                </div>
                <span className="text-cyan-400 font-medium">Project Details</span>
              </div>
              <div className="flex-1 h-px bg-gray-600"></div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full border-2 border-gray-400"></div>
                <span className="text-gray-400">Service Overview</span>
              </div>
            </div>
          </div>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              {/* Company Information */}
              <Card className="bg-black/40 border-cyan-400/20 backdrop-blur-sm">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <Building className="w-6 h-6 text-cyan-400" />
                    <div>
                      <CardTitle className="text-white break-words hyphens-none">Company Information</CardTitle>
                      <CardDescription className="text-gray-400 break-words hyphens-none overflow-wrap-anywhere">
                        Basic details about you and your business
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="contactName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white">Contact Name *</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Your full name"
                            className="bg-white/5 border-gray-600 text-white placeholder:text-gray-400"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="companyName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white">Company Name *</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Your company or organization"
                            className="bg-white/5 border-gray-600 text-white placeholder:text-gray-400"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white">Email Address *</FormLabel>
                        <FormControl>
                          <Input
                            type="email"
                            placeholder="your@email.com"
                            className="bg-white/5 border-gray-600 text-white placeholder:text-gray-400"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white">Phone Number</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="(555) 123-4567"
                            className="bg-white/5 border-gray-600 text-white placeholder:text-gray-400"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="website"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white">Current Website</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="https://yourwebsite.com"
                            className="bg-white/5 border-gray-600 text-white placeholder:text-gray-400"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="industry"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white">Industry *</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="bg-white/5 border-gray-600 text-white">
                              <SelectValue placeholder="Select your industry" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent className="bg-gray-900 border-gray-600 max-h-60 overflow-y-auto">
                            {industries.map((industry) => (
                              <SelectItem 
                                key={industry} 
                                value={industry}
                                className="text-white hover:bg-gray-700 focus:bg-gray-700 py-3 px-4"
                              >
                                {industry}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </CardContent>
              </Card>

              {/* Project Details */}
              <Card className="bg-black/40 border-cyan-400/20 backdrop-blur-sm">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <Target className="w-6 h-6 text-purple-400" />
                    <div>
                      <CardTitle className="text-white">Project Details</CardTitle>
                      <CardDescription className="text-gray-400">
                        Help us understand your vision and requirements
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <FormField
                    control={form.control}
                    name="serviceType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white">Service Type *</FormLabel>
                        <FormDescription className="text-gray-400">
                          Choose the service level that best fits your needs
                        </FormDescription>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          {serviceTypes.map((service) => (
                            <div
                              key={service.value}
                              className={`p-4 border rounded-lg cursor-pointer transition-all ${
                                field.value === service.value
                                  ? "border-cyan-400 bg-cyan-400/10"
                                  : "border-gray-600 hover:border-gray-500"
                              }`}
                              onClick={() => field.onChange(service.value)}
                            >
                              <div className="font-medium text-white">{service.label}</div>
                              <div className="text-sm text-gray-400 mt-1">{service.description}</div>
                            </div>
                          ))}
                        </div>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="budget"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white">Budget Range *</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="bg-white/5 border-gray-600 text-white">
                                <SelectValue placeholder="Select budget range" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent className="bg-gray-900 border-gray-600 max-h-60 overflow-y-auto">
                              {budgetRanges.map((budget) => (
                                <SelectItem 
                                  key={budget} 
                                  value={budget}
                                  className="text-white hover:bg-gray-700 focus:bg-gray-700 py-3 px-4"
                                >
                                  {budget}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="timeline"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white">Timeline *</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="bg-white/5 border-gray-600 text-white">
                                <SelectValue placeholder="Select timeline" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent className="bg-gray-900 border-gray-600 max-h-60 overflow-y-auto">
                              {timelines.map((timeline) => (
                                <SelectItem 
                                  key={timeline} 
                                  value={timeline}
                                  className="text-white hover:bg-gray-700 focus:bg-gray-700 py-3 px-4"
                                >
                                  {timeline}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="projectDescription"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white">Project Description *</FormLabel>
                        <FormDescription className="text-gray-400">
                          Provide a detailed description of what you want to achieve
                        </FormDescription>
                        <FormControl>
                          <Textarea
                            placeholder="Describe your project, goals, and any specific requirements..."
                            className="bg-white/5 border-gray-600 text-white placeholder:text-gray-400 min-h-[120px]"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="goals"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white">Business Goals *</FormLabel>
                        <FormDescription className="text-gray-400">
                          What do you hope to achieve with this project?
                        </FormDescription>
                        <FormControl>
                          <Textarea
                            placeholder="Increase sales, improve user experience, expand market reach..."
                            className="bg-white/5 border-gray-600 text-white placeholder:text-gray-400"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="currentChallenges"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white">Current Challenges *</FormLabel>
                        <FormDescription className="text-gray-400">
                          What problems are you trying to solve?
                        </FormDescription>
                        <FormControl>
                          <Textarea
                            placeholder="Slow website, poor mobile experience, low conversion rates..."
                            className="bg-white/5 border-gray-600 text-white placeholder:text-gray-400"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="targetAudience"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white">Target Audience *</FormLabel>
                        <FormDescription className="text-gray-400">
                          Who are your ideal customers or users?
                        </FormDescription>
                        <FormControl>
                          <Textarea
                            placeholder="Small business owners, tech professionals, millennials..."
                            className="bg-white/5 border-gray-600 text-white placeholder:text-gray-400"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="communicationPreference"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white">Preferred Communication *</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="bg-white/5 border-gray-600 text-white">
                              <SelectValue placeholder="How would you like to communicate?" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent className="bg-gray-900 border-gray-600 max-h-60 overflow-y-auto">
                            {communicationPreferences.map((pref) => (
                              <SelectItem 
                                key={pref} 
                                value={pref}
                                className="text-white hover:bg-gray-700 focus:bg-gray-700 py-3 px-4"
                              >
                                {pref}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </CardContent>
              </Card>

              {/* Submit Button */}
              <Card className="bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border-cyan-400/30">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-white">Ready to get started?</h3>
                      <p className="text-gray-400">Submit your intake form to begin the onboarding process.</p>
                    </div>
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="bg-cyan-500 hover:bg-cyan-600 text-black font-semibold px-8"
                    >
                      {isSubmitting ? "Submitting..." : "Submit & Continue"}
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </form>
          </Form>
        </div>
      </div>
    </div>
  );
}