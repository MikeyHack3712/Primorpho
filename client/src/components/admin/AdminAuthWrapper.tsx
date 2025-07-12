import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import Neural3D from "@/components/ui/neural-3d";

interface AdminAuthWrapperProps {
  children: React.ReactNode;
}

export default function AdminAuthWrapper({ children }: AdminAuthWrapperProps) {
  const [, setLocation] = useLocation();
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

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
        
        setIsCheckingAuth(false);
      } catch (error) {
        console.error('Auth check failed:', error);
        localStorage.removeItem('adminToken');
        setLocation('/admin/login');
      }
    };

    checkAuth();
  }, [setLocation]);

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

  return <>{children}</>;
}