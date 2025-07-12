import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import Neural3D from "@/components/ui/neural-3d";
import { 
  Mail, 
  Phone, 
  Eye, 
  Rocket, 
  Calendar, 
  User, 
  Building, 
  Package, 
  MessageSquare,
  Clock,
  AlertTriangle,
  CheckCircle,
  Search,
  Palette
} from "lucide-react";

interface ContactSubmission {
  id: number;
  name: string;
  email: string;
  business?: string;
  phone?: string;
  package?: string;
  details?: string;
  isAuditRequest: boolean;
  websiteUrl?: string;
  priority: string;
  status: string;
  createdAt: string;
}

interface SlotReservation {
  id: number;
  name: string;
  email: string;
  business?: string;
  phone?: string;
  package: string;
  preferredSlot: string;
  projectDetails?: string;
  budget?: string;
  timeline?: string;
  status: string;
  createdAt: string;
}

interface AuditResult {
  id: number;
  websiteUrl: string;
  performanceScore: number;
  seoScore: number;
  securityScore: number;
  mobileScore: number;
  accessibilityScore: number;
  createdAt: string;
}

interface MoodBoard {
  id: number;
  projectName: string;
  projectType: string;
  targetAudience: string;
  businessGoals: string;
  brandPersonality: string[];
  colorPreferences: string[];
  stylePreferences: string[];
  inspirationDescription?: string;
  generatedBoard?: any;
  clientEmail?: string;
  status: string;
  createdAt: string;
}

