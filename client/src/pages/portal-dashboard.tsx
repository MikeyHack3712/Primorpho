import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  User, 
  FolderOpen, 
  FileText, 
  CreditCard, 
  MessageSquare,
  LogOut,
  Calendar,
  Clock,
  CheckCircle,
  Download,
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

interface ClientSession {
  clientId: number;
  email: string;
  firstName: string;
  lastName: string;
}

interface Project {
  id: number;
  name: string;
  description?: string;
  status: string;
  packageType: string;
  totalAmount: string;
  startDate: string;
  expectedCompletion?: string;
  actualCompletion?: string;
}

interface Invoice {
  id: number;
  invoiceNumber: string;
  amount: string;
  description: string;
  status: string;
  dueDate: string;
  paidAt?: string;
  projectName: string;
}

export default function PortalDashboard() {
  const [client, setClient] = useState<ClientSession | null>(null);

  // Check authentication
  const { data: authData, isLoading: authLoading } = useQuery({
    queryKey: ["/api/portal/me"],
    retry: false,
  });

  // Load projects
  const { data: projectsData, isLoading: projectsLoading } = useQuery({
    queryKey: ["/api/portal/projects"],
    enabled: !!authData,
  });

  // Get latest updates for each project
  const { data: latestUpdates } = useQuery({
    queryKey: ['/api/portal/latest-updates'],
    queryFn: async () => {
      if (!projectsData?.projects) return {};
      
      const updatePromises = projectsData.projects.map(async (project: any) => {
        try {
          const response = await apiRequest('GET', `/api/portal/projects/${project.id}/latest-update`);
          const data = await response.json();
          return { projectId: project.id, update: data.latestUpdate };
        } catch (error) {
          return { projectId: project.id, update: null };
        }
      });
      
      const updates = await Promise.all(updatePromises);
      return updates.reduce((acc: any, item) => {
        acc[item.projectId] = item.update;
        return acc;
      }, {});
    },
    enabled: !!projectsData?.projects
  });

  // Load invoices
  const { data: invoicesData, isLoading: invoicesLoading } = useQuery({
    queryKey: ["/api/portal/invoices"],
    enabled: !!authData,
  });

  useEffect(() => {
    if (authData?.client) {
      setClient(authData.client);
    } else if (!authLoading && !authData) {
      // Check if we're in an iframe (preview) - redirect differently
      if (window !== window.parent) {
        // In iframe - show login link instead of redirect
        console.log("In iframe - cannot redirect, user must use new tab");
      } else {
        // Normal browser - safe to redirect
        window.location.href = "/portal/login";
      }
    }
  }, [authData, authLoading]);

  const handleLogout = async () => {
    try {
      await fetch("/api/portal/logout", {
        method: "POST",
        credentials: "include",
      });
      // Clear token
      localStorage.removeItem('portalToken');
      window.location.href = "/portal/login";
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-8 h-8 border-4 border-cyan-400 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-gray-300">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  if (!client) {
    // Check if we're in iframe (preview mode)
    const inIframe = window !== window.parent;
    
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center p-4">
        <div className="text-center space-y-6 max-w-md">
          <div className="w-16 h-16 bg-gradient-to-br from-cyan-400 to-purple-400 rounded-2xl flex items-center justify-center mx-auto">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-white">Authentication Required</h2>
            {inIframe ? (
              <div className="space-y-4">
                <p className="text-gray-300">
                  The preview panel has limited access. For the full portal experience:
                </p>
                <button
                  onClick={() => window.open("/portal/login", "_blank")}
                  className="bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-700 hover:to-purple-700 text-white px-6 py-3 rounded-lg font-medium transition-all"
                >
                  Open Client Portal in New Tab
                </button>
                <p className="text-sm text-gray-400">
                  Use demo@example.com / demo1234
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-gray-300">Please sign in to access your project dashboard.</p>
                <button
                  onClick={() => window.location.href = "/portal/login"}
                  className="bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-700 hover:to-purple-700 text-white px-6 py-3 rounded-lg font-medium transition-all"
                >
                  Go to Login
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  const projects: Project[] = projectsData?.projects || [];
  const invoices: Invoice[] = invoicesData?.invoices || [];

  const activeProjects = projects.filter(p => !['Complete', 'On Hold'].includes(p.status));
  const completedProjects = projects.filter(p => p.status === 'Complete');
  const pendingInvoices = invoices.filter(i => i.status === 'pending');
  const overallProgress = projects.length > 0 ? (completedProjects.length / projects.length) * 100 : 0;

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
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center space-x-4">
                <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-purple-400 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">P</span>
                </div>
                <div>
                  <h1 className="text-xl font-bold text-white">Primorpho Portal</h1>
                  <p className="text-sm text-gray-400">Project Management Dashboard</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <p className="text-sm font-medium text-white">{client.firstName} {client.lastName}</p>
                  <p className="text-xs text-gray-400">{client.email}</p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleLogout}
                  className="border-gray-600 text-gray-300 hover:bg-gray-800"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Logout
                </Button>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Overview Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="bg-gray-900/50 border-gray-700">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-400">Active Projects</p>
                    <p className="text-2xl font-bold text-white">{activeProjects.length}</p>
                  </div>
                  <FolderOpen className="w-8 h-8 text-cyan-400" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gray-900/50 border-gray-700">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-400">Completed</p>
                    <p className="text-2xl font-bold text-white">{completedProjects.length}</p>
                  </div>
                  <CheckCircle className="w-8 h-8 text-green-400" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gray-900/50 border-gray-700">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-400">Pending Invoices</p>
                    <p className="text-2xl font-bold text-white">{pendingInvoices.length}</p>
                  </div>
                  <CreditCard className="w-8 h-8 text-yellow-400" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gray-900/50 border-gray-700">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-400">Overall Progress</p>
                    <p className="text-2xl font-bold text-white">{Math.round(overallProgress)}%</p>
                  </div>
                  <div className="w-8 h-8 flex items-center justify-center">
                    <Progress value={overallProgress} className="w-8 h-2" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content Tabs */}
          <Tabs defaultValue="projects" className="space-y-6">
            <TabsList className="bg-gray-900/50 border-gray-700">
              <TabsTrigger value="projects" className="data-[state=active]:bg-cyan-600">
                <FolderOpen className="w-4 h-4 mr-2" />
                Projects
              </TabsTrigger>
              <TabsTrigger value="invoices" className="data-[state=active]:bg-cyan-600">
                <CreditCard className="w-4 h-4 mr-2" />
                Invoices
              </TabsTrigger>
            </TabsList>

            <TabsContent value="projects" className="space-y-6">
              {projectsLoading ? (
                <Card className="bg-gray-900/50 border-gray-700">
                  <CardContent className="p-8 text-center">
                    <div className="animate-spin w-6 h-6 border-2 border-cyan-400 border-t-transparent rounded-full mx-auto mb-4"></div>
                    <p className="text-gray-400">Loading projects...</p>
                  </CardContent>
                </Card>
              ) : projects.length === 0 ? (
                <Card className="bg-gray-900/50 border-gray-700">
                  <CardContent className="p-8 text-center">
                    <FolderOpen className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-white mb-2">No Projects Yet</h3>
                    <p className="text-gray-400 mb-4">You don't have any projects yet. Contact us to get started!</p>
                    <Button asChild className="bg-gradient-to-r from-cyan-500 to-purple-500">
                      <a href="/contact">Get Started</a>
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid gap-6">
                  {projects.map((project) => (
                    <Card key={project.id} className="bg-gray-900/50 border-gray-700">
                      <CardHeader>
                        <div className="flex justify-between items-start">
                          <div>
                            <CardTitle className="text-white text-lg">{project.name}</CardTitle>
                            <CardDescription className="text-gray-400 mt-1">
                              {project.description || "No description provided"}
                            </CardDescription>
                          </div>
                          <Badge className={getStatusColor(project.status)}>
                            {project.status}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                          <div>
                            <p className="text-sm text-gray-400">Package</p>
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
                        </div>
                        <Button
                          asChild
                          variant="outline"
                          className="border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-gray-900"
                        >
                          <a href={`/portal/project/${project.id}`}>View Details</a>
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="invoices" className="space-y-6">
              {invoicesLoading ? (
                <Card className="bg-gray-900/50 border-gray-700">
                  <CardContent className="p-8 text-center">
                    <div className="animate-spin w-6 h-6 border-2 border-cyan-400 border-t-transparent rounded-full mx-auto mb-4"></div>
                    <p className="text-gray-400">Loading invoices...</p>
                  </CardContent>
                </Card>
              ) : invoices.length === 0 ? (
                <Card className="bg-gray-900/50 border-gray-700">
                  <CardContent className="p-8 text-center">
                    <CreditCard className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-white mb-2">No Invoices</h3>
                    <p className="text-gray-400">You don't have any invoices yet.</p>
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
                            <p className="text-gray-400">{invoice.projectName}</p>
                          </div>
                          <Badge className={getStatusColor(invoice.status)}>
                            {invoice.status}
                          </Badge>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div>
                            <p className="text-sm text-gray-400">Amount</p>
                            <p className="text-xl font-bold text-white">{formatCurrency(invoice.amount)}</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-400">Due Date</p>
                            <p className="text-white">{new Date(invoice.dueDate).toLocaleDateString()}</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-400">Description</p>
                            <p className="text-white">{invoice.description}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  );
}