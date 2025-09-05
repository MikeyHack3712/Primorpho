import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { ArrowRight, Clock, CheckCircle, Zap, Users, Target, FileText, Star, CheckCircle2, Shield, Award } from "lucide-react";
import Neural3DOptimized from "@/components/ui/neural-3d-optimized";
import PersonalizedGreeting from "@/components/ui/personalized-greeting";
import tropiKreyolImage from "../assets/tropi-kreyol-flavors.svg";
import cyberpunkHeroImage from "@assets/generated_images/cyberpunk_neural_network_hero_0b40173d.png";
import cyberpunkWorkspaceImage from "@assets/generated_images/cyberpunk_digital_workspace_e8f4a64b.png";
import cyberpunkCircuitImage from "@assets/generated_images/cyberpunk_circuit_board_pattern_c9ea4559.png";


export default function Home() {
  return (
    <div className="min-h-screen bg-background neural-bg relative md:pr-20">
      <Neural3DOptimized />
      {/* Hero Section - Simplified with Background Image */}
      <section className="relative pt-20 md:pt-32 pb-16 md:pb-24 px-6 md:px-4 overflow-hidden">
        {/* Cyberpunk Hero Background */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{ backgroundImage: `url(${cyberpunkHeroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-gray-900/70 via-gray-900/50 to-gray-900/80"></div>
        </div>
        
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold mb-6 md:mb-8 leading-tight">
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-purple-300 to-yellow-300">
              CUSTOM WEBSITES
            </span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-purple-300 to-yellow-300">
              THAT WORK
            </span>
          </h1>
          
          <p className="text-lg md:text-2xl text-cyan-200 font-medium mb-8 md:mb-12 max-w-4xl mx-auto leading-relaxed">
            Professional web development that transforms businesses through custom solutions built to professional standards.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-2xl mx-auto">
            <Button 
              size="lg" 
              className="bg-cyan-500 hover:bg-cyan-600 text-black font-bold px-8 py-4 text-lg shadow-[0_0_30px_rgba(103,232,249,0.3)]"
              asChild
            >
              <Link href="/client-intake">
                Start Your Project
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="border-2 border-cyan-400/50 text-cyan-400 hover:bg-cyan-400/10 px-8 py-4 text-lg backdrop-blur-sm"
              asChild
            >
              <Link href="/portfolio">
                View Our Work
              </Link>
            </Button>
          </div>
        </div>
      </section>



      {/* What We Do - Simple Overview with Background */}
      <section className="py-16 md:py-24 px-6 relative">
        {/* Subtle Neural Grid Background */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 via-transparent to-purple-500/20"></div>
          <div 
            className="absolute inset-0"
            style={{
              backgroundImage: `
                linear-gradient(90deg, rgba(103,232,249,0.1) 1px, transparent 1px),
                linear-gradient(rgba(103,232,249,0.1) 1px, transparent 1px)
              `,
              backgroundSize: '60px 60px'
            }}
          ></div>
        </div>
        
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-purple-300">
                What We Do
              </span>
            </h2>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              We create custom websites and digital platforms that help businesses grow and succeed online.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="bg-gray-900/85 border-gray-700/50 backdrop-blur-md p-6 text-center hover:bg-gray-900/95 hover:border-cyan-400/30 transition-all duration-300 shadow-lg">
              <div className="w-12 h-12 bg-cyan-400/25 rounded-lg flex items-center justify-center mx-auto mb-4 border border-cyan-400/40 shadow-[0_0_15px_rgba(103,232,249,0.2)]">
                <svg viewBox="0 0 24 24" className="w-6 h-6 text-cyan-400" fill="none">
                  <rect x="2" y="3" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="2"/>
                  <path d="M8 21h8M12 17v4" stroke="currentColor" strokeWidth="2"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Custom Websites</h3>
              <p className="text-gray-400 text-sm">Tailored designs that reflect your brand and connect with your audience</p>
            </Card>

            <Card className="bg-gray-900/85 border-gray-700/50 backdrop-blur-md p-6 text-center hover:bg-gray-900/95 hover:border-purple-400/30 transition-all duration-300 shadow-lg">
              <div className="w-12 h-12 bg-purple-400/25 rounded-lg flex items-center justify-center mx-auto mb-4 border border-purple-400/40 shadow-[0_0_15px_rgba(168,85,247,0.2)]">
                <svg viewBox="0 0 24 24" className="w-6 h-6 text-purple-400" fill="none">
                  <path d="M12 2L2 7v10l10 5 10-5V7l-10-5z" stroke="currentColor" strokeWidth="2"/>
                  <polyline points="2,7 12,12 22,7" stroke="currentColor" strokeWidth="2"/>
                  <polyline points="12,22 12,12" stroke="currentColor" strokeWidth="2"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Digital Platforms</h3>
              <p className="text-gray-400 text-sm">Complete business solutions with advanced functionality and integrations</p>
            </Card>

            <Card className="bg-gray-900/85 border-gray-700/50 backdrop-blur-md p-6 text-center hover:bg-gray-900/95 hover:border-yellow-400/30 transition-all duration-300 shadow-lg">
              <div className="w-12 h-12 bg-yellow-400/25 rounded-lg flex items-center justify-center mx-auto mb-4 border border-yellow-400/40 shadow-[0_0_15px_rgba(234,179,8,0.2)]">
                <svg viewBox="0 0 24 24" className="w-6 h-6 text-yellow-400" fill="none">
                  <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2"/>
                  <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" stroke="currentColor" strokeWidth="2"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Ongoing Support</h3>
              <p className="text-gray-400 text-sm">Maintenance, updates, and technical support to keep everything running smoothly</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose Us - Key Benefits */}
      <section className="py-16 md:py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-purple-300">
                Why Choose Primorpho
              </span>
            </h2>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              We deliver results through proven expertise and dedicated support.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <Card className="bg-gray-900/50 border-gray-700/50 p-6 text-center">
              <div className="w-12 h-12 bg-green-400/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Shield className="w-6 h-6 text-green-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">7+ Years Experience</h3>
              <p className="text-gray-400 text-sm">Proven track record building successful websites and digital platforms</p>
            </Card>

            <Card className="bg-gray-900/50 border-gray-700/50 p-6 text-center">
              <div className="w-12 h-12 bg-cyan-400/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Award className="w-6 h-6 text-cyan-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">100% Satisfaction</h3>
              <p className="text-gray-400 text-sm">Every project delivered to client expectations with ongoing support</p>
            </Card>

            <Card className="bg-gray-900/50 border-gray-700/50 p-6 text-center">
              <div className="w-12 h-12 bg-purple-400/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Zap className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">2-4 Week Delivery</h3>
              <p className="text-gray-400 text-sm">Fast turnaround without compromising on quality or functionality</p>
            </Card>
          </div>

          <div className="text-center">
            <Button 
              size="lg" 
              variant="outline"
              className="border-2 border-cyan-400/50 text-cyan-400 hover:bg-cyan-400/10 px-8 py-4 text-lg"
              asChild
            >
              <Link href="/about">
                Learn More About Us
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Simple CTA - Get Started with Workspace Image */}
      <section className="py-20 px-6 relative overflow-hidden">
        {/* Background Workspace Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: `url(${cyberpunkWorkspaceImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/70 to-gray-900/50"></div>
        </div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="bg-gradient-to-r from-cyan-500/15 to-purple-500/15 border border-cyan-400/40 rounded-2xl p-8 md:p-12 backdrop-blur-md shadow-[0_0_50px_rgba(103,232,249,0.1)]">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-purple-300">
                Ready to Get Started?
              </span>
            </h2>
            <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
              Let's discuss your project and see how we can help your business grow online.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-cyan-500 hover:bg-cyan-600 text-black font-bold px-8 py-4 text-lg shadow-[0_0_30px_rgba(103,232,249,0.3)]"
                asChild
              >
                <Link href="/client-intake">
                  Start Your Project
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="border-2 border-cyan-400/50 text-cyan-400 hover:bg-cyan-400/10 px-8 py-4 text-lg backdrop-blur-sm"
                asChild
              >
                <Link href="/contact">
                  Free Consultation
                </Link>
              </Button>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-700/50">
              <div className="flex items-center justify-center gap-3">
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                <p className="text-sm text-gray-400">
                  Questions? <span className="text-cyan-400 font-semibold">Melie</span>, our AI assistant, is here to help 24/7
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}