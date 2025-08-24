import { useState } from "react";
import { useLocation } from "wouter";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  LayoutDashboard, 
  FileText, 
  MessageSquare, 
  Calendar, 
  CreditCard, 
  Settings,
  CheckCircle2,
  Clock,
  AlertCircle,
  Download,
  Eye,
  Send,
  Plus
} from "lucide-react";
import PersonalizedGreeting from "@/components/ui/personalized-greeting";

// Mock data - in real implementation, this would come from the database
const mockProject = {
  id: "1",
  name: "E-commerce Platform Redesign",
  status: "Design Phase",
  progress: 35,
  startDate: "2024-01-15",
  expectedCompletion: "2024-03-15",
  packageType: "Growth Engine",
  totalAmount: 6000,
  paidAmount: 2000,
};

const mockMilestones = [
  { id: 1, title: "Discovery & Research", status: "completed", dueDate: "2024-01-25", completedAt: "2024-01-22" },
  { id: 2, title: "Wireframes & User Flow", status: "completed", dueDate: "2024-02-05", completedAt: "2024-02-03" },
  { id: 3, title: "Visual Design", status: "in_progress", dueDate: "2024-02-20", completedAt: null },
  { id: 4, title: "Frontend Development", status: "pending", dueDate: "2024-03-05", completedAt: null },
  { id: 5, title: "Testing & QA", status: "pending", dueDate: "2024-03-12", completedAt: null },
  { id: 6, title: "Launch", status: "pending", dueDate: "2024-03-15", completedAt: null },
];

const mockDocuments = [
  { id: 1, title: "Project Contract", type: "contract", status: "signed", fileUrl: "#", uploadedAt: "2024-01-15" },
  { id: 2, title: "Initial Wireframes", type: "deliverable", status: "approved", fileUrl: "#", uploadedAt: "2024-02-03" },
  { id: 3, title: "Design Mockups v1", type: "deliverable", status: "pending", fileUrl: "#", uploadedAt: "2024-02-15" },
  { id: 4, title: "Brand Guidelines", type: "resource", status: "approved", fileUrl: "#", uploadedAt: "2024-01-20" },
];

const mockMessages = [
  { id: 1, subject: "Project Kickoff", message: "Welcome to your project! We're excited to get started.", fromClient: false, createdAt: "2024-01-15", isRead: true },
  { id: 2, subject: "Design Feedback", message: "I love the initial wireframes! Could we adjust the navigation?", fromClient: true, createdAt: "2024-02-04", isRead: true },
  { id: 3, subject: "Re: Design Feedback", message: "Absolutely! We'll implement those changes in the next iteration.", fromClient: false, createdAt: "2024-02-05", isRead: true },
  { id: 4, subject: "Design Mockups Ready", message: "The first round of visual designs is ready for your review.", fromClient: false, createdAt: "2024-02-15", isRead: false },
];

const mockInvoices = [
  { id: 1, invoiceNumber: "INV-001", amount: 2000, description: "Project Deposit (33%)", status: "paid", dueDate: "2024-01-15", paidAt: "2024-01-15" },
  { id: 2, invoiceNumber: "INV-002", amount: 2000, description: "Design Phase (33%)", status: "pending", dueDate: "2024-02-20", paidAt: null },
  { id: 3, invoiceNumber: "INV-003", amount: 2000, description: "Final Payment (34%)", status: "pending", dueDate: "2024-03-15", paidAt: null },
];

