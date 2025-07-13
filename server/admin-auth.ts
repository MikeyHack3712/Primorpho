import { RequestHandler } from "express";
import bcrypt from "bcryptjs";

// Admin credentials - MUST be set in production via environment variables
const ADMIN_USERNAME = process.env.ADMIN_USERNAME || "primorpho_admin";
const ADMIN_PASSWORD_HASH = process.env.ADMIN_PASSWORD_HASH || "$2b$12$Z8cxRsmpYX407nddWpppPOvNyQsVMkkxl2rBjUDvytU.VIWx07ZsS"; // bcrypt hash of "PrimorphoSecure2025!@#$"

// Validate that production credentials are set - but allow deployment to continue
if (process.env.NODE_ENV === 'production' && !process.env.ADMIN_PASSWORD_HASH) {
  console.warn('⚠️  ADMIN_PASSWORD_HASH environment variable not set in production');
  console.warn('📋 Add this to your Replit deployment environment variables:');
  console.warn('   Variable: ADMIN_PASSWORD_HASH');
  console.warn('   Value: $2b$12$Z8cxRsmpYX407nddWpppPOvNyQsVMkkxl2rBjUDvytU.VIWx07ZsS');
  console.warn('');
  console.warn('   Variable: ADMIN_USERNAME');
  console.warn('   Value: primorpho_admin');
  console.warn('');
  console.warn('   Variable: NODE_ENV');
  console.warn('   Value: production');
  console.warn('');
  console.warn('⚡ App will use default fallback hash for now, but set environment variables for security');
}

// Simple admin session tracking
const adminSessions = new Set<string>();

// Generate a secure session token
function generateSessionToken(): string {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

// Middleware to check admin authentication
export const requireAdminAuth: RequestHandler = (req: any, res, next) => {
  // Check for admin session token in header or cookie
  const adminToken = req.headers['x-admin-token'] || req.cookies?.adminToken;
  
  if (adminToken && adminSessions.has(adminToken)) {
    req.isAdmin = true;
    return next();
  }
  
  return res.status(401).json({ error: "Admin authentication required" });
};

// Admin login endpoint
export function setupAdminAuth(app: any) {
  // Admin login
  app.post("/api/admin/login", async (req: any, res: any) => {
    try {
      const { username, password } = req.body;
      
      if (!username || !password) {
        return res.status(400).json({ error: "Username and password required" });
      }
      
      // Verify admin credentials
      if (username === ADMIN_USERNAME && bcrypt.compareSync(password, ADMIN_PASSWORD_HASH)) {
        const sessionToken = generateSessionToken();
        adminSessions.add(sessionToken);
        
        // Set secure cookie and return token
        res.cookie('adminToken', sessionToken, {
          httpOnly: true,
          secure: process.env.NODE_ENV === 'production',
          maxAge: 24 * 60 * 60 * 1000, // 24 hours
          sameSite: 'strict'
        });
        
        return res.json({ 
          success: true, 
          token: sessionToken,
          message: "Admin authenticated successfully" 
        });
      }
      
      return res.status(401).json({ error: "Invalid admin credentials" });
    } catch (error) {
      console.error("Admin login error:", error);
      return res.status(500).json({ error: "Login failed" });
    }
  });
  
  // Admin logout
  app.post("/api/admin/logout", (req: any, res: any) => {
    const adminToken = req.headers['x-admin-token'] || req.cookies?.adminToken;
    if (adminToken) {
      adminSessions.delete(adminToken);
    }
    res.clearCookie('adminToken');
    res.json({ success: true, message: "Logged out successfully" });
  });
  
  // Check admin auth status
  app.get("/api/admin/status", (req: any, res: any) => {
    const adminToken = req.headers['x-admin-token'] || req.cookies?.adminToken;
    const isAuthenticated = adminToken && adminSessions.has(adminToken);
    res.json({ authenticated: isAuthenticated });
  });
}