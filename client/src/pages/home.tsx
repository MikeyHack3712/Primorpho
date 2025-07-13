import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { ArrowRight, Clock, CheckCircle, Zap } from "lucide-react";
import Neural3DOptimized from "@/components/ui/neural-3d-optimized";


export default function Home() {
  return (
    <div className="min-h-screen bg-background neural-bg relative md:pr-20">
      <Neural3DOptimized />
      {/* Hero Section */}
      <section className="relative pt-20 md:pt-24 pb-8 md:pb-16 px-6 md:px-4">
        <div className="max-w-7xl mx-auto text-center relative">

          
          <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold mb-6 md:mb-8 leading-tight page-title px-2">
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-purple-300 to-yellow-300 animate-gradient">
              CUSTOM WEBSITES
            </span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-purple-300 to-yellow-300 animate-gradient">
              THAT WORK
            </span>
          </h1>
          
          <div className="max-w-4xl mx-auto mb-6 md:mb-8 px-4">
            <p className="text-xl md:text-2xl text-cyan-200 font-medium mb-4 leading-relaxed">
              Professional web design & development for growing businesses
            </p>
            <p className="text-base md:text-lg text-readable leading-relaxed">
              We create <span className="text-cyan-300 font-semibold">fast, stunning websites</span> that showcase your expertise and convert visitors into customers. No templates, no gimmicks — just handcrafted code tailored to your business.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center mb-8 md:mb-12 px-2 md:px-4">
            <Button 
              size="lg" 
              className="relative bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border-2 border-cyan-400/50 text-white hover:border-cyan-400/80 hover:shadow-[0_0_30px_rgba(103,232,249,0.4)] px-8 md:px-12 py-4 md:py-6 text-lg md:text-xl font-bold tracking-wide transition-all duration-300 group overflow-hidden w-full sm:w-auto"
              asChild
            >
              <Link href="/contact">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/10 via-cyan-300/20 to-purple-400/10 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                <span className="relative z-10">REQUEST FREE QUOTE</span>
                <ArrowRight className="w-5 md:w-6 h-5 md:h-6 ml-3 relative z-10 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="relative border-2 border-purple-400/50 text-purple-300 hover:bg-purple-400/10 hover:border-purple-400/80 px-8 md:px-12 py-4 md:py-6 text-lg md:text-xl font-semibold tracking-wide transition-all duration-300 w-full sm:w-auto"
              asChild
            >
              <Link href="/portfolio">
                <span>VIEW OUR WORK</span>
              </Link>
            </Button>
          </div>

          {/* System Status Dashboard */}
          <div className="backdrop-blur-sm bg-gray-900/30 border border-gray-700/30 rounded-lg p-4 md:p-6 max-w-5xl mx-auto">
            <div className="flex items-center justify-center mb-4 md:mb-8">
              <div className="flex items-center space-x-2 md:space-x-3">
                <div className="w-2 h-2 bg-green-400 rounded-full opacity-80"></div>
                <span className="text-green-400 text-xs md:text-sm tracking-wide opacity-90">SYSTEM STATUS: OPERATIONAL</span>
              </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
              <div className="text-center">
                <Clock className="w-6 md:w-8 h-6 md:h-8 text-yellow-300 mx-auto mb-3 md:mb-4 opacity-80" />
                <div className="text-2xl md:text-3xl font-bold text-yellow-300 mb-1 md:mb-2">7+</div>
                <div className="text-yellow-300/70 text-xs md:text-sm tracking-wide mb-1">YEARS</div>
                <div className="text-yellow-300/50 text-xs">EXPERIENCE</div>
              </div>
              
              <div className="text-center">
                <CheckCircle className="w-6 md:w-8 h-6 md:h-8 text-green-300 mx-auto mb-3 md:mb-4 opacity-80" />
                <div className="text-2xl md:text-3xl font-bold text-green-300 mb-1 md:mb-2">100%</div>
                <div className="text-green-300/70 text-xs md:text-sm tracking-wide mb-1">SATISFACTION</div>
                <div className="text-green-300/50 text-xs">GUARANTEED</div>
              </div>
              
              <div className="text-center">
                <Zap className="w-6 md:w-8 h-6 md:h-8 text-purple-300 mx-auto mb-3 md:mb-4 opacity-80" />
                <div className="text-2xl md:text-3xl font-bold text-purple-300 mb-1 md:mb-2">2-4</div>
                <div className="text-purple-300/70 text-xs md:text-sm tracking-wide mb-1">WEEKS</div>
                <div className="text-purple-400/60 font-cyber text-xs">DELIVERY</div>
              </div>
            </div>
          </div>
        </div>
      </section>



      {/* AI Assistant Notice */}
      <section className="py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="backdrop-blur-sm bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-400/30 rounded-lg p-4">
            <div className="flex items-center justify-center gap-3 text-center">
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
              <div>
                <p className="text-white text-sm font-semibold">💬 Questions? Our AI assistant is here to help 24/7</p>
                <p className="text-gray-400 text-xs mt-1">Get instant answers about services, pricing, or project details</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-12 md:py-16 px-4 relative overflow-hidden">
        <div className="max-w-5xl mx-auto text-center relative">
          <div className="glass-card p-8 md:p-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 md:mb-8 font-cyber text-cyan-400 text-heading">
              SMART INVESTMENT IN YOUR SUCCESS
            </h2>
            <p className="text-lg md:text-xl mb-8 md:mb-12 text-readable max-w-3xl mx-auto">
              Your website becomes your best salesperson - working 24/7 to tell your story, showcase your expertise, and convert visitors into customers. <span className="text-yellow-300">Automated credibility</span>, <span className="text-purple-300">always-on sales</span>, and <span className="text-cyan-300">hands-free growth</span>.
            </p>
            <div className="flex flex-col lg:flex-row gap-8 justify-center">
              <Button 
                size="lg" 
                className="cyber-button bg-cyan-400/20 border-cyan-400 text-cyan-400 hover:bg-cyan-400/30 font-cyber px-12 py-6 text-lg"
                asChild
              >
                <Link href="/contact">
                  GET STARTED
                </Link>
              </Button>
              <Button 
                size="lg" 
                className="cyber-button bg-yellow-400/20 border-yellow-400 text-yellow-400 hover:bg-yellow-400/30 font-cyber px-12 py-6 text-lg"
                asChild
              >
                <Link href="/tools">
                  WEBSITE ANALYSIS
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}