export default function Admin() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  // Check admin authentication status
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const adminToken = localStorage.getItem('adminToken');
        if (!adminToken) {
          setLocation('/admin/login');
          return;
        }

        const response = await fetch('/api/admin/status', {
          headers: {
            'X-Admin-Token': adminToken
          }
        });
        
        const data = await response.json();
        if (!data.authenticated) {
          localStorage.removeItem('adminToken');
          setLocation('/admin/login');
          return;
        }
        
        setIsAuthenticated(true);
        setIsCheckingAuth(false);
      } catch (error) {
        console.error('Auth check failed:', error);
        localStorage.removeItem('adminToken');
        setLocation('/admin/login');
      }
    };

    checkAuth();
  }, [setLocation]);

  // Fetch contact submissions
  const { data: submissions = [], isLoading: submissionsLoading, error: submissionsError } = useQuery({
    queryKey: ["/api/admin/submissions"],
    retry: false,
    enabled: isAuthenticated,
    queryFn: async () => {
      const adminToken = localStorage.getItem('adminToken');
      const response = await fetch('/api/admin/submissions', {
        headers: adminToken ? { 'X-Admin-Token': adminToken } : {}
      });
      if (!response.ok) throw new Error('Failed to fetch');
      return response.json();
    }
  });

  // Fetch slot reservations
  const { data: reservations = [], isLoading: reservationsLoading, error: reservationsError } = useQuery({
    queryKey: ["/api/admin/reservations"],
    retry: false,
    enabled: isAuthenticated,
    queryFn: async () => {
      const adminToken = localStorage.getItem('adminToken');
      const response = await fetch('/api/admin/reservations', {
        headers: adminToken ? { 'X-Admin-Token': adminToken } : {}
      });
      if (!response.ok) throw new Error('Failed to fetch');
      return response.json();
    }
  });

  // Fetch audit results
  const { data: audits = [], isLoading: auditsLoading, error: auditsError } = useQuery({
    queryKey: ["/api/admin/audits"],
    retry: false,
    enabled: isAuthenticated,
    queryFn: async () => {
      const adminToken = localStorage.getItem('adminToken');
      const response = await fetch('/api/admin/audits', {
        headers: adminToken ? { 'X-Admin-Token': adminToken } : {}
      });
      if (!response.ok) throw new Error('Failed to fetch');
      return response.json();
    }
  });

  // Fetch mood boards
  const { data: moodBoards = [], isLoading: moodBoardsLoading, error: moodBoardsError } = useQuery({
    queryKey: ["/api/admin/mood-boards"],
    retry: false,
    enabled: isAuthenticated,
    queryFn: async () => {
      const adminToken = localStorage.getItem('adminToken');
      const response = await fetch('/api/admin/mood-boards', {
        headers: adminToken ? { 'X-Admin-Token': adminToken } : {}
      });
      if (!response.ok) throw new Error('Failed to fetch');
      return response.json();
    }
  });

  // Add logout functionality
  const handleLogout = async () => {
    try {
      await fetch('/api/admin/logout', { method: 'POST' });
      localStorage.removeItem('adminToken');
      setLocation('/admin/login');
    } catch (error) {
      console.error('Logout error:', error);
      localStorage.removeItem('adminToken');
      setLocation('/admin/login');
    }
  };

  // Show loading while checking authentication
  if (isCheckingAuth) {
    return (
      <div className="min-h-screen bg-background neural-bg relative pr-20">
        <Neural3D intensity="normal" />
        <div className="flex items-center justify-center min-h-screen">
          <Card className="backdrop-blur-sm bg-gray-900/50 border border-gray-700/30">
            <CardContent className="p-8">
              <div className="flex items-center space-x-4">
                <div className="animate-spin w-8 h-8 border-4 border-cyan-400 border-t-transparent rounded-full"></div>
                <p className="text-gray-200">Verifying admin access...</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Update submission status
  const updateSubmissionStatus = useMutation({
    mutationFn: async ({ id, status }: { id: number; status: string }) => {
      const response = await apiRequest("PATCH", `/api/admin/submission/${id}/status`, { status });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/submissions"] });
      toast({
        title: "Status Updated",
        description: "Submission status has been updated successfully.",
        className: "glass-card border-primary/30 text-white",
      });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Update Failed",
        description: error.message || "Failed to update status",
        variant: "destructive",
        className: "glass-card border-red-500/30 text-white",
      });
    },
  });

  // Update reservation status
  const updateReservationStatus = useMutation({
    mutationFn: async ({ id, status }: { id: number; status: string }) => {
      const response = await apiRequest("PATCH", `/api/admin/reservation/${id}/status`, { status });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/reservations"] });
      toast({
        title: "Status Updated",
        description: "Reservation status has been updated successfully.",
        className: "glass-card border-primary/30 text-white",
      });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Update Failed",
        description: error.message || "Failed to update status",
        variant: "destructive",
        className: "glass-card border-red-500/30 text-white",
      });
    },
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "new": return "bg-primary/20 text-primary border-primary/30";
      case "contacted": return "bg-yellow-400/20 text-yellow-400 border-yellow-400/30";
      case "in-progress": return "bg-purple-400/20 text-purple-400 border-purple-400/30";
      case "completed": return "bg-green-500/20 text-green-400 border-green-500/30";
      case "closed": return "bg-gray-500/20 text-gray-400 border-gray-500/30";
      default: return "bg-gray-500/20 text-gray-400 border-gray-500/30";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "bg-red-500/20 text-red-400 border-red-500/30";
      case "normal": return "bg-primary/20 text-primary border-primary/30";
      case "low": return "bg-gray-500/20 text-gray-400 border-gray-500/30";
      default: return "bg-primary/20 text-primary border-primary/30";
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const totalSubmissions = submissions.length;
  const totalReservations = reservations.length;
  const totalAudits = audits.length;
  const highPrioritySubmissions = submissions.filter((s: ContactSubmission) => s.priority === "high").length;

  return (
    <div className="min-h-screen bg-background neural-bg relative pr-20">
      <Neural3D intensity="normal" />
      {/* Hero Section */}
      <section className="pt-20 md:pt-24 pb-6 md:pb-12 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 md:mb-8 leading-tight page-title">
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-purple-300 to-yellow-300 animate-gradient">ADMIN.</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-purple-300 to-yellow-300 animate-gradient">CONTROL</span>
          </h1>
          
          <div className="max-w-3xl mx-auto backdrop-blur-sm bg-gray-900/30 border border-gray-700/30 rounded-lg p-6 md:p-8 mb-8">
            <p className="text-lg md:text-xl text-readable leading-relaxed">
              Quantum command center for monitoring submissions, reservations, and system analytics.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-4 justify-center">
            <Button 
              onClick={() => window.location.href = '/admin/dashboard'}
              className="bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500 text-white font-semibold px-8 py-3 rounded-lg text-lg"
            >
              🚀 Project Management Hub
            </Button>
            <Button 
              onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })}
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-semibold px-8 py-3 rounded-lg text-lg"
            >
              📊 Business Analytics
            </Button>
            <Button
              onClick={handleLogout}
              variant="outline"
              className="border-red-500/30 text-red-400 hover:bg-red-500/10 hover:border-red-400 px-8 py-3 rounded-lg text-lg"
            >
              🔒 Secure Logout
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Dashboard */}
      <section className="py-8 md:py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">
            <Card className="backdrop-blur-sm bg-gray-900/50 border border-cyan-500/30 hover:border-cyan-400/50 transition-all duration-300">
              <CardContent className="p-4 md:p-6 text-center">
                <div className="text-2xl md:text-3xl font-bold text-cyan-400 mb-1 md:mb-2">{totalSubmissions}</div>
                <div className="text-sm md:text-base font-medium text-gray-200 mb-1">TOTAL SUBMISSIONS</div>
                <div className="text-xs md:text-sm text-gray-400">All contact forms</div>
              </CardContent>
            </Card>

            <Card className="backdrop-blur-sm bg-gray-900/50 border border-yellow-500/30 hover:border-yellow-400/50 transition-all duration-300">
              <CardContent className="p-4 md:p-6 text-center">
                <div className="text-2xl md:text-3xl font-bold text-yellow-400 mb-1 md:mb-2">{totalReservations}</div>
                <div className="text-sm md:text-base font-medium text-gray-200 mb-1">SLOT RESERVATIONS</div>
                <div className="text-xs md:text-sm text-gray-400">Development slots</div>
              </CardContent>
            </Card>

            <Card className="backdrop-blur-sm bg-gray-900/50 border border-purple-500/30 hover:border-purple-400/50 transition-all duration-300">
              <CardContent className="p-4 md:p-6 text-center">
                <div className="text-2xl md:text-3xl font-bold text-purple-400 mb-1 md:mb-2">{totalAudits}</div>
                <div className="text-sm md:text-base font-medium text-gray-200 mb-1">AUDIT SCANS</div>
                <div className="text-xs md:text-sm text-gray-400">Website analyses</div>
              </CardContent>
            </Card>

            <Card className="backdrop-blur-sm bg-gray-900/50 border border-red-500/30 hover:border-red-400/50 transition-all duration-300">
              <CardContent className="p-4 md:p-6 text-center">
                <div className="text-2xl md:text-3xl font-bold text-red-400 mb-1 md:mb-2">{highPrioritySubmissions}</div>
                <div className="text-sm md:text-base font-medium text-gray-200 mb-1">HIGH PRIORITY</div>
                <div className="text-xs md:text-sm text-gray-400">Urgent requests</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Main Dashboard */}
      <section className="py-8 md:py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <Tabs defaultValue="submissions" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4 backdrop-blur-sm bg-gray-900/50 border border-gray-700/30 rounded-lg p-1">
              <TabsTrigger value="submissions" className="text-gray-300 hover:text-cyan-400 data-[state=active]:text-cyan-400 data-[state=active]:bg-gray-800/70 transition-all">
                SUBMISSIONS
              </TabsTrigger>
              <TabsTrigger value="reservations" className="text-gray-300 hover:text-cyan-400 data-[state=active]:text-cyan-400 data-[state=active]:bg-gray-800/70 transition-all">
                RESERVATIONS
              </TabsTrigger>
              <TabsTrigger value="audits" className="text-gray-300 hover:text-cyan-400 data-[state=active]:text-cyan-400 data-[state=active]:bg-gray-800/70 transition-all">
                AUDITS
              </TabsTrigger>
              <TabsTrigger value="moodboards" className="text-gray-300 hover:text-cyan-400 data-[state=active]:text-cyan-400 data-[state=active]:bg-gray-800/70 transition-all">
                MOOD BOARDS
              </TabsTrigger>
            </TabsList>

            {/* Contact Submissions */}
            <TabsContent value="submissions">
              <Card className="backdrop-blur-sm bg-gray-900/50 border border-gray-700/30">
                <CardHeader>
                  <CardTitle className="text-xl md:text-2xl font-bold text-cyan-400">
                    CONTACT SUBMISSIONS
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {submissionsLoading ? (
                    <div className="text-center py-8">
                      <div className="text-gray-200">Loading submissions...</div>
                    </div>
                  ) : submissions.length === 0 ? (
                    <div className="text-center py-8">
                      <MessageSquare className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                      <div className="text-gray-200">No submissions yet</div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {submissions.map((submission: ContactSubmission) => (
                        <Card key={submission.id} className="backdrop-blur-sm bg-gray-900/30 border border-gray-700/30 hover:border-gray-600/50 transition-all">
                          <CardContent className="p-6">
                            <div className="flex items-start justify-between mb-4">
                              <div className="flex-1">
                                <div className="flex items-center gap-4 mb-2">
                                  <h3 className="text-lg font-semibold text-cyan-400">{submission.name}</h3>
                                  <Badge className={getPriorityColor(submission.priority)}>
                                    {submission.priority.toUpperCase()}
                                  </Badge>
                                  <Badge className={getStatusColor(submission.status)}>
                                    {submission.status.toUpperCase().replace('-', ' ')}
                                  </Badge>
                                  {submission.isAuditRequest && (
                                    <Badge className="bg-yellow-400/20 text-yellow-400 border-yellow-400/30">
                                      AUDIT REQUEST
                                    </Badge>
                                  )}
                                </div>
                                
                                <div className="grid md:grid-cols-2 gap-4 mb-4">
                                  <div className="space-y-2">
                                    <div className="flex items-center gap-2">
                                      <Mail className="w-4 h-4 text-primary" />
                                      <span className="text-gray-200 text-sm">{submission.email}</span>
                                    </div>
                                    {submission.phone && (
                                      <div className="flex items-center gap-2">
                                        <Phone className="w-4 h-4 text-yellow-400" />
                                        <span className="text-gray-200 text-sm">{submission.phone}</span>
                                      </div>
                                    )}
                                    {submission.business && (
                                      <div className="flex items-center gap-2">
                                        <Building className="w-4 h-4 text-purple-400" />
                                        <span className="text-gray-200 text-sm">{submission.business}</span>
                                      </div>
                                    )}
                                  </div>
                                  
                                  <div className="space-y-2">
                                    {submission.package && (
                                      <div className="flex items-center gap-2">
                                        <Package className="w-4 h-4 text-primary" />
                                        <span className="text-gray-200 text-sm">{submission.package}</span>
                                      </div>
                                    )}
                                    {submission.websiteUrl && (
                                      <div className="flex items-center gap-2">
                                        <Search className="w-4 h-4 text-yellow-400" />
                                        <span className="white-highlight text-sm break-all">{submission.websiteUrl}</span>
                                      </div>
                                    )}
                                    <div className="flex items-center gap-2">
                                      <Clock className="w-4 h-4 text-purple-400" />
                                      <span className="white-highlight text-sm">{formatDate(submission.createdAt)}</span>
                                    </div>
                                  </div>
                                </div>

                                {submission.details && (
                                  <div className="glass-card p-4 rounded-lg mb-4">
                                    <h4 className="text-sm font-cyber text-yellow-400 mb-2">PROJECT DETAILS</h4>
                                    <p className="white-highlight text-sm">{submission.details}</p>
                                  </div>
                                )}
                              </div>
                            </div>

                            <div className="flex gap-2">
                              <Button
                                size="sm"
                                onClick={() => updateSubmissionStatus.mutate({ id: submission.id, status: "contacted" })}
                                disabled={updateSubmissionStatus.isPending}
                                className="cyber-button-hover bg-transparent border border-primary text-white hover:bg-primary/10"
                              >
                                <Mail className="w-4 h-4 mr-1" />
                                MARK CONTACTED
                              </Button>
                              <Button
                                size="sm"
                                onClick={() => updateSubmissionStatus.mutate({ id: submission.id, status: "in-progress" })}
                                disabled={updateSubmissionStatus.isPending}
                                className="cyber-button-hover bg-transparent border border-yellow-400 text-white hover:bg-yellow-400/10"
                              >
                                <Rocket className="w-4 h-4 mr-1" />
                                IN PROGRESS
                              </Button>
                              <Button
                                size="sm"
                                onClick={() => updateSubmissionStatus.mutate({ id: submission.id, status: "completed" })}
                                disabled={updateSubmissionStatus.isPending}
                                className="cyber-button-hover bg-transparent border border-green-500 text-white hover:bg-green-500/10"
                              >
                                <CheckCircle className="w-4 h-4 mr-1" />
                                COMPLETE
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Slot Reservations */}
            <TabsContent value="reservations">
              <Card className="glass-card border-primary/30">
                <CardHeader>
                  <CardTitle className="text-2xl font-cyber text-purple-400">
                    SLOT RESERVATIONS
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {reservationsLoading ? (
                    <div className="text-center py-8">
                      <div className="white-highlight">Loading reservations...</div>
                    </div>
                  ) : reservations.length === 0 ? (
                    <div className="text-center py-8">
                      <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                      <div className="white-highlight">No reservations yet</div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {reservations.map((reservation: SlotReservation) => (
                        <Card key={reservation.id} className="glass-card border-purple-400/30">
                          <CardContent className="p-6">
                            <div className="flex items-start justify-between mb-4">
                              <div className="flex-1">
                                <div className="flex items-center gap-4 mb-2">
                                  <h3 className="text-lg font-cyber white-highlight">{reservation.name}</h3>
                                  <Badge className={getStatusColor(reservation.status)}>
                                    {reservation.status.toUpperCase().replace('-', ' ')}
                                  </Badge>
                                  <Badge className="bg-purple-400/20 text-purple-400 border-purple-400/30">
                                    {reservation.preferredSlot.toUpperCase().replace('-', ' ')}
                                  </Badge>
                                </div>
                                
                                <div className="grid md:grid-cols-2 gap-4 mb-4">
                                  <div className="space-y-2">
                                    <div className="flex items-center gap-2">
                                      <Mail className="w-4 h-4 text-primary" />
                                      <span className="white-highlight text-sm">{reservation.email}</span>
                                    </div>
                                    {reservation.phone && (
                                      <div className="flex items-center gap-2">
                                        <Phone className="w-4 h-4 text-yellow-400" />
                                        <span className="white-highlight text-sm">{reservation.phone}</span>
                                      </div>
                                    )}
                                    {reservation.business && (
                                      <div className="flex items-center gap-2">
                                        <Building className="w-4 h-4 text-purple-400" />
                                        <span className="white-highlight text-sm">{reservation.business}</span>
                                      </div>
                                    )}
                                  </div>
                                  
                                  <div className="space-y-2">
                                    <div className="flex items-center gap-2">
                                      <Package className="w-4 h-4 text-primary" />
                                      <span className="white-highlight text-sm">{reservation.package}</span>
                                    </div>
                                    {reservation.budget && (
                                      <div className="flex items-center gap-2">
                                        <span className="w-4 h-4 text-yellow-400">$</span>
                                        <span className="white-highlight text-sm">{reservation.budget}</span>
                                      </div>
                                    )}
                                    <div className="flex items-center gap-2">
                                      <Clock className="w-4 h-4 text-purple-400" />
                                      <span className="white-highlight text-sm">{formatDate(reservation.createdAt)}</span>
                                    </div>
                                  </div>
                                </div>

                                {reservation.projectDetails && (
                                  <div className="glass-card p-4 rounded-lg mb-4">
                                    <h4 className="text-sm font-cyber text-yellow-400 mb-2">PROJECT DETAILS</h4>
                                    <p className="white-highlight text-sm">{reservation.projectDetails}</p>
                                  </div>
                                )}
                              </div>
                            </div>

                            <div className="flex gap-2">
                              <Button
                                size="sm"
                                onClick={() => updateReservationStatus.mutate({ id: reservation.id, status: "confirmed" })}
                                disabled={updateReservationStatus.isPending}
                                className="cyber-button-hover bg-transparent border border-primary text-white hover:bg-primary/10"
                              >
                                <CheckCircle className="w-4 h-4 mr-1" />
                                CONFIRM
                              </Button>
                              <Button
                                size="sm"
                                onClick={() => updateReservationStatus.mutate({ id: reservation.id, status: "in-progress" })}
                                disabled={updateReservationStatus.isPending}
                                className="cyber-button-hover bg-transparent border border-yellow-400 text-white hover:bg-yellow-400/10"
                              >
                                <Rocket className="w-4 h-4 mr-1" />
                                START PROJECT
                              </Button>
                              <Button
                                size="sm"
                                onClick={() => updateReservationStatus.mutate({ id: reservation.id, status: "completed" })}
                                disabled={updateReservationStatus.isPending}
                                className="cyber-button-hover bg-transparent border border-green-500 text-white hover:bg-green-500/10"
                              >
                                <CheckCircle className="w-4 h-4 mr-1" />
                                DELIVERED
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Audit Results */}
            <TabsContent value="audits">
              <Card className="glass-card border-primary/30">
                <CardHeader>
                  <CardTitle className="text-2xl font-cyber text-yellow-400">
                    WEBSITE AUDITS
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {auditsLoading ? (
                    <div className="text-center py-8">
                      <div className="white-highlight">Loading audit results...</div>
                    </div>
                  ) : audits.length === 0 ? (
                    <div className="text-center py-8">
                      <Search className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                      <div className="white-highlight">No audit results yet</div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {audits.map((audit: AuditResult) => (
                        <Card key={audit.id} className="glass-card border-yellow-400/30">
                          <CardContent className="p-6">
                            <div className="flex items-start justify-between mb-4">
                              <div className="flex-1">
                                <div className="flex items-center gap-4 mb-4">
                                  <h3 className="text-lg font-cyber white-highlight break-all">{audit.websiteUrl}</h3>
                                  <Badge className="bg-yellow-400/20 text-yellow-400 border-yellow-400/30">
                                    ANALYZED
                                  </Badge>
                                </div>
                                
                                <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-4">
                                  <div className="text-center glass-card p-4 rounded-lg">
                                    <div className="text-2xl font-cyber text-primary mb-1">{audit.performanceScore}%</div>
                                    <div className="text-xs white-highlight">PERFORMANCE</div>
                                  </div>
                                  <div className="text-center glass-card p-4 rounded-lg">
                                    <div className="text-2xl font-cyber text-yellow-400 mb-1">{audit.seoScore}%</div>
                                    <div className="text-xs white-highlight">SEO</div>
                                  </div>
                                  <div className="text-center glass-card p-4 rounded-lg">
                                    <div className="text-2xl font-cyber text-purple-400 mb-1">{audit.securityScore}%</div>
                                    <div className="text-xs white-highlight">SECURITY</div>
                                  </div>
                                  <div className="text-center glass-card p-4 rounded-lg">
                                    <div className="text-2xl font-cyber text-primary mb-1">{audit.mobileScore}%</div>
                                    <div className="text-xs white-highlight">MOBILE</div>
                                  </div>
                                  <div className="text-center glass-card p-4 rounded-lg">
                                    <div className="text-2xl font-cyber text-yellow-400 mb-1">{audit.accessibilityScore}%</div>
                                    <div className="text-xs white-highlight">ACCESSIBILITY</div>
                                  </div>
                                </div>

                                <div className="flex items-center gap-2">
                                  <Clock className="w-4 h-4 text-purple-400" />
                                  <span className="white-highlight text-sm">{formatDate(audit.createdAt)}</span>
                                </div>
                              </div>
                            </div>

                            <div className="flex gap-2">
                              <Button
                                size="sm"
                                className="cyber-button-hover bg-transparent border border-primary text-white hover:bg-primary/10"
                              >
                                <Eye className="w-4 h-4 mr-1" />
                                VIEW DETAILS
                              </Button>
                              <Button
                                size="sm"
                                className="cyber-button-hover bg-transparent border border-yellow-400 text-white hover:bg-yellow-400/10"
                              >
                                <Mail className="w-4 h-4 mr-1" />
                                SEND REPORT
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Mood Boards Tab */}
            <TabsContent value="moodboards" className="space-y-6">
              <Card className="glass-card border-purple-400/30">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-purple-400">
                    <Palette className="w-6 h-6" />
                    MOOD BOARDS MANAGEMENT
                    <Badge className="bg-purple-400/20 text-purple-400 border-purple-400/30">
                      {Array.isArray(moodBoards) ? moodBoards.length : 0} BOARDS
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {moodBoardsLoading ? (
                    <div className="text-center py-8">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-400 mx-auto"></div>
                      <p className="white-highlight mt-4">Loading mood boards...</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {Array.isArray(moodBoards) && moodBoards.map((board: MoodBoard) => (
                        <Card key={board.id} className="glass-card border-purple-400/30">
                          <CardContent className="p-6">
                            <div className="flex items-start justify-between mb-4">
                              <div className="flex-1">
                                <div className="flex items-center gap-4 mb-4">
                                  <h3 className="text-lg font-cyber white-highlight">{board.projectName}</h3>
                                  <Badge className="bg-purple-400/20 text-purple-400 border-purple-400/30">
                                    {board.status.toUpperCase()}
                                  </Badge>
                                  <Badge variant="outline" className="border-cyan-400/30 text-cyan-400">
                                    {board.projectType}
                                  </Badge>
                                </div>
                                
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                                  <div className="glass-card p-4 rounded-lg">
                                    <div className="text-sm text-gray-400 mb-1">Target Audience</div>
                                    <div className="white-highlight">{board.targetAudience}</div>
                                  </div>
                                  <div className="glass-card p-4 rounded-lg">
                                    <div className="text-sm text-gray-400 mb-1">Brand Personality</div>
                                    <div className="white-highlight">{board.brandPersonality.join(', ')}</div>
                                  </div>
                                  <div className="glass-card p-4 rounded-lg">
                                    <div className="text-sm text-gray-400 mb-1">Style Preferences</div>
                                    <div className="white-highlight">{board.stylePreferences.join(', ')}</div>
                                  </div>
                                </div>

                                <div className="mb-4">
                                  <div className="text-sm text-gray-400 mb-2">Business Goals</div>
                                  <p className="white-highlight text-sm">{board.businessGoals}</p>
                                </div>

                                <div className="flex items-center gap-2">
                                  <Clock className="w-4 h-4 text-purple-400" />
                                  <span className="white-highlight text-sm">{formatDate(board.createdAt)}</span>
                                  {board.clientEmail && (
                                    <>
                                      <Mail className="w-4 h-4 text-cyan-400 ml-4" />
                                      <span className="white-highlight text-sm">{board.clientEmail}</span>
                                    </>
                                  )}
                                </div>
                              </div>
                            </div>

                            <div className="flex gap-2">
                              <Button
                                size="sm"
                                className="cyber-button-hover bg-transparent border border-purple-400 text-white hover:bg-purple-400/10"
                              >
                                <Eye className="w-4 h-4 mr-1" />
                                VIEW BOARD
                              </Button>
                              <Button
                                size="sm"
                                className="cyber-button-hover bg-transparent border border-cyan-400 text-white hover:bg-cyan-400/10"
                              >
                                <Mail className="w-4 h-4 mr-1" />
                                SHARE WITH CLIENT
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </div>
  );
}