export default function ClientPortalPage() {
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState("dashboard");

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle2 className="w-4 h-4 text-green-400" />;
      case "in_progress":
        return <Clock className="w-4 h-4 text-cyan-400" />;
      case "pending":
        return <div className="w-4 h-4 rounded-full border-2 border-gray-400" />;
      default:
        return <AlertCircle className="w-4 h-4 text-yellow-400" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge variant="default" className="bg-green-500/20 text-green-400 border-green-400/30">Completed</Badge>;
      case "in_progress":
        return <Badge variant="default" className="bg-cyan-500/20 text-cyan-400 border-cyan-400/30">In Progress</Badge>;
      case "pending":
        return <Badge variant="outline" className="border-gray-400/30">Pending</Badge>;
      case "signed":
        return <Badge variant="default" className="bg-green-500/20 text-green-400 border-green-400/30">Signed</Badge>;
      case "approved":
        return <Badge variant="default" className="bg-blue-500/20 text-blue-400 border-blue-400/30">Approved</Badge>;
      case "paid":
        return <Badge variant="default" className="bg-green-500/20 text-green-400 border-green-400/30">Paid</Badge>;
      default:
        return <Badge variant="outline" className="border-gray-400/30">{status}</Badge>;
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
                <h1 className="text-3xl font-bold text-white">Client Portal</h1>
                <p className="text-gray-400 mt-1">Track your project progress and communicate with our team</p>
              </div>
              <Button
                variant="outline"
                onClick={() => setLocation('/')}
                className="border-cyan-400/30 text-cyan-400 hover:bg-cyan-400/10"
              >
                <Settings className="mr-2 w-4 h-4" />
                Settings
              </Button>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Personalized Greeting */}
          <div className="mb-8">
            <PersonalizedGreeting />
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-6 lg:w-auto lg:grid-cols-6 bg-black/40 border border-cyan-400/20">
              <TabsTrigger value="dashboard" className="data-[state=active]:bg-cyan-400/20">
                <LayoutDashboard className="w-4 h-4 mr-2" />
                Dashboard
              </TabsTrigger>
              <TabsTrigger value="milestones" className="data-[state=active]:bg-cyan-400/20">
                <CheckCircle2 className="w-4 h-4 mr-2" />
                Milestones
              </TabsTrigger>
              <TabsTrigger value="documents" className="data-[state=active]:bg-cyan-400/20">
                <FileText className="w-4 h-4 mr-2" />
                Documents
              </TabsTrigger>
              <TabsTrigger value="messages" className="data-[state=active]:bg-cyan-400/20">
                <MessageSquare className="w-4 h-4 mr-2" />
                Messages
              </TabsTrigger>
              <TabsTrigger value="invoices" className="data-[state=active]:bg-cyan-400/20">
                <CreditCard className="w-4 h-4 mr-2" />
                Invoices
              </TabsTrigger>
              <TabsTrigger value="schedule" className="data-[state=active]:bg-cyan-400/20">
                <Calendar className="w-4 h-4 mr-2" />
                Schedule
              </TabsTrigger>
            </TabsList>

            {/* Dashboard Tab */}
            <TabsContent value="dashboard" className="space-y-6">
              {/* Project Overview */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-2 bg-black/40 border-cyan-400/20 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-white">Project Overview</CardTitle>
                    <CardDescription className="text-gray-400">
                      {mockProject.name} - {mockProject.packageType}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-2xl font-bold text-cyan-400">{mockProject.progress}%</div>
                        <div className="text-sm text-gray-400">Complete</div>
                      </div>
                      <Badge variant="default" className="bg-blue-500/20 text-blue-400 border-blue-400/30">
                        {mockProject.status}
                      </Badge>
                    </div>
                    <Progress value={mockProject.progress} className="h-3" />
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <div className="text-gray-400">Start Date</div>
                        <div className="text-white">{new Date(mockProject.startDate).toLocaleDateString()}</div>
                      </div>
                      <div>
                        <div className="text-gray-400">Expected Completion</div>
                        <div className="text-white">{new Date(mockProject.expectedCompletion).toLocaleDateString()}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-black/40 border-cyan-400/20 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-white">Payment Status</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="text-gray-400">Total Project Value</div>
                      <div className="text-xl font-bold text-white">${mockProject.totalAmount.toLocaleString()}</div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="text-gray-400">Amount Paid</div>
                      <div className="text-green-400 font-semibold">${mockProject.paidAmount.toLocaleString()}</div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="text-gray-400">Remaining</div>
                      <div className="text-cyan-400 font-semibold">${(mockProject.totalAmount - mockProject.paidAmount).toLocaleString()}</div>
                    </div>
                    <Progress value={(mockProject.paidAmount / mockProject.totalAmount) * 100} className="h-2" />
                  </CardContent>
                </Card>
              </div>

              {/* Recent Activity */}
              <Card className="bg-black/40 border-cyan-400/20 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white">Recent Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3 p-3 bg-white/5 rounded-lg">
                      <CheckCircle2 className="w-5 h-5 text-green-400 mt-0.5" />
                      <div>
                        <div className="text-white font-medium">Wireframes Completed</div>
                        <div className="text-sm text-gray-400">Initial wireframes have been reviewed and approved</div>
                        <div className="text-xs text-gray-500 mt-1">February 3, 2024</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-white/5 rounded-lg">
                      <Clock className="w-5 h-5 text-cyan-400 mt-0.5" />
                      <div>
                        <div className="text-white font-medium">Design Phase Started</div>
                        <div className="text-sm text-gray-400">Visual design process has begun based on approved wireframes</div>
                        <div className="text-xs text-gray-500 mt-1">February 15, 2024</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Milestones Tab */}
            <TabsContent value="milestones" className="space-y-6">
              <Card className="bg-black/40 border-cyan-400/20 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white">Project Milestones</CardTitle>
                  <CardDescription className="text-gray-400">
                    Track the progress of key project deliverables
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockMilestones.map((milestone, index) => (
                      <div key={milestone.id} className="flex items-center gap-4 p-4 bg-white/5 rounded-lg">
                        <div className="flex items-center gap-3">
                          {getStatusIcon(milestone.status)}
                          <div className="text-sm text-gray-400">{index + 1}</div>
                        </div>
                        <div className="flex-1">
                          <div className="font-medium text-white">{milestone.title}</div>
                          <div className="text-sm text-gray-400">
                            Due: {new Date(milestone.dueDate).toLocaleDateString()}
                            {milestone.completedAt && (
                              <span className="ml-2">
                                • Completed: {new Date(milestone.completedAt).toLocaleDateString()}
                              </span>
                            )}
                          </div>
                        </div>
                        {getStatusBadge(milestone.status)}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Documents Tab */}
            <TabsContent value="documents" className="space-y-6">
              <Card className="bg-black/40 border-cyan-400/20 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white">Project Documents</CardTitle>
                  <CardDescription className="text-gray-400">
                    Contracts, deliverables, and project resources
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockDocuments.map((doc) => (
                      <div key={doc.id} className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                        <div className="flex items-center gap-3">
                          <FileText className="w-5 h-5 text-cyan-400" />
                          <div>
                            <div className="font-medium text-white">{doc.title}</div>
                            <div className="text-sm text-gray-400">
                              {doc.type} • Uploaded {new Date(doc.uploadedAt).toLocaleDateString()}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          {getStatusBadge(doc.status)}
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline" className="border-cyan-400/30 text-cyan-400">
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button size="sm" variant="outline" className="border-cyan-400/30 text-cyan-400">
                              <Download className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Messages Tab */}
            <TabsContent value="messages" className="space-y-6">
              <Card className="bg-black/40 border-cyan-400/20 backdrop-blur-sm">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-white">Project Messages</CardTitle>
                      <CardDescription className="text-gray-400">
                        Communication with your project team
                      </CardDescription>
                    </div>
                    <Button className="bg-cyan-500 hover:bg-cyan-600 text-black">
                      <Plus className="w-4 h-4 mr-2" />
                      New Message
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockMessages.map((message) => (
                      <div key={message.id} className={`p-4 rounded-lg ${
                        message.fromClient ? "bg-cyan-400/10 border border-cyan-400/30" : "bg-white/5"
                      }`}>
                        <div className="flex items-center justify-between mb-2">
                          <div className="font-medium text-white">{message.subject}</div>
                          <div className="flex items-center gap-2">
                            {!message.isRead && (
                              <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                            )}
                            <div className="text-xs text-gray-400">
                              {new Date(message.createdAt).toLocaleDateString()}
                            </div>
                          </div>
                        </div>
                        <div className="text-gray-300">{message.message}</div>
                        <div className="flex items-center justify-between mt-3">
                          <div className="text-xs text-gray-500">
                            From: {message.fromClient ? "You" : "Project Team"}
                          </div>
                          <Button size="sm" variant="outline" className="border-cyan-400/30 text-cyan-400">
                            <Send className="w-3 h-3 mr-1" />
                            Reply
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Invoices Tab */}
            <TabsContent value="invoices" className="space-y-6">
              <Card className="bg-black/40 border-cyan-400/20 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white">Invoices & Payments</CardTitle>
                  <CardDescription className="text-gray-400">
                    Track your project payments and download invoices
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockInvoices.map((invoice) => (
                      <div key={invoice.id} className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                        <div className="flex items-center gap-3">
                          <CreditCard className="w-5 h-5 text-cyan-400" />
                          <div>
                            <div className="font-medium text-white">{invoice.invoiceNumber}</div>
                            <div className="text-sm text-gray-400">{invoice.description}</div>
                            <div className="text-sm text-gray-400">
                              Due: {new Date(invoice.dueDate).toLocaleDateString()}
                              {invoice.paidAt && (
                                <span className="ml-2">
                                  • Paid: {new Date(invoice.paidAt).toLocaleDateString()}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <div className="text-lg font-bold text-white">${invoice.amount.toLocaleString()}</div>
                            {getStatusBadge(invoice.status)}
                          </div>
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline" className="border-cyan-400/30 text-cyan-400">
                              <Download className="w-4 h-4" />
                            </Button>
                            {invoice.status === "pending" && (
                              <Button size="sm" className="bg-cyan-500 hover:bg-cyan-600 text-black">
                                Pay Now
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Schedule Tab */}
            <TabsContent value="schedule" className="space-y-6">
              <Card className="bg-black/40 border-cyan-400/20 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white">Project Schedule</CardTitle>
                  <CardDescription className="text-gray-400">
                    Upcoming meetings and project deadlines
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8">
                    <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <div className="text-gray-400">No upcoming meetings scheduled</div>
                    <Button className="mt-4 bg-cyan-500 hover:bg-cyan-600 text-black">
                      Schedule Meeting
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