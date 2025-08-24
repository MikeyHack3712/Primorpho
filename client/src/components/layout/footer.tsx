import { Link } from "wouter";
import { ArrowUpRight, ExternalLink, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative mt-20 md:pr-20 bg-gradient-to-b from-gray-900/50 to-black/80 backdrop-blur-xl">
      {/* Subtle Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_49%,rgba(6,182,212,0.02)_50%,rgba(6,182,212,0.02)_51%,transparent_52%),linear-gradient(rgba(6,182,212,0.02)_49%,transparent_50%,transparent_51%,rgba(6,182,212,0.02)_52%)] bg-[size:40px_40px] opacity-30"></div>
      
      {/* Top Border with Refined Glow */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent"></div>
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-400/10 to-transparent blur-sm"></div>

      <div className="relative z-10 py-12 md:py-16 px-6 md:px-8 lg:px-12">
        <div className="max-w-6xl mx-auto">
          
          {/* Main Header Section */}
          <div className="text-center mb-12 md:mb-16">
            <div className="text-4xl md:text-5xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-white to-purple-300 tracking-wide">
              PRIMORPHO
            </div>
            <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              Professional web development that transforms businesses through custom solutions.
            </p>
          </div>

          {/* Main Footer Links - Clean Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-12 md:mb-16">
            
            {/* Services */}
            <div className="space-y-4">
              <h3 className="text-cyan-400 font-semibold text-sm tracking-wider uppercase">
                Services
              </h3>
              <ul className="space-y-3">
                <li>
                  <Link href="/services" className="group text-gray-300 hover:text-white transition-colors duration-200 text-sm flex items-center gap-2">
                    <span>Website Design</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="group text-gray-300 hover:text-white transition-colors duration-200 text-sm flex items-center gap-2">
                    <span>Full Development</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
                <li>
                  <Link href="/portfolio" className="group text-gray-300 hover:text-white transition-colors duration-200 text-sm flex items-center gap-2">
                    <span>Portfolio</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              </ul>
            </div>

            {/* Company */}
            <div className="space-y-4">
              <h3 className="text-purple-400 font-semibold text-sm tracking-wider uppercase">
                Company
              </h3>
              <ul className="space-y-3">
                <li>
                  <Link href="/about" className="group text-gray-300 hover:text-white transition-colors duration-200 text-sm flex items-center gap-2">
                    <span>About</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
                <li>
                  <Link href="/process" className="group text-gray-300 hover:text-white transition-colors duration-200 text-sm flex items-center gap-2">
                    <span>Process</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
                <li>
                  <Link href="/testimonials" className="group text-gray-300 hover:text-white transition-colors duration-200 text-sm flex items-center gap-2">
                    <span>Testimonials</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              </ul>
            </div>

            {/* Support */}
            <div className="space-y-4">
              <h3 className="text-yellow-400 font-semibold text-sm tracking-wider uppercase">
                Support
              </h3>
              <ul className="space-y-3">
                <li>
                  <Link href="/contact" className="group text-gray-300 hover:text-white transition-colors duration-200 text-sm flex items-center gap-2">
                    <span>Contact</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
                <li>
                  <Link href="/tools" className="group text-gray-300 hover:text-white transition-colors duration-200 text-sm flex items-center gap-2">
                    <span>Free Audit</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
                <li>
                  <Link href="/portal/login" className="group text-gray-300 hover:text-white transition-colors duration-200 text-sm flex items-center gap-2">
                    <span>Client Portal</span>
                    <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              </ul>
            </div>

            {/* Connect */}
            <div className="space-y-4">
              <h3 className="text-green-400 font-semibold text-sm tracking-wider uppercase">
                Connect
              </h3>
              <ul className="space-y-3">
                <li>
                  <Link href="/book-consultation" className="group text-gray-300 hover:text-white transition-colors duration-200 text-sm flex items-center gap-2">
                    <span>Book Call</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
                <li>
                  <a href="mailto:info@primorpho.com" className="group text-gray-300 hover:text-white transition-colors duration-200 text-sm flex items-center gap-2">
                    <Mail className="w-3 h-3" />
                    <span>Email Us</span>
                  </a>
                </li>
                <li>
                  <Link href="/client-intake" className="group text-gray-300 hover:text-white transition-colors duration-200 text-sm flex items-center gap-2">
                    <span>Start Project</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Elegant Divider */}
          <div className="relative mb-8">
            <div className="h-px bg-gradient-to-r from-transparent via-gray-700/50 to-transparent"></div>
            <div className="absolute inset-0 h-px bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent blur-sm"></div>
          </div>

          {/* Bottom Section - Clean & Minimal */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-sm">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="text-gray-400 tracking-wide">
                © 2025 PRIMORPHO. All rights reserved.
              </div>
              <div className="flex items-center gap-6">
                <Link href="/privacy-policy" className="text-gray-500 hover:text-cyan-400 transition-colors duration-200">
                  Privacy
                </Link>
                <Link href="/terms-of-service" className="text-gray-500 hover:text-cyan-400 transition-colors duration-200">
                  Terms
                </Link>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="text-gray-500">Built with excellence</div>
              <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}