import { useEffect, useState } from "react";

export default function PortalDebug() {
  const [debugInfo, setDebugInfo] = useState<any>({});

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem('portalToken');
      
      try {
        // Try session-based auth
        const sessionResponse = await fetch("/api/portal/me", {
          credentials: "include",
        });
        
        // Try token-based auth
        const tokenHeaders = token ? { 'Authorization': `Bearer ${token}` } : {};
        const tokenResponse = await fetch("/api/portal/me", {
          credentials: "include",
          headers: tokenHeaders
        });

        const sessionData = sessionResponse.ok ? await sessionResponse.json() : await sessionResponse.text();
        const tokenData = tokenResponse.ok ? await tokenResponse.json() : await tokenResponse.text();
        
        setDebugInfo({
          token: token ? 'Present' : 'Missing',
          tokenValue: token ? token.substring(0, 30) + '...' : 'None',
          sessionAuth: sessionResponse.status,
          tokenAuth: tokenResponse.status,
          sessionData: sessionData,
          tokenData: tokenData,
          userAgent: navigator.userAgent,
          location: window.location.href,
          referrer: document.referrer,
          inIframe: window !== window.parent,
          authHeaderSent: !!token,
          currentTime: new Date().toISOString(),
        });
      } catch (error) {
        setDebugInfo({
          error: error.message,
          token: token ? 'Present' : 'Missing',
          userAgent: navigator.userAgent,
          location: window.location.href,
          inIframe: window !== window.parent,
        });
      }
    };

    checkAuth();
  }, []);

  return (
    <div className="min-h-screen bg-gray-950 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-white mb-8">Portal Debug Information</h1>
        
        <div className="bg-gray-900/80 backdrop-blur-sm border border-gray-700 rounded-lg p-6">
          <pre className="text-cyan-400 text-sm whitespace-pre-wrap">
            {JSON.stringify(debugInfo, null, 2)}
          </pre>
        </div>

        <div className="mt-8 space-y-4">
          <button
            onClick={() => window.location.href = "/portal/login"}
            className="bg-cyan-600 hover:bg-cyan-700 text-white px-6 py-3 rounded-lg mr-4"
          >
            Go to Login
          </button>
          
          <button
            onClick={() => window.location.href = "/portal"}
            className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg mr-4"
          >
            Go to Dashboard
          </button>

          <button
            onClick={() => window.open("/portal", "_blank")}
            className="bg-yellow-600 hover:bg-yellow-700 text-white px-6 py-3 rounded-lg"
          >
            Open in New Tab
          </button>
        </div>
      </div>
    </div>
  );
}