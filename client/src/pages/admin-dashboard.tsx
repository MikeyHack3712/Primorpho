import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Send, Users, TrendingUp, MessageSquare } from "lucide-react";

interface Project {
  id: number;
  name: string;
  status: string;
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
    progressPercentage: ""
  });
  const [statusForm, setStatusForm] = useState({
    status: "",
    notes: ""
  });

  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Fetch all projects
  const { data: projects, isLoading: projectsLoading } = useQuery({
    queryKey: ['/api/admin/projects'],
    queryFn: async () => {
      const response = await apiRequest('GET', '/api/admin/projects');
      return response.json();
    }
  });

  // Fetch project updates for selected project
  const { data: updates } = useQuery({
    queryKey: ['/api/admin/projects', selectedProject?.id, 'updates'],
    queryFn: async () => {
      if (!selectedProject) return [];
      const response = await apiRequest('GET', `/api/admin/projects/${selectedProject.id}/updates`);
      return response.json();
    },
    enabled: !!selectedProject
  });

  // Send project update mutation
  const sendUpdateMutation = useMutation({
    mutationFn: async (data: any) => {
      if (!selectedProject) throw new Error("No project selected");
      const response = await apiRequest('POST', `/api/admin/projects/${selectedProject.id}/updates`, data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Update Sent!",
        description: "Your project update has been sent to the client.",
      });
      setUpdateForm({ title: "", message: "", updateType: "general", progressPercentage: "" });
      queryClient.invalidateQueries({ queryKey: ['/api/admin/projects', selectedProject?.id, 'updates'] });
    },
    onError: (error: any) => {
      toast({
        title: "Failed to Send Update",
        description: error.message || "There was an error sending the update.",
        variant: "destructive",
      });
    }
  });

  // Update project status mutation
  const updateStatusMutation = useMutation({
    mutationFn: async (data: any) => {
      if (!selectedProject) throw new Error("No project selected");
      const response = await apiRequest('PUT', `/api/admin/projects/${selectedProject.id}/status`, data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Status Updated!",
        description: "Project status has been updated and client notified.",
      });
      setStatusForm({ status: "", notes: "" });
      queryClient.invalidateQueries({ queryKey: ['/api/admin/projects'] });
      queryClient.invalidateQueries({ queryKey: ['/api/admin/projects', selectedProject?.id, 'updates'] });
    },
    onError: (error: any) => {
      toast({
        title: "Failed to Update Status",
        description: error.message || "There was an error updating the status.",
        variant: "destructive",
      });
    }
  });

  // Send progress update mutation
  const sendProgressMutation = useMutation({
    mutationFn: async (progressPercentage: number) => {
      if (!selectedProject) throw new Error("No project selected");
      const response = await apiRequest('POST', `/api/admin/projects/${selectedProject.id}/progress`, {
        progressPercentage
      });
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Progress Updated!",
        description: "Progress update has been sent to the client.",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/admin/projects', selectedProject?.id, 'updates'] });
    },
    onError: (error: any) => {
      toast({
        title: "Failed to Update Progress",
        description: error.message || "There was an error updating progress.",
        variant: "destructive",
      });
    }
  });

  const handleSendUpdate = () => {
    if (!updateForm.title || !updateForm.message) {
      toast({
        title: "Missing Information",
        description: "Please fill in both title and message.",
        variant: "destructive",
      });
      return;
    }

    const data: any = {
      title: updateForm.title,
      message: updateForm.message,
      updateType: updateForm.updateType,
    };

    if (updateForm.progressPercentage) {
      data.progressPercentage = parseInt(updateForm.progressPercentage);
    }

    sendUpdateMutation.mutate(data);
  };

  const handleStatusUpdate = () => {
    if (!statusForm.status) {
      toast({
        title: "Missing Status",
        description: "Please select a project status.",
        variant: "destructive",
      });
      return;
    }

    updateStatusMutation.mutate(statusForm);
  };

  const handleQuickProgress = (percentage: number) => {
    sendProgressMutation.mutate(percentage);
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'discovery': return 'bg-blue-500';
      case 'design phase': return 'bg-purple-500';
      case 'development': return 'bg-yellow-500';
      case 'testing': return 'bg-orange-500';
      case 'complete': return 'bg-green-500';
      case 'on hold': return 'bg-gray-500';
      default: return 'bg-gray-500';
    }
  };

  if (projectsLoading) {
    return (
      <div className="min-h-screen bg-gray-950 p-8">
        <div className="max-w-6xl mx-auto">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-800 rounded w-1/3 mb-8"></div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[1, 2, 3].map(i => (
                <div key={i} className="h-48 bg-gray-800 rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Admin Dashboard</h1>
          <p className="text-gray-400">Manage client projects and send updates</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Projects List */}
          <div className="lg:col-span-1">
            <Card className="bg-gray-900/80 backdrop-blur-sm border-gray-700">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-white flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Active Projects
                </CardTitle>
                <Badge variant="secondary">{projects?.projects?.length || 0}</Badge>
              </CardHeader>
              <CardContent className="space-y-3">
                {projects?.projects?.map((project: Project) => (
                  <div
                    key={project.id}
                    className={`p-3 rounded-lg border transition-colors cursor-pointer ${
                      selectedProject?.id === project.id
                        ? 'bg-cyan-900/30 border-cyan-500'
                        : 'bg-gray-800/50 border-gray-600 hover:bg-gray-700/50'
                    }`}
                    onClick={() => setSelectedProject(project)}
                  >
                    <div className="font-medium text-white text-sm">{project.name}</div>
                    <div className="text-xs text-gray-400 mt-1">
                      {project.client?.firstName} {project.client?.lastName}
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <Badge className={`text-xs ${getStatusColor(project.status)}`}>
                        {project.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2">
            {selectedProject ? (
              <Tabs defaultValue="send-update" className="space-y-6">
                <TabsList className="grid w-full grid-cols-3 bg-gray-800 border-gray-700">
                  <TabsTrigger value="send-update" className="text-gray-300 data-[state=active]:text-white">
                    Send Update
                  </TabsTrigger>
                  <TabsTrigger value="change-status" className="text-gray-300 data-[state=active]:text-white">
                    Change Status
                  </TabsTrigger>
                  <TabsTrigger value="update-history" className="text-gray-300 data-[state=active]:text-white">
                    Update History
                  </TabsTrigger>
                </TabsList>

                {/* Send Update Tab */}
                <TabsContent value="send-update">
                  <Card className="bg-gray-900/80 backdrop-blur-sm border-gray-700">
                    <CardHeader>
                      <CardTitle className="text-white flex items-center gap-2">
                        <Send className="h-5 w-5" />
                        Send Update to {selectedProject.client?.firstName}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-gray-300 mb-2 block">
                          Update Title
                        </label>
                        <Input
                          value={updateForm.title}
                          onChange={(e) => setUpdateForm(prev => ({ ...prev, title: e.target.value }))}
                          placeholder="e.g., Design Phase Complete"
                          className="bg-gray-800 border-gray-600 text-white"
                        />
                      </div>

                      <div>
                        <label className="text-sm font-medium text-gray-300 mb-2 block">
                          Message
                        </label>
                        <Textarea
                          value={updateForm.message}
                          onChange={(e) => setUpdateForm(prev => ({ ...prev, message: e.target.value }))}
                          placeholder="Write your update message here..."
                          rows={4}
                          className="bg-gray-800 border-gray-600 text-white"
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
                            onChange={(e) => setUpdateForm(prev => ({ ...prev, progressPercentage: e.target.value }))}
                            placeholder="75"
                            className="bg-gray-800 border-gray-600 text-white"
                          />
                        </div>
                      </div>

                      <div className="flex gap-2 pt-4">
                        <Button
                          onClick={handleSendUpdate}
                          disabled={sendUpdateMutation.isPending}
                          className="bg-cyan-600 hover:bg-cyan-700 text-white"
                        >
                          {sendUpdateMutation.isPending ? "Sending..." : "Send Update"}
                        </Button>
                      </div>

                      {/* Quick Progress Buttons */}
                      <div className="border-t border-gray-700 pt-4">
                        <div className="text-sm font-medium text-gray-300 mb-3">Quick Progress Updates:</div>
                        <div className="flex gap-2 flex-wrap">
                          {[25, 50, 75, 100].map(percentage => (
                            <Button
                              key={percentage}
                              onClick={() => handleQuickProgress(percentage)}
                              disabled={sendProgressMutation.isPending}
                              variant="outline"
                              size="sm"
                              className="border-gray-600 text-gray-300 hover:bg-gray-700"
                            >
                              {percentage}% Complete
                            </Button>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Change Status Tab */}
                <TabsContent value="change-status">
                  <Card className="bg-gray-900/80 backdrop-blur-sm border-gray-700">
                    <CardHeader>
                      <CardTitle className="text-white flex items-center gap-2">
                        <TrendingUp className="h-5 w-5" />
                        Change Project Status
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="p-4 bg-gray-800/50 rounded-lg">
                        <div className="text-sm text-gray-400">Current Status:</div>
                        <Badge className={`mt-1 ${getStatusColor(selectedProject.status)}`}>
                          {selectedProject.status}
                        </Badge>
                      </div>

                      <div>
                        <label className="text-sm font-medium text-gray-300 mb-2 block">
                          New Status
                        </label>
                        <Select
                          value={statusForm.status}
                          onValueChange={(value) => setStatusForm(prev => ({ ...prev, status: value }))}
                        >
                          <SelectTrigger className="bg-gray-800 border-gray-600 text-white">
                            <SelectValue placeholder="Select new status" />
                          </SelectTrigger>
                          <SelectContent className="bg-gray-800 border-gray-600">
                            <SelectItem value="Discovery">Discovery</SelectItem>
                            <SelectItem value="Design Phase">Design Phase</SelectItem>
                            <SelectItem value="Development">Development</SelectItem>
                            <SelectItem value="Testing">Testing</SelectItem>
                            <SelectItem value="Complete">Complete</SelectItem>
                            <SelectItem value="On Hold">On Hold</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <label className="text-sm font-medium text-gray-300 mb-2 block">
                          Notes (Optional)
                        </label>
                        <Textarea
                          value={statusForm.notes}
                          onChange={(e) => setStatusForm(prev => ({ ...prev, notes: e.target.value }))}
                          placeholder="Add notes about the status change..."
                          rows={3}
                          className="bg-gray-800 border-gray-600 text-white"
                        />
                      </div>

                      <Button
                        onClick={handleStatusUpdate}
                        disabled={updateStatusMutation.isPending}
                        className="bg-purple-600 hover:bg-purple-700 text-white"
                      >
                        {updateStatusMutation.isPending ? "Updating..." : "Update Status"}
                      </Button>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Update History Tab */}
                <TabsContent value="update-history">
                  <Card className="bg-gray-900/80 backdrop-blur-sm border-gray-700">
                    <CardHeader>
                      <CardTitle className="text-white flex items-center gap-2">
                        <MessageSquare className="h-5 w-5" />
                        Update History
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {updates?.updates?.length > 0 ? (
                          updates.updates.map((update: ProjectUpdate) => (
                            <div key={update.id} className="p-4 bg-gray-800/50 rounded-lg border border-gray-700">
                              <div className="flex items-start justify-between mb-2">
                                <h4 className="font-medium text-white">{update.title}</h4>
                                <div className="flex items-center gap-2">
                                  <Badge variant="outline" className="text-xs">
                                    {update.updateType}
                                  </Badge>
                                  <span className="text-xs text-gray-400">
                                    {new Date(update.createdAt).toLocaleDateString()}
                                  </span>
                                </div>
                              </div>
                              <p className="text-gray-300 text-sm mb-2">{update.message}</p>
                              {update.progressPercentage !== null && (
                                <div className="flex items-center gap-2">
                                  <div className="w-full bg-gray-700 rounded-full h-2">
                                    <div
                                      className="bg-cyan-500 h-2 rounded-full"
                                      style={{ width: `${update.progressPercentage}%` }}
                                    ></div>
                                  </div>
                                  <span className="text-xs text-gray-400">{update.progressPercentage}%</span>
                                </div>
                              )}
                            </div>
                          ))
                        ) : (
                          <div className="text-center py-8 text-gray-400">
                            No updates sent yet
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            ) : (
              <Card className="bg-gray-900/80 backdrop-blur-sm border-gray-700">
                <CardContent className="py-16 text-center">
                  <div className="text-gray-400 mb-4">
                    <Users className="h-12 w-12 mx-auto opacity-50" />
                  </div>
                  <h3 className="text-xl font-medium text-white mb-2">Select a Project</h3>
                  <p className="text-gray-400">Choose a project from the left to start sending updates</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}