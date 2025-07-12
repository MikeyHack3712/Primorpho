import { useState } from "react";
import { useParams } from "wouter";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { projectNoteSchema } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { 
  ArrowLeft,
  Calendar,
  Clock,
  CheckCircle,
  Download,
  FileText,
  MessageSquare,
  Send,
  User,
  AlertCircle,
  Package,
  DollarSign
} from "lucide-react";
// Helper functions for the portal
const formatCurrency = (amount: string | number): string => {
  const num = typeof amount === 'string' ? parseFloat(amount) : amount;
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(num);
};

const getStatusColor = (status: string): string => {
  const colorMap: Record<string, string> = {
    // Project status
    'Discovery': 'bg-blue-100 text-blue-800',
    'Design Phase': 'bg-purple-100 text-purple-800',
    'Development': 'bg-yellow-100 text-yellow-800',
    'Testing': 'bg-orange-100 text-orange-800',
    'Complete': 'bg-green-100 text-green-800',
    'On Hold': 'bg-gray-100 text-gray-800',
    
    // Milestone status
    'pending': 'bg-gray-100 text-gray-800',
    'in_progress': 'bg-blue-100 text-blue-800',
    'completed': 'bg-green-100 text-green-800',
    'blocked': 'bg-red-100 text-red-800',
    
    // Invoice status
    'paid': 'bg-green-100 text-green-800',
    'overdue': 'bg-red-100 text-red-800',
    'cancelled': 'bg-gray-100 text-gray-800',
  };
  
  return colorMap[status] || 'bg-gray-100 text-gray-800';
};

interface ProjectDetail {
  project: {
    id: number;
    name: string;
    description?: string;
    status: string;
    packageType: string;
    totalAmount: string;
    startDate: string;
    expectedCompletion?: string;
    actualCompletion?: string;
  };
  milestones: Array<{
    id: number;
    title: string;
    description?: string;
    status: string;
    dueDate?: string;
    completedAt?: string;
    order: number;
  }>;
  deliverables: Array<{
    id: number;
    title: string;
    description?: string;
    fileUrl?: string;
    fileName?: string;
    fileType: string;
    uploadedAt: string;
  }>;
  invoices: Array<{
    id: number;
    invoiceNumber: string;
    amount: string;
    description: string;
    status: string;
    dueDate: string;
    paidAt?: string;
  }>;
  notes: Array<{
    id: number;
    authorType: string;
    content: string;
    createdAt: string;
  }>;
}

