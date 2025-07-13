import { Link } from "wouter";
import { Globe, Mail, Phone, MapPin, ArrowUpRight, Zap } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative mt-20 pr-20">
      {/* Neural Grid Background */}
      <div className="absolute inset-0 bg-black"></div>
      <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_24%,rgba(6,182,212,0.03)_25%,rgba(6,182,212,0.03)_26%,transparent_27%,transparent_74%,rgba(6,182,212,0.03)_75%,rgba(6,182,212,0.03)_76%,transparent_77%,transparent),linear-gradient(rgba(6,182,212,0.03)_24%,transparent_25%,transparent_26%,rgba(6,182,212,0.03)_27%,rgba(6,182,212,0.03)_74%,transparent_75%,transparent_76%,rgba(6,182,212,0.03)_77%,rgba(6,182,212,0.03))] bg-[size:24px_24px]"></div>
      
      {/* Top Border with Glow */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent"></div>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent blur-sm"></div>
      
      {/* Animated Scanner Line */}
      <div className="absolute top-0 left-0 right-0 h-full overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-cyan-400/30 via-transparent to-transparent animate-[scan_4s_ease-in-out_infinite]"></div>
      </div>

      <div className="relative z-10 py-8 md:py-12 px-4">
        <div className="max-w-7xl mx-auto">
          
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6 md:mb-8">
            
            {/* Company Info */}
            <div className="lg:col-span-1">
              <div className="backdrop-blur-sm bg-gray-900/30 rounded-lg p-6 border border-gray-700/50 hover:border-cyan-400/30 transition-all duration-300">
                <div className="text-2xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-purple-300 font-cyber-clean">
                  PRIMORPHO
                </div>
                <p className="text-gray-300 mb-3 md:mb-4 text-sm leading-relaxed break-words">
                  <span className="text-cyan-400 font-semibold">Professional web development</span> that transforms businesses. 
                  Custom solutions designed for growth and measurable results.
                </p>
                
                {/* Contact Info */}
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-gray-400">
                    <Mail className="w-3 h-3 text-cyan-400" />
                    <span>info@primorpho.com</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-400">
                    <Globe className="w-3 h-3 text-purple-400" />
                    <span>primorpho.com</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Services */}
            <div>
              <h3 className="font-semibold mb-4 text-cyan-400 flex items-center gap-2">
                <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
                SERVICES
              </h3>
              <ul className="space-y-3">
                <li>
                  <Link href="/services" className="group flex items-center justify-between text-gray-300 hover:text-cyan-400 transition-all duration-300 text-sm">
                    <span>Website Design</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="group flex items-center justify-between text-gray-300 hover:text-cyan-400 transition-all duration-300 text-sm">
                    <span>Full Development</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
                <li>
                  <Link href="/pricing" className="group flex items-center justify-between text-gray-300 hover:text-cyan-400 transition-all duration-300 text-sm">
                    <span>Pricing Plans</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
                <li>
                  <Link href="/portal/login" className="group flex items-center justify-between text-gray-300 hover:text-purple-400 transition-all duration-300 text-sm">
                    <span>Client Portal</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
                <li>
                  <Link href="/custom-quote" className="group flex items-center justify-between text-gray-300 hover:text-cyan-400 transition-all duration-300 text-sm">
                    <span>Custom Quote Builder</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h3 className="font-semibold mb-4 text-purple-400 flex items-center gap-2">
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
                COMPANY
              </h3>
              <ul className="space-y-3">
                <li>
                  <Link href="/about" className="group flex items-center justify-between text-gray-300 hover:text-cyan-400 transition-all duration-300 text-sm">
                    <span>About Primorpho</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
                <li>
                  <Link href="/portfolio" className="group flex items-center justify-between text-gray-300 hover:text-cyan-400 transition-all duration-300 text-sm">
                    <span>Our Work</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
                <li>
                  <Link href="/process" className="group flex items-center justify-between text-gray-300 hover:text-cyan-400 transition-all duration-300 text-sm">
                    <span>Our Process</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
                <li>
                  <Link href="/testimonials" className="group flex items-center justify-between text-gray-300 hover:text-cyan-400 transition-all duration-300 text-sm">
                    <span>Client Stories</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              </ul>
            </div>

            {/* Get Started */}
            <div>
              <h3 className="font-semibold mb-4 text-yellow-400 flex items-center gap-2">
                <Zap className="w-3 h-3 animate-pulse" />
                GET STARTED
              </h3>
              <ul className="space-y-3">
                <li>
                  <Link href="/contact" className="group flex items-center justify-between text-gray-300 hover:text-cyan-400 transition-all duration-300 text-sm">
                    <span>Free Consultation</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
                <li>
                  <Link href="/book-consultation" className="group flex items-center justify-between text-gray-300 hover:text-cyan-400 transition-all duration-300 text-sm">
                    <span>Schedule Meeting</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
                <li>
                  <Link href="/tools" className="group flex items-center justify-between text-gray-300 hover:text-cyan-400 transition-all duration-300 text-sm">
                    <span>Free Website Audit</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="group flex items-center justify-between text-gray-300 hover:text-cyan-400 transition-all duration-300 text-sm">
                    <span>Start Your Project</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Divider with Glow Effect */}
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-700/50"></div>
            </div>
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-cyan-400/20 blur-sm"></div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex flex-col md:flex-row items-center gap-4 text-sm">
              <div className="text-gray-400 font-cyber">
                &copy; 2025 PRIMORPHO. ALL RIGHTS RESERVED.
              </div>
              <div className="flex items-center gap-4 text-xs">
                <Link href="/privacy-policy" className="text-gray-500 hover:text-cyan-400 transition-colors">
                  Privacy Policy
                </Link>
                <span className="text-gray-600">•</span>
                <Link href="/terms-of-service" className="text-gray-500 hover:text-cyan-400 transition-colors">
                  Terms of Service
                </Link>
              </div>
            </div>
            
            <div className="flex items-center gap-2 text-sm">
              <span className="text-gray-500">Powered by</span>
              <div className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 font-semibold">
                PRIMORPHO
              </div>
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}