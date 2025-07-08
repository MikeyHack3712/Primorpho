import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X, Zap } from "lucide-react";

export default function Navigation() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { href: "/home", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/portfolio", label: "Portfolio" },
    { href: "/mood-board", label: "Vision Board", special: true },
    { href: "/tools", label: "Website Audit", special: true },
    { href: "/contact", label: "Contact" }
  ];

  const isActive = (href: string) => {
    if (href === "/home") return location === "/home";
    return location.startsWith(href);
  };

  return (
    <>
      {/* Logo - Fixed top left */}
      <div className="fixed top-6 left-6 z-50">
        <Link href="/">
          <div className="text-lg md:text-2xl font-bold tracking-wider transition-colors duration-300 font-cyber-clean hover:text-cyan-200">
            PRIMORPHO
          </div>
        </Link>
      </div>

      {/* Right Sidebar Navigation - Desktop */}
      <nav className="fixed top-0 right-0 h-full w-20 md:w-64 z-40 backdrop-blur-xl bg-black/90 border-l border-gray-800/30 hidden md:flex flex-col items-center md:items-start justify-center">
        <div className="flex flex-col space-y-1 md:space-y-2 px-2 md:px-6">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              <div
                className={`relative px-3 md:px-4 py-3 md:py-3 rounded-md text-sm font-medium tracking-wide transition-all duration-300 group w-full text-center md:text-left ${
                  isActive(item.href) 
                    ? "text-cyan-300 bg-cyan-300/10 border border-cyan-300/30" 
                    : item.special 
                      ? "text-yellow-300 hover:text-yellow-200 hover:bg-yellow-300/10" 
                      : "text-gray-400 hover:text-gray-200 hover:bg-gray-300/10"
                }`}
              >
                <span className="relative flex items-center justify-center md:justify-start">
                  {item.special && <Zap className="w-4 h-4 md:mr-2 opacity-70" />}
                  <span className="hidden md:inline">{item.label}</span>
                </span>
                {!isActive(item.href) && (
                  <div className="absolute left-1 md:left-1/2 bottom-1 w-0 h-px bg-cyan-300/60 transition-all duration-300 group-hover:w-3/4 md:group-hover:left-1/8"></div>
                )}
              </div>
            </Link>
          ))}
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
            className="text-gray-400 hover:text-gray-200 p-2 backdrop-blur-sm bg-black/50 border border-gray-800/30"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile slide-in menu */}
        {isOpen && (
          <div className="fixed inset-0 z-40">
            <div className="absolute inset-0 bg-black/80" onClick={() => setIsOpen(false)} />
            <div className="absolute top-0 right-0 h-full w-64 backdrop-blur-xl bg-black/95 border-l border-gray-800/30 flex flex-col justify-center">
              <div className="px-6 space-y-2">
                {navItems.map((item) => (
                  <Link key={item.href} href={item.href}>
                    <div
                      className={`block px-4 py-3 rounded-md text-base font-medium transition-colors duration-300 ${
                        isActive(item.href)
                          ? "text-cyan-300 bg-cyan-300/10"
                          : item.special
                            ? "text-yellow-300 hover:text-yellow-200 hover:bg-yellow-300/10"
                            : "text-gray-400 hover:text-gray-200 hover:bg-gray-300/10"
                      }`}
                      onClick={() => setIsOpen(false)}
                    >
                      <span className="flex items-center">
                        {item.special && <Zap className="w-4 h-4 mr-2 opacity-70" />}
                        {item.label}
                      </span>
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