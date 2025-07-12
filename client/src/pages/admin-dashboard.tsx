import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Users, Send, Settings, History, ArrowLeft, MessageSquare, Calendar, DollarSign, CheckCircle } from "lucide-react";

interface Project {
  id: number;
  name: string;
  status: string;
  packageType: string;
  totalAmount: string;
  startDate: string;
  expectedCompletion: string;
  clientId: number;
  client?: {
    firstName: string;
    lastName: string;
    company: string;
    email: string;
  };
}

interface ProjectUpdate {
  id: number;
  title: string;
  message: string;
  updateType: string;
  progressPercentage?: number;
  createdAt: string;
}

export default function AdminDashboard() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [updateForm, setUpdateForm] = useState({
    title: "",
    message: "",
    updateType: "general",
    progressPercentage: 0
  });
  const [newStatus, setNewStatus] = useState("");
  
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Fetch projects
  const { data: projects, isLoading: projectsLoading } = useQuery({
    queryKey: ["/api/admin/projects"],
    refetchInterval: 30000, // Refresh every 30 seconds
  });

  // Fetch updates for selected project
  const { data: updates } = useQuery({
    queryKey: ["/api/admin/projects", selectedProject?.id, "updates"],
    enabled: !!selectedProject,
  });

  // Send update mutation
  const sendUpdateMutation = useMutation({
    mutationFn: async (updateData: any) => {
      const response = await apiRequest("POST", `/api/admin/projects/${selectedProject!.id}/updates`, updateData);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/projects", selectedProject?.id, "updates"] });
      setUpdateForm({ title: "", message: "", updateType: "general", progressPercentage: 0 });
      toast({
        title: "Update Sent",
        description: "Client will receive this update in their portal",
        className: "bg-green-900 border-green-500 text-white",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Failed to Send Update",
        description: error.message || "Something went wrong",
        variant: "destructive",
      });
    },
  });

  // Change status mutation
  const changeStatusMutation = useMutation({
    mutationFn: async ({ projectId, status }: { projectId: number; status: string }) => {
      const response = await apiRequest("PATCH", `/api/admin/projects/${projectId}/status`, { status });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/projects"] });
      toast({
        title: "Status Updated",
        description: "Project status has been changed successfully",
        className: "bg-blue-900 border-blue-500 text-white",
      });
    },
  });

  const getStatusColor = (status: string) => {
    const colors = {
      "Planning": "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
      "Development": "bg-blue-500/20 text-blue-400 border-blue-500/30",
      "Review": "bg-purple-500/20 text-purple-400 border-purple-500/30",
      "Complete": "bg-green-500/20 text-green-400 border-green-500/30",
      "On Hold": "bg-gray-500/20 text-gray-400 border-gray-500/30"
    };
    return colors[status as keyof typeof colors] || "bg-gray-500/20 text-gray-400 border-gray-500/30";
  };

  const handleSendUpdate = () => {
    if (!updateForm.title.trim() || !updateForm.message.trim()) {
      toast({
        title: "Missing Information",
        description: "Please fill in both title and message",
        variant: "destructive",
      });
      return;
    }
    sendUpdateMutation.mutate(updateForm);
  };

  const handleStatusChange = () => {
    if (!newStatus) {
      toast({
        title: "No Status Selected",
        description: "Please select a new status",
        variant: "destructive",
      });
      return;
    }
    changeStatusMutation.mutate({ projectId: selectedProject!.id, status: newStatus });
  };

  if (projectsLoading) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="text-white text-lg">Loading Project Management Hub...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-950/20 via-gray-950 to-purple-950/20"></div>
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse"></div>
      </div>

      <div className="relative p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header Section */}
          <div className="mb-8 text-center">
            <div className="flex items-center justify-between mb-6">
              <Button 
                onClick={() => window.location.href = '/admin'}
                variant="outline"
                className="border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Admin
              </Button>
              <div className="text-sm text-gray-400">
                Last updated: {new Date().toLocaleTimeString()}
              </div>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-gradient-to-r from-cyan-400 via-purple-400 to-yellow-400 bg-clip-text mb-4">
              PROJECT MANAGEMENT HUB
            </h1>
            <p className="text-xl text-gray-300 mb-6">Complete control over client projects and communication</p>
            
            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              <Card className="bg-gray-900/80 backdrop-blur-sm border-cyan-500/30">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-cyan-400">{projects?.projects?.length || 0}</div>
                  <div className="text-sm text-gray-400">Active Projects</div>
                </CardContent>
              </Card>
              <Card className="bg-gray-900/80 backdrop-blur-sm border-purple-500/30">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-purple-400">
                    {projects?.projects?.filter((p: Project) => p.status === 'Development').length || 0}
                  </div>
                  <div className="text-sm text-gray-400">In Development</div>
                </CardContent>
              </Card>
              <Card className="bg-gray-900/80 backdrop-blur-sm border-green-500/30">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-green-400">
                    {projects?.projects?.filter((p: Project) => p.status === 'Complete').length || 0}
                  </div>
                  <div className="text-sm text-gray-400">Completed</div>
                </CardContent>
              </Card>
              <Card className="bg-gray-900/80 backdrop-blur-sm border-yellow-500/30">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-yellow-400">
                    {updates?.updates?.length || 0}
                  </div>
                  <div className="text-sm text-gray-400">Total Updates</div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Project Management Interface */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Projects List */}
            <div className="lg:col-span-1">
              <Card className="bg-gray-900/80 backdrop-blur-sm border-cyan-500/30">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-white flex items-center gap-2">
                    <Users className="h-5 w-5 text-cyan-400" />
                    Active Projects
                  </CardTitle>
                  <Badge variant="secondary" className="bg-cyan-500/20 text-cyan-400">
                    {projects?.projects?.length || 0}
                  </Badge>
                </CardHeader>
                <CardContent className="space-y-3 max-h-96 overflow-y-auto">
                  {projects?.projects?.map((project: Project) => (
                    <div
                      key={project.id}
                      className={`p-4 rounded-lg border transition-all cursor-pointer hover:scale-105 ${
                        selectedProject?.id === project.id
                          ? 'bg-gradient-to-r from-cyan-900/40 to-purple-900/40 border-cyan-400 shadow-lg shadow-cyan-500/20'
                          : 'bg-gray-800/60 border-gray-600 hover:bg-gray-700/60 hover:border-gray-500'
                      }`}
                      onClick={() => setSelectedProject(project)}
                    >
                      <div className="font-bold text-white">{project.name}</div>
                      <div className="text-sm text-gray-300 mt-1">
                        {project.client?.company || `${project.client?.firstName} ${project.client?.lastName}`}
                      </div>
                      <div className="flex items-center justify-between mt-3">
                        <Badge className={`text-xs ${getStatusColor(project.status)}`}>
                          {project.status}
                        </Badge>
                        <div className="text-xs text-gray-400">{project.packageType}</div>
                      </div>
                      <div className="text-xs text-cyan-400 mt-2 font-medium">
                        ${project.totalAmount}
                      </div>
                    </div>
                  ))}
                  {(!projects?.projects || projects.projects.length === 0) && (
                    <div className="text-center py-8 text-gray-400">
                      <Users className="h-12 w-12 mx-auto mb-3 opacity-50" />
                      <p>No active projects</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Main Content Area */}
            <div className="lg:col-span-2">
              {selectedProject ? (
                <Tabs defaultValue="send-update" className="space-y-6">
                  <TabsList className="grid w-full grid-cols-3 bg-gray-800/80 border-gray-700">
                    <TabsTrigger value="send-update" className="text-gray-300 data-[state=active]:text-white data-[state=active]:bg-cyan-600">
                      <Send className="w-4 h-4 mr-2" />
                      Send Update
                    </TabsTrigger>
                    <TabsTrigger value="change-status" className="text-gray-300 data-[state=active]:text-white data-[state=active]:bg-purple-600">
                      <Settings className="w-4 h-4 mr-2" />
                      Manage Project
                    </TabsTrigger>
                    <TabsTrigger value="update-history" className="text-gray-300 data-[state=active]:text-white data-[state=active]:bg-yellow-600">
                      <History className="w-4 h-4 mr-2" />
                      Update History
                    </TabsTrigger>
                  </TabsList>

                  {/* Send Update Tab */}
                  <TabsContent value="send-update">
                    <Card className="bg-gray-900/80 backdrop-blur-sm border-cyan-500/30">
                      <CardHeader>
                        <CardTitle className="text-white flex items-center gap-2">
                          <MessageSquare className="h-5 w-5 text-cyan-400" />
                          Send Update to {selectedProject.client?.firstName} {selectedProject.client?.lastName}
                        </CardTitle>
                        <p className="text-gray-400 text-sm">
                          This update will appear in the client's portal dashboard instantly
                        </p>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <label className="text-sm font-medium text-gray-300 mb-2 block">
                            Update Title
                          </label>
                          <Input
                            value={updateForm.title}
                            onChange={(e) => setUpdateForm(prev => ({ ...prev, title: e.target.value }))}
                            placeholder="e.g., Design Phase Complete, Development Milestone Reached"
                            className="bg-gray-800 border-gray-600 text-white focus:border-cyan-400"
                          />
                        </div>

                        <div>
                          <label className="text-sm font-medium text-gray-300 mb-2 block">
                            Message
                          </label>
                          <Textarea
                            value={updateForm.message}
                            onChange={(e) => setUpdateForm(prev => ({ ...prev, message: e.target.value }))}
                            placeholder="Write a detailed update about the project progress..."
                            rows={4}
                            className="bg-gray-800 border-gray-600 text-white focus:border-cyan-400"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="text-sm font-medium text-gray-300 mb-2 block">
                              Update Type
                            </label>
                            <Select
                              value={updateForm.updateType}
                              onValueChange={(value) => setUpdateForm(prev => ({ ...prev, updateType: value }))}
                            >
                              <SelectTrigger className="bg-gray-800 border-gray-600 text-white">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent className="bg-gray-800 border-gray-600">
                                <SelectItem value="general">General Update</SelectItem>
                                <SelectItem value="milestone">Milestone Complete</SelectItem>
                                <SelectItem value="status_change">Status Change</SelectItem>
                                <SelectItem value="deliverable">Deliverable Ready</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div>
                            <label className="text-sm font-medium text-gray-300 mb-2 block">
                              Progress % (Optional)
                            </label>
                            <Input
                              type="number"
                              min="0"
                              max="100"
                              value={updateForm.progressPercentage}
                              onChange={(e) => setUpdateForm(prev => ({ ...prev, progressPercentage: parseInt(e.target.value) || 0 }))}
                              placeholder="0-100"
                              className="bg-gray-800 border-gray-600 text-white focus:border-cyan-400"
                            />
                          </div>
                        </div>

                        <Button 
                          onClick={handleSendUpdate}
                          disabled={sendUpdateMutation.isPending}
                          className="w-full bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500"
                        >
                          {sendUpdateMutation.isPending ? (
                            <div className="flex items-center gap-2">
                              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                              Sending...
                            </div>
                          ) : (
                            <div className="flex items-center gap-2">
                              <Send className="w-4 h-4" />
                              Send Update to Client
                            </div>
                          )}
                        </Button>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  {/* Manage Project Tab */}
                  <TabsContent value="change-status">
                    <Card className="bg-gray-900/80 backdrop-blur-sm border-purple-500/30">
                      <CardHeader>
                        <CardTitle className="text-white flex items-center gap-2">
                          <Settings className="h-5 w-5 text-purple-400" />
                          Manage Project: {selectedProject.name}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        {/* Current Project Info */}
                        <div className="bg-gray-800/50 p-4 rounded-lg">
                          <h3 className="text-white font-medium mb-3">Current Project Details</h3>
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <span className="text-gray-400">Status:</span>
                              <Badge className={`ml-2 ${getStatusColor(selectedProject.status)}`}>
                                {selectedProject.status}
                              </Badge>
                            </div>
                            <div>
                              <span className="text-gray-400">Package:</span>
                              <span className="text-white ml-2">{selectedProject.packageType}</span>
                            </div>
                            <div>
                              <span className="text-gray-400">Value:</span>
                              <span className="text-green-400 ml-2 font-medium">${selectedProject.totalAmount}</span>
                            </div>
                            <div>
                              <span className="text-gray-400">Expected Completion:</span>
                              <span className="text-white ml-2">
                                {new Date(selectedProject.expectedCompletion).toLocaleDateString()}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Change Status */}
                        <div>
                          <label className="text-sm font-medium text-gray-300 mb-2 block">
                            Change Project Status
                          </label>
                          <div className="flex gap-3">
                            <Select
                              value={newStatus}
                              onValueChange={setNewStatus}
                            >
                              <SelectTrigger className="bg-gray-800 border-gray-600 text-white flex-1">
                                <SelectValue placeholder="Select new status" />
                              </SelectTrigger>
                              <SelectContent className="bg-gray-800 border-gray-600">
                                <SelectItem value="Planning">Planning</SelectItem>
                                <SelectItem value="Development">Development</SelectItem>
                                <SelectItem value="Review">Review</SelectItem>
                                <SelectItem value="Complete">Complete</SelectItem>
                                <SelectItem value="On Hold">On Hold</SelectItem>
                              </SelectContent>
                            </Select>
                            <Button 
                              onClick={handleStatusChange}
                              disabled={changeStatusMutation.isPending || !newStatus}
                              className="bg-purple-600 hover:bg-purple-500"
                            >
                              {changeStatusMutation.isPending ? "Updating..." : "Update Status"}
                            </Button>
                          </div>
                        </div>

                        {/* Quick Actions */}
                        <div className="border-t border-gray-700 pt-4">
                          <h3 className="text-white font-medium mb-3">Quick Actions</h3>
                          <div className="grid grid-cols-2 gap-3">
                            <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-700">
                              <Calendar className="w-4 h-4 mr-2" />
                              Schedule Meeting
                            </Button>
                            <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-700">
                              <DollarSign className="w-4 h-4 mr-2" />
                              Generate Invoice
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  {/* Update History Tab */}
                  <TabsContent value="update-history">
                    <Card className="bg-gray-900/80 backdrop-blur-sm border-yellow-500/30">
                      <CardHeader>
                        <CardTitle className="text-white flex items-center gap-2">
                          <History className="h-5 w-5 text-yellow-400" />
                          Update History
                        </CardTitle>
                        <p className="text-gray-400 text-sm">
                          All updates sent to {selectedProject.client?.firstName} for this project
                        </p>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4 max-h-96 overflow-y-auto">
                          {updates?.updates?.map((update: ProjectUpdate) => (
                            <div key={update.id} className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
                              <div className="flex items-start justify-between mb-2">
                                <h4 className="text-white font-medium">{update.title}</h4>
                                <div className="text-xs text-gray-400">
                                  {new Date(update.createdAt).toLocaleDateString()} at{' '}
                                  {new Date(update.createdAt).toLocaleTimeString()}
                                </div>
                              </div>
                              <p className="text-gray-300 text-sm mb-2">{update.message}</p>
                              <div className="flex items-center gap-2">
                                <Badge variant="outline" className="text-xs">
                                  {update.updateType}
                                </Badge>
                                {update.progressPercentage !== undefined && update.progressPercentage > 0 && (
                                  <Badge variant="outline" className="text-xs text-green-400">
                                    {update.progressPercentage}% Complete
                                  </Badge>
                                )}
                              </div>
                            </div>
                          ))}
                          {(!updates?.updates || updates.updates.length === 0) && (
                            <div className="text-center py-8 text-gray-400">
                              <MessageSquare className="h-12 w-12 mx-auto mb-3 opacity-50" />
                              <p>No updates sent yet</p>
                              <p className="text-sm">Send your first update to get started!</p>
                            </div>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>
                </Tabs>
              ) : (
                <Card className="bg-gray-900/80 backdrop-blur-sm border-gray-600">
                  <CardContent className="p-12 text-center">
                    <Users className="h-16 w-16 mx-auto mb-4 text-gray-500" />
                    <h3 className="text-xl font-medium text-white mb-2">Select a Project</h3>
                    <p className="text-gray-400">
                      Choose a project from the list to manage updates, change status, and communicate with clients.
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}