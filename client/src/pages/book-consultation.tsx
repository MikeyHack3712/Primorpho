import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar, Clock, Video, Mail, CheckCircle, Zap, User, Building, Phone, Globe, Target, DollarSign, CalendarDays } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { consultationFormSchema } from "@shared/schema";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { z } from "zod";
import Neural3DOptimized from "@/components/ui/neural-3d-optimized";

type ConsultationFormData = z.infer<typeof consultationFormSchema>;

export default function BookConsultation() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const form = useForm<ConsultationFormData>({
    resolver: zodResolver(consultationFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      consultationType: "",
      preferredDate: "",
      preferredTime: "",
      projectDetails: "",
      budget: "",
      timeline: "",
      currentWebsite: "",
      goals: "",
    },
  });

  const consultationTypes = [
    {
      id: "project-consultation",
      name: "PROJECT CONSULTATION",
      duration: "30 minutes",
      description: "Strategic project assessment with business value analysis and efficiency optimization recommendations",
      color: "primary",
      icon: <Zap className="w-5 h-5" />,
    },
    {
      id: "technical-review",
      name: "TECHNICAL REVIEW",
      duration: "45 minutes", 
      description: "Comprehensive technical planning focused on scalability, performance, and cost efficiency",
      color: "purple-400",
      icon: <Video className="w-5 h-5" />,
    },
    {
      id: "strategy-session",
      name: "STRATEGY SESSION",
      duration: "60 minutes",
      description: "Executive-level strategic planning for digital transformation and competitive positioning",
      color: "yellow-400",
      icon: <CheckCircle className="w-5 h-5" />,
    },
  ];

  const timeSlots = [
    "9:00 AM EST",
    "10:00 AM EST", 
    "11:00 AM EST",
    "1:00 PM EST",
    "2:00 PM EST",
    "3:00 PM EST",
    "4:00 PM EST",
  ];

  const budgetRanges = [
    "Under $5,000",
    "$5,000 - $10,000",
    "$10,000 - $25,000",
    "$25,000 - $50,000",
    "$50,000+",
    "Let's discuss"
  ];

  const timelineOptions = [
    "ASAP",
    "Within 1 month",
    "Within 3 months",
    "Within 6 months",
    "I'm flexible"
  ];

  const onSubmit = async (data: ConsultationFormData) => {
    setIsSubmitting(true);
    
    try {
      const result = await apiRequest("/api/consultations", {
        method: "POST",
        body: JSON.stringify(data),
      });

      if (result.success) {
        toast({
          title: "Consultation Booked!",
          description: result.message,
        });
        
        // Reset form
        form.reset();
      } else {
        toast({
          title: "Booking Failed",
          description: result.error || "Failed to book consultation. Please try again.",
          variant: "destructive",
        });
      }
    } catch (error: any) {
      console.error("Consultation booking error:", error);
      toast({
        title: "Error",
        description: "An unexpected error occurred. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background neural-bg relative pt-16 md:pr-20">
      <Neural3DOptimized intensity="subtle" />
      
      {/* Hero Section */}
      <section className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 page-title leading-tight">
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-purple-300 to-yellow-300 animate-gradient">BOOK CONSULTATION</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Strategic consultation for business leaders who value expert guidance and efficient solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="py-12 relative z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="backdrop-blur-sm bg-gray-900/50 border border-gray-700/50 rounded-lg p-8">
            <div className="text-center mb-8">
              <Badge className="mb-4 bg-cyan-400/20 text-cyan-400 border-cyan-400/30 text-lg px-4 py-2">
                STRATEGIC CONSULTATION
              </Badge>
              <h2 className="text-2xl md:text-3xl font-bold mb-4 text-gray-300">
                PROFESSIONAL <span className="text-cyan-400">ASSESSMENT</span>
              </h2>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-primary to-purple-400 rounded-lg flex items-center justify-center">
                  <Zap className="w-8 h-8 text-black" />
                </div>
                <h3 className="text-lg text-cyan-400 mb-2">PROJECT ANALYSIS</h3>
                <p className="text-gray-300 text-sm">
                  Detailed assessment of your requirements and technical optimization opportunities
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-purple-400 to-yellow-400 rounded-lg flex items-center justify-center">
                  <Video className="w-8 h-8 text-black" />
                </div>
                <h3 className="text-lg text-purple-400 mb-2">TECHNICAL STRATEGY</h3>
                <p className="text-gray-300 text-sm">
                  Custom technology stack recommendations and performance optimization strategies
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-yellow-400 to-primary rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-8 h-8 text-black" />
                </div>
                <h3 className="text-lg text-yellow-400 mb-2">GROWTH ROADMAP</h3>
                <p className="text-gray-300 text-sm">
                  Comprehensive digital transformation plan with measurable milestones
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Consultation Form */}
      <section className="py-20 relative z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="backdrop-blur-sm bg-gray-900/50 border border-gray-700/50 rounded-lg p-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-300 mb-4">
                Schedule Your <span className="text-cyan-400">Consultation</span>
              </h2>
              <p className="text-gray-400">
                Fill out the form below to book your strategic consultation session
              </p>
            </div>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                {/* Personal Information */}
                <div className="grid md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-300 flex items-center gap-2">
                          <User className="w-4 h-4" />
                          Full Name
                        </FormLabel>
                        <FormControl>
                          <Input 
                            {...field}
                            placeholder="Your full name"
                            className="bg-gray-800/50 border-gray-600 text-gray-100 placeholder-gray-400"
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
                        <FormLabel className="text-gray-300 flex items-center gap-2">
                          <Mail className="w-4 h-4" />
                          Email Address
                        </FormLabel>
                        <FormControl>
                          <Input 
                            {...field}
                            type="email"
                            placeholder="your@email.com"
                            className="bg-gray-800/50 border-gray-600 text-gray-100 placeholder-gray-400"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-300 flex items-center gap-2">
                          <Phone className="w-4 h-4" />
                          Phone Number
                        </FormLabel>
                        <FormControl>
                          <Input 
                            {...field}
                            value={field.value || ""}
                            placeholder="(555) 123-4567"
                            className="bg-gray-800/50 border-gray-600 text-gray-100 placeholder-gray-400"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="company"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-300 flex items-center gap-2">
                          <Building className="w-4 h-4" />
                          Company Name
                        </FormLabel>
                        <FormControl>
                          <Input 
                            {...field}
                            value={field.value || ""}
                            placeholder="Your company name"
                            className="bg-gray-800/50 border-gray-600 text-gray-100 placeholder-gray-400"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                {/* Consultation Type */}
                <FormField
                  control={form.control}
                  name="consultationType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-gray-300 flex items-center gap-2">
                        <CheckCircle className="w-4 h-4" />
                        Consultation Type
                      </FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="bg-gray-800/50 border-gray-600 text-gray-100">
                            <SelectValue placeholder="Select consultation type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {consultationTypes.map((type) => (
                            <SelectItem key={type.id} value={type.id}>
                              {type.name} - {type.duration}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Date and Time */}
                <div className="grid md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="preferredDate"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-300 flex items-center gap-2">
                          <CalendarDays className="w-4 h-4" />
                          Preferred Date
                        </FormLabel>
                        <FormControl>
                          <Input 
                            {...field}
                            type="date"
                            className="bg-gray-800/50 border-gray-600 text-gray-100"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="preferredTime"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-300 flex items-center gap-2">
                          <Clock className="w-4 h-4" />
                          Preferred Time
                        </FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="bg-gray-800/50 border-gray-600 text-gray-100">
                              <SelectValue placeholder="Select time slot" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {timeSlots.map((slot) => (
                              <SelectItem key={slot} value={slot}>
                                {slot}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                {/* Project Details */}
                <FormField
                  control={form.control}
                  name="projectDetails"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-gray-300 flex items-center gap-2">
                        <Target className="w-4 h-4" />
                        Project Details
                      </FormLabel>
                      <FormControl>
                        <Textarea 
                          {...field}
                          value={field.value || ""}
                          placeholder="Describe your project, requirements, and what you hope to achieve..."
                          className="bg-gray-800/50 border-gray-600 text-gray-100 placeholder-gray-400 min-h-[100px]"
                        />
                      </FormControl>
                      <FormDescription className="text-gray-400">
                        Share details about your project vision, technical requirements, and business goals
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Budget and Timeline */}
                <div className="grid md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="budget"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-300 flex items-center gap-2">
                          <DollarSign className="w-4 h-4" />
                          Budget Range
                        </FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value || undefined}>
                          <FormControl>
                            <SelectTrigger className="bg-gray-800/50 border-gray-600 text-gray-100">
                              <SelectValue placeholder="Select budget range" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {budgetRanges.map((range) => (
                              <SelectItem key={range} value={range}>
                                {range}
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
                        <FormLabel className="text-gray-300 flex items-center gap-2">
                          <Clock className="w-4 h-4" />
                          Timeline
                        </FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value || undefined}>
                          <FormControl>
                            <SelectTrigger className="bg-gray-800/50 border-gray-600 text-gray-100">
                              <SelectValue placeholder="Select timeline" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {timelineOptions.map((timeline) => (
                              <SelectItem key={timeline} value={timeline}>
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

                {/* Current Website */}
                <FormField
                  control={form.control}
                  name="currentWebsite"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-gray-300 flex items-center gap-2">
                        <Globe className="w-4 h-4" />
                        Current Website (Optional)
                      </FormLabel>
                      <FormControl>
                        <Input 
                          {...field}
                          value={field.value || ""}
                          placeholder="https://yourwebsite.com"
                          className="bg-gray-800/50 border-gray-600 text-gray-100 placeholder-gray-400"
                        />
                      </FormControl>
                      <FormDescription className="text-gray-400">
                        Include your current website URL if you have one
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Goals */}
                <FormField
                  control={form.control}
                  name="goals"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-gray-300 flex items-center gap-2">
                        <Target className="w-4 h-4" />
                        Goals & Objectives
                      </FormLabel>
                      <FormControl>
                        <Textarea 
                          {...field}
                          value={field.value || ""}
                          placeholder="What are your main business goals? What success looks like to you?"
                          className="bg-gray-800/50 border-gray-600 text-gray-100 placeholder-gray-400 min-h-[100px]"
                        />
                      </FormControl>
                      <FormDescription className="text-gray-400">
                        Share your business objectives and what you hope to achieve
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Submit Button */}
                <div className="flex justify-center pt-6">
                  <Button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="bg-gradient-to-r from-cyan-400 to-purple-400 hover:from-cyan-500 hover:to-purple-500 text-black font-medium px-8 py-3 rounded-lg transition-all duration-300 transform hover:scale-105"
                  >
                    {isSubmitting ? "Scheduling..." : "Schedule Consultation"}
                  </Button>
                </div>
              </form>
            </Form>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 relative z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-6 text-gray-300">
              WHAT TO <span className="text-cyan-400">EXPECT</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="backdrop-blur-sm bg-gray-900/50 border border-gray-700/50 rounded-lg">
              <CardContent className="p-8">
                <h3 className="text-xl text-cyan-400 mb-4">BEFORE THE CALL</h3>
                <ul className="space-y-2 text-gray-300 text-sm">
                  <li>• Receive detailed preparation checklist</li>
                  <li>• Get secure video conferencing link</li>
                  <li>• Optional: Submit project brief for analysis</li>
                  <li>• Technical requirements assessment form</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="backdrop-blur-sm bg-gray-900/50 border border-gray-700/50 rounded-lg">
              <CardContent className="p-8">
                <h3 className="text-xl text-yellow-400 mb-4">DURING THE SESSION</h3>
                <ul className="space-y-2 text-gray-300 text-sm">
                  <li>• Live project requirements analysis</li>
                  <li>• Custom technology stack recommendations</li>
                  <li>• Real-time cost and timeline estimates</li>
                  <li>• Q&A with development team</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="backdrop-blur-sm bg-gray-900/50 border border-gray-700/50 rounded-lg">
              <CardContent className="p-8">
                <h3 className="text-xl text-purple-400 mb-4">AFTER THE CALL</h3>
                <ul className="space-y-2 text-gray-300 text-sm">
                  <li>• Detailed project proposal within 24 hours</li>
                  <li>• Custom roadmap and milestone breakdown</li>
                  <li>• Pricing options and package recommendations</li>
                  <li>• Direct line for follow-up questions</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="backdrop-blur-sm bg-gray-900/50 border border-gray-700/50 rounded-lg">
              <CardContent className="p-8">
                <h3 className="text-xl text-cyan-400 mb-4">NO OBLIGATIONS</h3>
                <ul className="space-y-2 text-gray-300 text-sm">
                  <li>• Completely free consultation</li>
                  <li>• No pressure sales tactics</li>
                  <li>• Take time to consider options</li>
                  <li>• Expert insights regardless of decision</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}