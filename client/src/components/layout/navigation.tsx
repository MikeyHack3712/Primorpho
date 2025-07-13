import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X, Zap, Home, Package, Briefcase, GitBranch, User, MessageSquare, DollarSign, Shield, Star } from "lucide-react";

export default function Navigation() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [logoOpacity, setLogoOpacity] = useState(1);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // Scrolling down - fade out logo
        setLogoOpacity(Math.max(0, 1 - (currentScrollY - 100) / 200));
      } else if (currentScrollY < lastScrollY) {
        // Scrolling up - fade in logo
        setLogoOpacity(Math.min(1, 1 - (currentScrollY - 100) / 200));
      }
      
      // Always show logo at top of page
      if (currentScrollY <= 100) {
        setLogoOpacity(1);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const navItems = [
    { href: "/home", label: "Home", icon: Home },
    { href: "/portfolio", label: "Portfolio", icon: Briefcase },
    { href: "/services", label: "Services", icon: Package },
    { href: "/process", label: "Process", icon: GitBranch },
    { href: "/testimonials", label: "Testimonials", icon: Star },
    { href: "/pricing", label: "Pricing", icon: DollarSign },
    { href: "/about", label: "About", icon: User },
    { href: "/contact", label: "Contact", icon: MessageSquare },
    { href: "/portal/login", label: "Client Portal", icon: User, special: true }
  ];

  const isActive = (href: string) => {
    if (href === "/home") return location === "/home";
    return location.startsWith(href);
  };

  return (
    <>
      {/* Logo - Fixed top left with scroll-responsive opacity */}
      <div 
        className="fixed top-6 left-6 z-50 transition-opacity duration-500 ease-out"
        style={{ opacity: logoOpacity }}
      >
        <Link href="/">
          <div className="text-lg md:text-2xl font-bold tracking-wider transition-colors duration-300 font-cyber-clean hover:text-cyan-200">
            PRIMORPHO
          </div>
        </Link>
      </div>

      {/* Right Sidebar Navigation - Desktop */}
      <nav className="group fixed top-0 right-0 h-full w-20 hover:w-72 z-40 hidden md:flex flex-col items-center md:items-start justify-center transition-all duration-500 ease-in-out">
        {/* Sidebar Background with Neural Grid Effect */}
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900/95 via-black/98 to-gray-900/95 backdrop-blur-2xl"></div>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_24%,rgba(6,182,212,0.03)_25%,rgba(6,182,212,0.03)_26%,transparent_27%,transparent_74%,rgba(6,182,212,0.03)_75%,rgba(6,182,212,0.03)_76%,transparent_77%,transparent),linear-gradient(rgba(6,182,212,0.03)_24%,transparent_25%,transparent_26%,rgba(6,182,212,0.03)_27%,rgba(6,182,212,0.03)_74%,transparent_75%,transparent_76%,rgba(6,182,212,0.03)_77%,rgba(6,182,212,0.03))] bg-[size:24px_24px]"></div>
        <div className="absolute inset-y-0 left-0 w-px bg-gradient-to-b from-transparent via-cyan-400/20 to-transparent"></div>
        
        {/* Animated Scanner Line */}
        <div className="absolute inset-y-0 left-0 w-full overflow-hidden">
          <div className="absolute left-0 w-px h-20 bg-gradient-to-b from-transparent via-cyan-400/60 to-transparent animate-pulse"></div>
          <div className="absolute left-0 w-full h-px bg-gradient-to-r from-cyan-400/30 via-transparent to-transparent animate-[scan_3s_ease-in-out_infinite]"></div>
        </div>
        
        {/* Navigation Content */}
        <div className="relative z-10 flex flex-col space-y-2 px-3 group-hover:px-8 transition-all duration-500">
          {navItems.map((item, index) => (
            <Link key={item.href} href={item.href}>
              <div
                className={`nav-item relative overflow-hidden rounded-lg transition-all duration-500 hover:scale-105 ${
                  isActive(item.href) 
                    ? "bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-400/40 shadow-lg shadow-cyan-400/25 backdrop-blur-md" 
                    : item.special
                    ? "bg-gradient-to-r from-purple-500/10 to-cyan-500/10 border border-purple-400/30 hover:border-purple-400/50 hover:bg-gradient-to-r hover:from-purple-500/25 hover:to-cyan-500/25 hover:backdrop-blur-xl hover:shadow-lg hover:shadow-purple-500/20"
                    : "bg-gray-900/40 border border-gray-700/50 hover:border-gray-600/70 hover:bg-gray-800/80 hover:backdrop-blur-xl hover:shadow-lg hover:shadow-gray-500/10"
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Animated Background Gradient */}
                {isActive(item.href) && (
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/10 via-purple-400/10 to-cyan-400/10 animate-[gradient_3s_ease-in-out_infinite]"></div>
                )}
                
                {/* Content */}
                <div className="relative px-4 group-hover:px-6 py-4 group-hover:py-5 transition-all duration-500">
                  <div className="flex items-center justify-center group-hover:justify-start transition-all duration-500">
                    {/* Icon - Always visible */}
                    <div className="relative flex-shrink-0">
                      <item.icon className={`w-5 h-5 group-hover:mr-3 transition-all duration-500 ${
                        isActive(item.href) 
                          ? "text-cyan-400 drop-shadow-lg" 
                          : item.special
                          ? "text-purple-400 group-hover:text-purple-300"
                          : "text-gray-400 group-hover:text-gray-200"
                      }`} />
                      {isActive(item.href) && (
                        <div className="absolute inset-0 w-5 h-5 bg-cyan-400/20 rounded-full blur-sm animate-pulse"></div>
                      )}
                    </div>
                    
                    {/* Label - Only visible on hover */}
                    <span className={`opacity-0 group-hover:opacity-100 max-w-0 group-hover:max-w-xs overflow-hidden whitespace-nowrap font-medium tracking-wide transition-all duration-500 ${
                      isActive(item.href) 
                        ? "text-cyan-300 font-semibold" 
                        : item.special
                        ? "text-purple-300 group-hover:text-purple-100"
                        : "text-gray-300 group-hover:text-gray-100"
                    }`}>
                      {item.label}
                    </span>
                  </div>
                  
                  {/* Active Indicator */}
                  {isActive(item.href) && (
                    <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-1 h-8 bg-gradient-to-b from-cyan-400 to-purple-400 rounded-l-full shadow-lg shadow-cyan-400/50"></div>
                  )}
                  
                  {/* Hover Effect Line */}
                  {!isActive(item.href) && (
                    <div className="absolute bottom-0 left-0 w-0 h-px bg-gradient-to-r from-cyan-400 to-purple-400 transition-all duration-300 nav-item:hover:w-full"></div>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
        
        {/* Bottom Accent */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 w-12 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent"></div>
        
        {/* Expand Hint */}
        <div className="absolute top-1/2 right-2 transform -translate-y-1/2 opacity-30 group-hover:opacity-0 transition-opacity duration-300">
          <div className="w-1 h-8 bg-gradient-to-b from-cyan-400/40 to-purple-400/40 rounded-full animate-pulse"></div>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <div className="md:hidden">
        {/* Mobile menu button - fixed top right */}
        <div className="fixed top-6 right-6 z-50">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsOpen(!isOpen)}
            className="text-gray-400 hover:text-gray-200 p-2 bg-gray-900/50 border border-gray-700/50 hover:border-gray-600/70 hover:bg-gray-800/80 hover:backdrop-blur-xl hover:shadow-lg hover:shadow-gray-500/10 transition-all duration-300"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile slide-in menu */}
        {isOpen && (
          <div className="fixed inset-0 z-40">
            <div className="absolute inset-0 bg-black/90 backdrop-blur-sm" onClick={() => setIsOpen(false)} />
            <div className="absolute top-0 right-0 h-full w-80 flex flex-col justify-center">
              {/* Mobile Sidebar Background */}
              <div className="absolute inset-0 bg-gradient-to-b from-gray-900/98 via-black/99 to-gray-900/98 backdrop-blur-2xl"></div>
              <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_24%,rgba(6,182,212,0.03)_25%,rgba(6,182,212,0.03)_26%,transparent_27%,transparent_74%,rgba(6,182,212,0.03)_75%,rgba(6,182,212,0.03)_76%,transparent_77%,transparent),linear-gradient(rgba(6,182,212,0.03)_24%,transparent_25%,transparent_26%,rgba(6,182,212,0.03)_27%,rgba(6,182,212,0.03)_74%,transparent_75%,transparent_76%,rgba(6,182,212,0.03)_77%,rgba(6,182,212,0.03))] bg-[size:24px_24px]"></div>
              <div className="absolute inset-y-0 left-0 w-px bg-gradient-to-b from-transparent via-cyan-400/30 to-transparent"></div>
              
              {/* Navigation Content */}
              <div className="relative z-10 px-8 space-y-3">
                {navItems.map((item, index) => (
                  <Link key={item.href} href={item.href}>
                    <div
                      className={`group relative overflow-hidden rounded-lg transition-all duration-500 ${
                        isActive(item.href) 
                          ? "bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-400/40 shadow-lg shadow-cyan-400/25 backdrop-blur-md" 
                          : item.special
                          ? "bg-gradient-to-r from-purple-500/10 to-cyan-500/10 border border-purple-400/30 hover:border-purple-400/50 hover:bg-gradient-to-r hover:from-purple-500/25 hover:to-cyan-500/25 hover:backdrop-blur-xl hover:shadow-lg hover:shadow-purple-500/20"
                          : "bg-gray-900/50 border border-gray-700/50 hover:border-gray-600/70 hover:bg-gray-800/80 hover:backdrop-blur-xl hover:shadow-lg hover:shadow-gray-500/10"
                      }`}
                      style={{ animationDelay: `${index * 100}ms` }}
                      onClick={() => setIsOpen(false)}
                    >
                      {/* Content */}
                      <div className="relative px-6 py-4">
                        <div className="flex items-center">
                          {/* Icon */}
                          <div className="relative mr-4 flex-shrink-0">
                            <item.icon className={`w-5 h-5 transition-all duration-300 ${
                              isActive(item.href) 
                                ? "text-cyan-400 drop-shadow-lg" 
                                : "text-gray-400"
                            }`} />
                            {isActive(item.href) && (
                              <div className="absolute inset-0 w-5 h-5 bg-cyan-400/20 rounded-full blur-sm animate-pulse"></div>
                            )}
                          </div>
                          <span className={`font-medium tracking-wide text-lg transition-colors duration-300 ${
                            isActive(item.href) 
                              ? "text-cyan-300 font-semibold" 
                              : item.special 
                                ? "text-yellow-300" 
                                : "text-gray-300"
                          }`}>
                            {item.label}
                          </span>
                        </div>
                        
                        {/* Active Indicator */}
                        {isActive(item.href) && (
                          <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-1 h-8 bg-gradient-to-b from-cyan-400 to-purple-400 rounded-l-full shadow-lg shadow-cyan-400/50"></div>
                        )}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}