export default function PortalProject() {
  const params = useParams();
  const projectId = params.id;
  const [showNoteForm, setShowNoteForm] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Load project details
  const { data: projectData, isLoading } = useQuery<ProjectDetail>({
    queryKey: [`/api/portal/projects/${projectId}`],
    enabled: !!projectId,
  });

  // Note form
  const form = useForm({
    resolver: zodResolver(projectNoteSchema),
    defaultValues: {
      content: "",
    },
  });

  // Create note mutation
  const createNoteMutation = useMutation({
    mutationFn: async (data: { content: string }) => {
      const response = await apiRequest("POST", `/api/portal/projects/${projectId}/notes`, data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [`/api/portal/projects/${projectId}`] });
      form.reset();
      setShowNoteForm(false);
      toast({
        title: "Message Sent",
        description: "Your message has been sent to the project team.",
      });
    },
    onError: (error) => {
      toast({
        title: "Failed to Send",
        description: "Unable to send your message. Please try again.",
        variant: "destructive",
      });
    },
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-8 h-8 border-4 border-cyan-400 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-gray-300">Loading project details...</p>
        </div>
      </div>
    );
  }

  if (!projectData) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <Card className="bg-gray-900/50 border-gray-700">
          <CardContent className="p-8 text-center">
            <AlertCircle className="w-12 h-12 text-red-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-white mb-2">Project Not Found</h3>
            <p className="text-gray-400 mb-4">The project you're looking for doesn't exist or you don't have access to it.</p>
            <Button asChild variant="outline" className="border-cyan-400 text-cyan-400">
              <a href="/portal">Back to Dashboard</a>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const { project, milestones, deliverables, invoices, notes } = projectData;
  
  const completedMilestones = milestones.filter(m => m.status === 'completed').length;
  const projectProgress = milestones.length > 0 ? (completedMilestones / milestones.length) * 100 : 0;

  const onSubmitNote = (data: { content: string }) => {
    createNoteMutation.mutate(data);
  };

  return (
    <div className="min-h-screen bg-gray-950">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-950/20 via-gray-950 to-purple-950/20"></div>
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative">
        {/* Header */}
        <header className="bg-gray-900/90 backdrop-blur-sm border-b border-gray-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center space-x-4">
                <Button
                  variant="ghost"
                  size="sm"
                  asChild
                  className="text-gray-400 hover:text-white"
                >
                  <a href="/portal">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Dashboard
                  </a>
                </Button>
                <div className="border-l border-gray-600 h-6"></div>
                <div>
                  <h1 className="text-xl font-bold text-white">{project.name}</h1>
                  <p className="text-sm text-gray-400">{project.packageType}</p>
                </div>
              </div>
              
              <Badge className={getStatusColor(project.status)}>
                {project.status}
              </Badge>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Project Overview */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <Card className="lg:col-span-2 bg-gray-900/50 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Project Overview</CardTitle>
                <CardDescription className="text-gray-400">
                  {project.description || "No description provided"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-400">Package Type</p>
                    <p className="text-white font-medium">{project.packageType}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Investment</p>
                    <p className="text-white font-medium">{formatCurrency(project.totalAmount)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Start Date</p>
                    <p className="text-white font-medium">
                      {new Date(project.startDate).toLocaleDateString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Expected Completion</p>
                    <p className="text-white font-medium">
                      {project.expectedCompletion 
                        ? new Date(project.expectedCompletion).toLocaleDateString()
                        : "TBD"
                      }
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gray-900/50 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-400">Overall Progress</span>
                      <span className="text-white">{Math.round(projectProgress)}%</span>
                    </div>
                    <Progress value={projectProgress} className="h-2" />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <p className="text-2xl font-bold text-cyan-400">{completedMilestones}</p>
                      <p className="text-xs text-gray-400">Completed</p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-white">{milestones.length}</p>
                      <p className="text-xs text-gray-400">Total Milestones</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content Tabs */}
          <Tabs defaultValue="milestones" className="space-y-6">
            <TabsList className="bg-gray-900/50 border-gray-700">
              <TabsTrigger value="milestones" className="data-[state=active]:bg-cyan-600">
                <CheckCircle className="w-4 h-4 mr-2" />
                Milestones
              </TabsTrigger>
              <TabsTrigger value="deliverables" className="data-[state=active]:bg-cyan-600">
                <FileText className="w-4 h-4 mr-2" />
                Deliverables
              </TabsTrigger>
              <TabsTrigger value="invoices" className="data-[state=active]:bg-cyan-600">
                <DollarSign className="w-4 h-4 mr-2" />
                Invoices
              </TabsTrigger>
              <TabsTrigger value="communication" className="data-[state=active]:bg-cyan-600">
                <MessageSquare className="w-4 h-4 mr-2" />
                Communication
              </TabsTrigger>
            </TabsList>

            <TabsContent value="milestones">
              {milestones.length === 0 ? (
                <Card className="bg-gray-900/50 border-gray-700">
                  <CardContent className="p-8 text-center">
                    <CheckCircle className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-white mb-2">No Milestones Yet</h3>
                    <p className="text-gray-400">Project milestones will appear here as they are created.</p>
                  </CardContent>
                </Card>
              ) : (
                <div className="space-y-4">
                  {milestones.map((milestone, index) => (
                    <Card key={milestone.id} className="bg-gray-900/50 border-gray-700">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-start space-x-4">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                              milestone.status === 'completed' 
                                ? 'bg-green-500 text-white' 
                                : milestone.status === 'in_progress'
                                ? 'bg-blue-500 text-white'
                                : 'bg-gray-600 text-gray-300'
                            }`}>
                              {index + 1}
                            </div>
                            <div>
                              <h3 className="text-lg font-medium text-white">{milestone.title}</h3>
                              {milestone.description && (
                                <p className="text-gray-400 mt-1">{milestone.description}</p>
                              )}
                            </div>
                          </div>
                          <Badge className={getStatusColor(milestone.status)}>
                            {milestone.status.replace('_', ' ')}
                          </Badge>
                        </div>
                        
                        <div className="flex items-center space-x-6 text-sm text-gray-400">
                          {milestone.dueDate && (
                            <div className="flex items-center">
                              <Calendar className="w-4 h-4 mr-1" />
                              Due {new Date(milestone.dueDate).toLocaleDateString()}
                            </div>
                          )}
                          {milestone.completedAt && (
                            <div className="flex items-center">
                              <CheckCircle className="w-4 h-4 mr-1 text-green-400" />
                              Completed {new Date(milestone.completedAt).toLocaleDateString()}
                            </div>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="deliverables">
              {deliverables.length === 0 ? (
                <Card className="bg-gray-900/50 border-gray-700">
                  <CardContent className="p-8 text-center">
                    <FileText className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-white mb-2">No Deliverables Yet</h3>
                    <p className="text-gray-400">Project deliverables will appear here when they're ready.</p>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid gap-4">
                  {deliverables.map((deliverable) => (
                    <Card key={deliverable.id} className="bg-gray-900/50 border-gray-700">
                      <CardContent className="p-6">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="text-lg font-medium text-white">{deliverable.title}</h3>
                            {deliverable.description && (
                              <p className="text-gray-400 mt-1">{deliverable.description}</p>
                            )}
                            <p className="text-sm text-gray-500 mt-2">
                              Uploaded {new Date(deliverable.uploadedAt).toLocaleDateString()}
                            </p>
                          </div>
                          
                          {deliverable.fileUrl && (
                            <Button
                              asChild
                              variant="outline"
                              size="sm"
                              className="border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-gray-900"
                            >
                              <a href={deliverable.fileUrl} target="_blank" rel="noopener noreferrer">
                                <Download className="w-4 h-4 mr-2" />
                                Download
                              </a>
                            </Button>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="invoices">
              {invoices.length === 0 ? (
                <Card className="bg-gray-900/50 border-gray-700">
                  <CardContent className="p-8 text-center">
                    <DollarSign className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-white mb-2">No Invoices</h3>
                    <p className="text-gray-400">Project invoices will appear here when created.</p>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid gap-4">
                  {invoices.map((invoice) => (
                    <Card key={invoice.id} className="bg-gray-900/50 border-gray-700">
                      <CardContent className="p-6">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <h3 className="text-lg font-medium text-white">{invoice.invoiceNumber}</h3>
                            <p className="text-gray-400">{invoice.description}</p>
                          </div>
                          <Badge className={getStatusColor(invoice.status)}>
                            {invoice.status}
                          </Badge>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm text-gray-400">Amount</p>
                            <p className="text-xl font-bold text-white">{formatCurrency(invoice.amount)}</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-400">Due Date</p>
                            <p className="text-white">{new Date(invoice.dueDate).toLocaleDateString()}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="communication">
              <div className="space-y-6">
                {/* Send Message */}
                <Card className="bg-gray-900/50 border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-white">Send Message to Team</CardTitle>
                    <CardDescription className="text-gray-400">
                      Communicate directly with your project team
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {showNoteForm ? (
                      <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmitNote)} className="space-y-4">
                          <FormField
                            control={form.control}
                            name="content"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className="text-gray-200">Message</FormLabel>
                                <FormControl>
                                  <Textarea
                                    placeholder="Type your message here..."
                                    className="bg-gray-800/50 border-gray-600 text-white placeholder-gray-400 focus:border-cyan-400"
                                    rows={4}
                                    {...field}
                                  />
                                </FormControl>
                                <FormMessage className="text-red-400" />
                              </FormItem>
                            )}
                          />
                          
                          <div className="flex space-x-2">
                            <Button
                              type="submit"
                              disabled={createNoteMutation.isPending}
                              className="bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600"
                            >
                              <Send className="w-4 h-4 mr-2" />
                              {createNoteMutation.isPending ? "Sending..." : "Send Message"}
                            </Button>
                            <Button
                              type="button"
                              variant="outline"
                              onClick={() => setShowNoteForm(false)}
                              className="border-gray-600 text-gray-300 hover:bg-gray-800"
                            >
                              Cancel
                            </Button>
                          </div>
                        </form>
                      </Form>
                    ) : (
                      <Button
                        onClick={() => setShowNoteForm(true)}
                        className="bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600"
                      >
                        <MessageSquare className="w-4 h-4 mr-2" />
                        New Message
                      </Button>
                    )}
                  </CardContent>
                </Card>

                {/* Message History */}
                <Card className="bg-gray-900/50 border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-white">Communication History</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {notes.length === 0 ? (
                      <div className="text-center py-8">
                        <MessageSquare className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                        <h3 className="text-lg font-medium text-white mb-2">No Messages Yet</h3>
                        <p className="text-gray-400">Start a conversation with your project team.</p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {notes.map((note) => (
                          <div key={note.id} className="border-l-2 border-cyan-400 pl-4 py-2">
                            <div className="flex items-center space-x-2 mb-2">
                              <User className="w-4 h-4 text-gray-400" />
                              <span className="text-sm font-medium text-white">
                                {note.authorType === 'client' ? 'You' : 'Team'}
                              </span>
                              <span className="text-xs text-gray-500">
                                {new Date(note.createdAt).toLocaleDateString()} at {new Date(note.createdAt).toLocaleTimeString()}
                              </span>
                            </div>
                            <p className="text-gray-300 whitespace-pre-wrap">{note.content}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  );
}