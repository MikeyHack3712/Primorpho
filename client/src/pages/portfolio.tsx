import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, ExternalLink, Code, TrendingUp, Zap } from "lucide-react";
import Neural3DOptimized from "@/components/ui/neural-3d-optimized";
import tropiKreyolImage from "../assets/tropi-kreyol-flavors.svg";
import primorphoHomepageImage from "@assets/generated_images/Primorpho_homepage_mockup_289e0814.png";


export default function Portfolio() {
  const projects = [
    {
      title: "PRIMORPHO",
      subtitle: "Agency Website",
      category: "FLAGSHIP PROJECT",
      description: "Designed and built from scratch as the flagship site for Primorpho, showcasing premium web design and AI-powered development.",
      metrics: { design: "Excellent", performance: "Fast", conversion: "High Impact" },
      tech: ["React", "TypeScript", "Tailwind CSS", "Node.js"],
      color: "cyan-400",
      image: primorphoHomepageImage,
      liveUrl: "https://primorpho.com",
      features: ["Custom Design", "AI Integration", "Client Portal", "Mobile Optimized"],
      isFlagship: true
    },
    {
      title: "HENRICH LIQUOR",
      category: "E-COMMERCE",
      description: "Premium online liquor store with seamless shopping experience and secure payment integration",
      metrics: { design: "Premium", experience: "Smooth", speed: "0.8s" },
      tech: ["React", "Stripe", "Tailwind CSS", "Express"],
      color: "yellow-400",
      image: "https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=600&h=400&fit=crop&crop=center",
      liveUrl: "https://henrichliquor.com",
      features: ["Product Catalog", "Secure Checkout", "Order Tracking", "Mobile Optimized"]
    },
    {
      title: "KMBX WEST",
      category: "CONSTRUCTION",
      description: "Project management platform for modular homes",
      metrics: { efficiency: "Improved", delivery: "Faster", speed: "0.7s" },
      tech: ["Next.js", "PostgreSQL", "AWS"],
      color: "purple-300",
      image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600&h=400&fit=crop&crop=center",
      liveUrl: "https://kmbxwest.com",
      features: ["Project Management", "Client Portal", "Document Sharing", "Progress Tracking"]
    }
  ];

  return (
    <div className="min-h-screen bg-background neural-bg relative md:pr-20">
      <Neural3DOptimized />
      {/* Header Section */}
      <section className="pt-20 md:pt-24 pb-4 md:pb-8 px-4">
        <div className="max-w-6xl mx-auto text-center">

          
          <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 md:mb-8 leading-tight page-title break-words hyphens-none whitespace-normal px-2">
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-purple-300 to-yellow-300 animate-gradient">OUR</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-purple-300 to-yellow-300 animate-gradient">WORK</span>
          </h1>
          
          <div className="max-w-3xl mx-auto backdrop-blur-sm bg-gray-900/30 border border-gray-700/30 rounded-lg p-4 md:p-6 mb-4 md:mb-8">
            <p className="text-base sm:text-lg md:text-xl text-gray-300 leading-relaxed break-words hyphens-none overflow-wrap-anywhere">
              Flagship projects: <span className="text-cyan-300">Primorpho</span> agency website, <span className="text-yellow-300">Henrich Liquor</span> e-commerce store, and <span className="text-purple-300">KMBX West</span> construction platform.
            </p>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="pb-6 md:pb-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 auto-rows-max">
            {projects.map((project, index) => (
              <Card 
                key={project.title} 
                className={`backdrop-blur-sm bg-gray-900/30 border rounded-lg hover:bg-gray-900/40 transition-all duration-300 group overflow-hidden ${
                  project.isFlagship 
                    ? 'border-cyan-400/60 shadow-[0_0_30px_rgba(103,232,249,0.2)] md:col-span-2 lg:col-span-3' 
                    : 'border-gray-700/30'
                }`}
              >
                {/* Project Image */}
                <div className={`relative overflow-hidden ${project.isFlagship ? 'h-64 md:h-80' : 'h-48'}`}>
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-300 group-hover:scale-105"
                    style={{ backgroundImage: `url(${project.image})` }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/30 to-transparent"></div>
                  </div>
                  <div className="absolute top-4 left-4">
                    <span className={`text-xs px-3 py-1.5 bg-${project.color}/20 border border-${project.color}/40 text-${project.color} rounded-full font-semibold ${
                      project.isFlagship ? 'text-sm px-4 py-2 shadow-[0_0_15px_rgba(103,232,249,0.3)]' : ''
                    }`}>
                      {project.category}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className={`text-xl font-bold text-${project.color} tracking-wide`}>
                      {project.title}
                      {project.subtitle && <span className="text-gray-300 font-normal"> – {project.subtitle}</span>}
                    </h3>
                  </div>
                </div>

                <CardContent className="p-4 md:p-5 space-y-3 md:space-y-4">
                  {/* Description */}
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {project.description}
                  </p>

                  {/* Key Features */}
                  <div className="space-y-2">
                    <div className="text-xs text-gray-400 tracking-wider font-semibold">KEY FEATURES</div>
                    <div className="grid grid-cols-2 gap-1">
                      {project.features.slice(0, 4).map((feature, featureIndex) => (
                        <div key={feature} className="text-xs text-gray-300 flex items-center">
                          <div className={`w-1.5 h-1.5 rounded-full bg-${project.color} mr-2 opacity-80`}></div>
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Metrics */}
                  <div className="grid grid-cols-3 gap-3">
                    {Object.entries(project.metrics).map(([key, value], metricIndex) => (
                      <div key={key} className="bg-gray-800/50 border border-gray-600/30 rounded p-2 text-center">
                        <div className={`text-lg font-bold text-${project.color} opacity-90`}>
                          {value}
                        </div>
                        <div className="text-xs text-gray-400 uppercase tracking-wider">
                          {key}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack */}
                  <div className="space-y-2">
                    <div className="text-xs text-gray-400 tracking-wider font-semibold">TECH STACK</div>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech, techIndex) => (
                        <span 
                          key={tech} 
                          className={`text-xs px-2 py-1 bg-${project.color}/10 border border-${project.color}/20 text-${project.color} opacity-80 tracking-wider rounded`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 pt-2">
                    <Button 
                      size="sm" 
                      className={`glass-button flex-1 bg-${project.color}/20 border border-${project.color}/40 text-${project.color} hover:bg-${project.color}/30 hover:border-${project.color}/60 text-xs font-semibold transition-all duration-300`}
                      onClick={() => window.open(project.liveUrl, '_blank')}
                    >
                      <ExternalLink className="w-3 h-3 mr-1" />
                      VIEW LIVE
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline"
                      className={`glass-button border-${project.color}/50 text-${project.color} hover:bg-${project.color}/10 text-xs`}
                    >
                      <Code className="w-3 h-3" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 font-cyber-clean">
              PROJECT RESULTS
            </h2>
            <p className="text-gray-300">
              Our portfolio projects achieved <span className="text-cyan-400">exceptional performance</span> across key metrics.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <TrendingUp className="w-8 h-8 text-cyan-400" />,
                metric: "240%",
                label: "CONVERSION BOOST",
                description: "Primorpho lead generation",
                color: "cyan-400"
              },
              {
                icon: <Zap className="w-8 h-8 text-yellow-400" />,
                metric: "98%",
                label: "PERFORMANCE SCORE",
                description: "Page speed optimization",
                color: "yellow-400"
              },
              {
                icon: <Code className="w-8 h-8 text-purple-400" />,
                metric: "165%",
                label: "EFFICIENCY GAIN",
                description: "KMBX operations improvement",
                color: "purple-400"
              }
            ].map((result, index) => (
              <Card key={index} className={`glass-card bg-${result.color}/10 border border-${result.color}/30 p-6 text-center hover:scale-105 transition-transform duration-300`}>
                <CardContent className="pt-6">
                  <div className="flex justify-center mb-4">
                    {result.icon}
                  </div>
                  <div className={`text-4xl font-bold font-cyber text-${result.color} mb-2`}>
                    {result.metric}
                  </div>
                  <div className={`text-${result.color}/80 font-cyber text-xs tracking-wider mb-1`}>
                    {result.label}
                  </div>
                  <div className="text-gray-300 text-xs">
                    {result.description}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center glass-card border border-cyan-400/30 p-12">
          <h2 className="text-4xl font-bold mb-6 font-cyber-clean">
            READY FOR YOUR PROJECT?
          </h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Let's create something <span className="text-cyan-400">extraordinary</span> for your business.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button size="lg" className="cyber-button glow-primary bg-cyan-400/20 border-cyan-400 text-cyan-400 hover:bg-cyan-400/30 font-cyber px-8 py-4" asChild>
              <Link href="/contact">
                <ArrowRight className="w-5 h-5 mr-2" />
                START PROJECT
              </Link>
            </Button>
            <Button size="lg" className="cyber-button bg-purple-500/20 border-purple-500 text-purple-400 hover:bg-purple-500/30 font-cyber px-8 py-4" asChild>
              <Link href="/services">VIEW PACKAGES</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Bottom Navigation */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass-card border border-cyan-400/30 p-6">
              <h3 className="font-cyber text-cyan-400 text-lg tracking-wider mb-4">Primorpho</h3>
              <p className="text-gray-300 text-sm mb-4">Neural web solutions for the future</p>
            </div>
            
            <div className="glass-card border border-cyan-400/30 p-6">
              <h3 className="font-cyber text-cyan-400 text-lg tracking-wider mb-4">Services</h3>
              <ul className="space-y-2 text-gray-300 text-sm">
                <li><Link href="/services" className="hover:text-cyan-400 transition-colors">Foundation - Starting at $3,500</Link></li>
                <li><Link href="/services" className="hover:text-cyan-400 transition-colors">Growth Engine - Starting at $6,000</Link></li>
                <li><Link href="/services" className="hover:text-cyan-400 transition-colors">Market Leader - Starting at $12,000</Link></li>
              </ul>
            </div>
            
            <div className="glass-card border border-cyan-400/30 p-6">
              <h3 className="font-cyber text-yellow-400 text-lg tracking-wider mb-4">Navigation</h3>
              <ul className="space-y-2 text-gray-300 text-sm">
                <li><Link href="/" className="hover:text-cyan-400 transition-colors">Home</Link></li>
                <li><Link href="/services" className="hover:text-cyan-400 transition-colors">Services</Link></li>
                <li><Link href="/about" className="hover:text-cyan-400 transition-colors">About</Link></li>
                <li><Link href="/contact" className="hover:text-cyan-400 transition-colors">Contact</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}