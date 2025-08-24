import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, Zap, Globe, Code, Cpu, Hexagon } from "lucide-react";
import Neural3DOptimized from "@/components/ui/neural-3d-optimized";
import cyberpunkHeroImage from "@assets/generated_images/cyberpunk_neural_network_hero_0b40173d.png";
import cyberpunkWorkspaceImage from "@assets/generated_images/cyberpunk_digital_workspace_e8f4a64b.png";
import cyberpunkCircuitImage from "@assets/generated_images/cyberpunk_circuit_board_pattern_c9ea4559.png";

export default function Cover() {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden flex items-center justify-center">
      <Neural3DOptimized intensity="enhanced" />
      
      {/* Elegant Cyberpunk Background */}
      <div className="absolute inset-0">
        {/* Neural Network Hero Background */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-25"
          style={{ backgroundImage: `url(${cyberpunkHeroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-gray-900/98 via-gray-900/90 to-gray-900/98"></div>
        </div>
        
        {/* Circuit Pattern Overlay */}
        <div 
          className="absolute inset-0 opacity-6"
          style={{ backgroundImage: `url(${cyberpunkCircuitImage})`, backgroundSize: '600px 600px', backgroundRepeat: 'repeat' }}
        ></div>
        
        {/* Elegant Floating Elements */}
        <div className="absolute top-1/4 left-1/6 w-72 h-72 bg-gradient-to-br from-cyan-400/5 to-cyan-600/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/6 w-64 h-64 bg-gradient-to-br from-purple-400/5 to-purple-600/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-2/3 left-1/2 w-48 h-48 bg-gradient-to-br from-yellow-400/5 to-yellow-600/10 rounded-full blur-3xl animate-pulse delay-500"></div>
        
        {/* Refined Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(34,197,194,.02)_1px,transparent_1px),linear-gradient(90deg,rgba(34,197,194,.02)_1px,transparent_1px)] bg-[size:80px_80px] [mask-image:radial-gradient(ellipse_70%_50%_at_50%_50%,#000_60%,transparent_100%)]"></div>
        
        {/* Subtle Scanning Lines */}
        <div className="absolute inset-0">
          <div className="absolute w-full h-px bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent animate-scan-down"></div>
          <div className="absolute w-px h-full bg-gradient-to-b from-transparent via-purple-400/20 to-transparent animate-scan-right"></div>
        </div>
        
        {/* Corner Accent Elements */}
        <div className="absolute top-8 left-8 w-16 h-16 border-l-2 border-t-2 border-cyan-300/30"></div>
        <div className="absolute top-8 right-8 w-16 h-16 border-r-2 border-t-2 border-purple-300/30"></div>
        <div className="absolute bottom-8 left-8 w-16 h-16 border-l-2 border-b-2 border-yellow-300/30"></div>
        <div className="absolute bottom-8 right-8 w-16 h-16 border-r-2 border-b-2 border-cyan-300/30"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-5xl mx-auto">
        {/* Enhanced Logo/Brand */}
        <div className="mb-8 md:mb-12 relative">
          {/* Central Hexagonal Frame */}
          <div className="inline-block relative">
            <div className="p-6 md:p-8 relative">
              {/* Hexagonal Border */}
              <div className="absolute inset-0">
                <Hexagon className="w-24 md:w-32 h-24 md:h-32 text-cyan-300/40 mx-auto" strokeWidth={1.5} />
              </div>
              
              {/* Central Icon */}
              <div className="relative z-10 bg-gradient-to-br from-cyan-400/10 via-purple-400/5 to-cyan-400/10 rounded-full p-4 md:p-6 backdrop-blur-sm border border-cyan-300/20">
                <Cpu className="w-8 md:w-12 h-8 md:h-12 text-cyan-300" />
              </div>
            </div>
            
            {/* Rotating Elements */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-1/2 left-1/2 w-32 md:w-40 h-32 md:h-40 border border-purple-300/20 rounded-full animate-spin-slow transform -translate-x-1/2 -translate-y-1/2"></div>
              <div className="absolute top-1/2 left-1/2 w-40 md:w-48 h-40 md:h-48 border border-yellow-300/15 rounded-full animate-spin-reverse transform -translate-x-1/2 -translate-y-1/2"></div>
            </div>
            
            {/* Corner Accent Dots */}
            <div className="absolute -top-2 -left-2 w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
            <div className="absolute -top-2 -right-2 w-2 h-2 bg-purple-400 rounded-full animate-pulse delay-500"></div>
            <div className="absolute -bottom-2 -left-2 w-2 h-2 bg-yellow-400 rounded-full animate-pulse delay-1000"></div>
            <div className="absolute -bottom-2 -right-2 w-2 h-2 bg-cyan-400 rounded-full animate-pulse delay-300"></div>
          </div>
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold mb-4 md:mb-6 page-title tracking-wider">
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-purple-300 to-yellow-300 animate-gradient">
            PRIMORPHO
          </span>
        </h1>

        {/* Enhanced Subtitle Section */}
        <div className="mb-8 md:mb-12">
          <div className="backdrop-blur-lg bg-gray-900/60 border border-cyan-300/30 rounded-xl p-6 md:p-8 max-w-3xl mx-auto shadow-2xl">
            <p className="text-xl sm:text-2xl md:text-3xl text-cyan-200 font-light tracking-wide mb-4 md:mb-6">
              Website Design & Development
            </p>
            
            <div className="flex items-center justify-center gap-4 md:gap-6 mb-4 md:mb-6">
              <div className="flex items-center gap-2">
                <Globe className="w-5 md:w-6 h-5 md:h-6 text-purple-300" />
                <span className="text-sm md:text-base text-slate-200 font-medium">Digital Excellence</span>
              </div>
              <div className="w-px h-6 bg-gradient-to-b from-transparent via-cyan-300/60 to-transparent"></div>
              <div className="flex items-center gap-2">
                <Cpu className="w-5 md:w-6 h-5 md:h-6 text-cyan-300" />
                <span className="text-sm md:text-base text-slate-200 font-medium">Smart Solutions</span>
              </div>
              <div className="w-px h-6 bg-gradient-to-b from-transparent via-purple-300/60 to-transparent"></div>
              <div className="flex items-center gap-2">
                <Zap className="w-5 md:w-6 h-5 md:h-6 text-yellow-300" />
                <span className="text-sm md:text-base text-slate-200 font-medium">Fast Results</span>
              </div>
            </div>
            
            {/* Elegant Description */}
            <p className="text-base sm:text-lg md:text-xl text-slate-100 leading-relaxed font-medium">
              Crafting websites that blend <span className="text-cyan-300 font-semibold">innovation</span>, <span className="text-purple-300 font-semibold">elegance</span>, and <span className="text-yellow-300 font-semibold">performance</span>.
            </p>
          </div>
        </div>

        {/* Enhanced Enter Button */}
        <div className="relative mb-8 md:mb-12">
          <div className="relative group">
            {/* Button Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/20 via-purple-400/20 to-cyan-400/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-700 opacity-60 group-hover:opacity-100"></div>
            
            <Button
              size="lg"
              className="relative group bg-gradient-to-r from-gray-900/90 via-gray-800/90 to-gray-900/90 border-2 border-cyan-300/40 text-cyan-100 hover:border-cyan-300/90 hover:text-white px-8 sm:px-12 md:px-16 py-5 md:py-7 text-lg sm:text-xl md:text-2xl font-semibold tracking-wider transition-all duration-500 rounded-2xl backdrop-blur-lg overflow-hidden shadow-2xl"
              asChild
            >
              <Link href="/home">
                {/* Multi-layered animated background */}
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 via-cyan-400/10 to-cyan-500/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1200"></div>
                <div className="absolute inset-0 bg-gradient-to-l from-purple-500/0 via-purple-400/10 to-purple-500/0 translate-x-[100%] group-hover:translate-x-[-100%] transition-transform duration-1500"></div>
                
                {/* Enhanced border effect */}
                <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-cyan-300/40 group-hover:shadow-[0_0_60px_rgba(103,232,249,0.3)] transition-all duration-700"></div>
                
                {/* Content */}
                <div className="relative z-10 flex items-center gap-3 md:gap-4">
                  <span className="text-cyan-100 group-hover:text-white transition-all duration-500 font-semibold text-shadow-lg">
                    ENTER PRIMORPHO
                  </span>
                  <ArrowRight className="w-6 md:w-7 h-6 md:h-7 group-hover:translate-x-2 transition-all duration-500 text-cyan-300 group-hover:text-white" />
                </div>
              </Link>
            </Button>
          </div>
        </div>

        {/* Custom Development Statement */}
        <div className="mb-6 md:mb-8 max-w-4xl mx-auto">
          <div className="backdrop-blur-md bg-gray-900/50 border border-cyan-300/30 rounded-lg p-4 md:p-6 shadow-xl">
            <div className="text-center space-y-2 md:space-y-3">
              <p className="text-slate-100 text-sm sm:text-base md:text-lg leading-relaxed font-medium">
                No templates. No gimmicks. Just <span className="text-cyan-300 font-bold">handcrafted code</span> tailored to you.
              </p>
            </div>
          </div>
        </div>

        {/* Status indicators */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-6 md:gap-8 text-xs md:text-sm text-slate-200 font-medium">
          <div className="flex items-center justify-center gap-2 bg-gray-900/30 backdrop-blur-sm px-3 py-2 rounded-full border border-green-400/20">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse shadow-green-400/50 shadow-lg"></div>
            <span>SYSTEMS ONLINE</span>
          </div>
          <div className="flex items-center justify-center gap-2 bg-gray-900/30 backdrop-blur-sm px-3 py-2 rounded-full border border-cyan-400/20">
            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse delay-300 shadow-cyan-400/50 shadow-lg"></div>
            <span>ONLINE & READY</span>
          </div>
          <div className="flex items-center justify-center gap-2 bg-gray-900/30 backdrop-blur-sm px-3 py-2 rounded-full border border-purple-400/20">
            <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse delay-700 shadow-purple-400/50 shadow-lg"></div>
            <span className="hidden sm:inline">READY TO START</span>
            <span className="sm:hidden">READY</span>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent"></div>
    </div>
  );
}