import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, User, Award, Globe, Target, Palette, Rocket, Cpu, Code, Zap } from "lucide-react";
import Neural3DOptimized from "@/components/ui/neural-3d-optimized";
import profileImage from "@assets/L1000238_1752546011593.jpg";
import cyberpunkHeroImage from "@assets/generated_images/cyberpunk_neural_network_hero_0b40173d.png";
import cyberpunkWorkspaceImage from "@assets/generated_images/cyberpunk_digital_workspace_e8f4a64b.png";
import cyberpunkCircuitImage from "@assets/generated_images/cyberpunk_circuit_board_pattern_c9ea4559.png";


export default function About() {
  return (
    <div className="min-h-screen bg-background neural-bg relative md:pr-20">
      <Neural3DOptimized intensity="subtle" />
      {/* Header Section with Neural Background */}
      <section className="pt-20 md:pt-24 pb-4 md:pb-8 px-4 relative overflow-hidden">
        {/* Neural Network Background */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: `url(${cyberpunkHeroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-gray-900/80 via-gray-900/60 to-gray-900/90"></div>
        </div>
        
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 md:mb-8 leading-tight page-title break-words hyphens-none whitespace-normal px-2">
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-purple-300 to-yellow-300 animate-gradient">MEET MIKE</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-purple-300 to-yellow-300 animate-gradient">K.J. ELIE</span>
          </h1>
          
          <div className="max-w-3xl mx-auto backdrop-blur-sm bg-gray-900/40 border border-gray-700/40 rounded-lg p-4 md:p-6 mb-4 md:mb-8">
            <p className="text-base sm:text-lg md:text-xl text-readable leading-relaxed break-words hyphens-none overflow-wrap-anywhere">
              Founder & Lead Developer | <span className="text-cyan-300 font-semibold">Custom Web Solutions</span>
            </p>
          </div>
        </div>
      </section>

      {/* Personal Introduction Section */}
      <section className="pb-6 md:pb-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="backdrop-blur-sm bg-gray-900/30 border border-cyan-300/30 rounded-lg p-6 md:p-8 mb-6 md:mb-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 items-center">
              
              {/* Professional Photo */}
              <div className="lg:col-span-1 flex justify-center">
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-300/20 to-purple-300/20 rounded-xl blur-lg opacity-75"></div>
                  <div className="relative overflow-hidden rounded-xl border-2 border-cyan-300/50 shadow-2xl">
                    <img 
                      src={profileImage} 
                      alt="Mike K.J. Elie - Professional headshot" 
                      className="w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 lg:w-72 lg:h-72 object-cover object-center transition-all duration-500 group-hover:scale-110"
                      style={{ imageRendering: 'crisp-edges' }}
                      loading="eager"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900/20 via-transparent to-transparent"></div>
                  </div>
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-gradient-to-br from-cyan-300 to-purple-300 rounded-full shadow-lg">
                    <div className="w-full h-full rounded-full bg-gradient-to-br from-cyan-400 to-purple-400 animate-pulse opacity-75"></div>
                  </div>
                  
                  {/* Cyberpunk accent lines */}
                  <div className="absolute top-4 left-4 w-8 h-0.5 bg-cyan-300/80"></div>
                  <div className="absolute top-4 left-4 w-0.5 h-8 bg-cyan-300/80"></div>
                  <div className="absolute bottom-4 right-4 w-8 h-0.5 bg-purple-300/80"></div>
                  <div className="absolute bottom-4 right-4 w-0.5 h-8 bg-purple-300/80"></div>
                </div>
              </div>

              {/* Professional Description */}
              <div className="lg:col-span-2 space-y-6 md:space-y-8">
                <div>
                  <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-3 md:mb-4 break-words hyphens-none">
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-purple-300">
                      My Story
                    </span>
                  </h2>
                  <div className="w-16 h-1 bg-gradient-to-r from-cyan-300 to-purple-300 rounded-full mb-4 md:mb-6"></div>
                  <p className="text-base sm:text-lg text-gray-400 italic leading-relaxed break-words hyphens-none overflow-wrap-anywhere">
                    Committed to understanding your vision and delivering exceptional websites built to professional standards.
                  </p>
                </div>

                {/* Story Chapter Cards */}
                <div className="space-y-6">
                  
                  {/* Chapter 1: Background */}
                  <div className="relative group">
                    <div className="absolute -left-4 top-0 w-1 h-full bg-gradient-to-b from-purple-400 to-transparent rounded-full opacity-60"></div>
                    <div className="pl-8 space-y-3">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center text-sm font-bold text-white shadow-lg">
                          01
                        </div>
                        <h3 className="text-xl font-semibold text-purple-300">From Haiti to Tech</h3>
                      </div>
                      <p className="text-base md:text-lg text-gray-300 leading-relaxed">
                        Growing up in <span className="text-purple-300 font-semibold bg-purple-300/10 px-2 py-1 rounded">Haiti</span> with limited technology access taught me to appreciate and maximize every opportunity. This background shaped my approach to creating efficient, valuable solutions.
                      </p>
                    </div>
                  </div>

                  {/* Chapter 2: Education & Skills */}
                  <div className="relative group">
                    <div className="absolute -left-4 top-0 w-1 h-full bg-gradient-to-b from-cyan-400 to-transparent rounded-full opacity-60"></div>
                    <div className="pl-8 space-y-3">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-400 to-cyan-600 flex items-center justify-center text-sm font-bold text-white shadow-lg">
                          02
                        </div>
                        <h3 className="text-xl font-semibold text-cyan-300">Building Expertise</h3>
                      </div>
                      <p className="text-base md:text-lg text-gray-300 leading-relaxed">
                        I earned a <span className="text-blue-300 font-semibold bg-blue-300/10 px-2 py-1 rounded">Computer Science degree</span> and spent years building real software solutions. This combination of formal education and hands-on experience gives me the technical depth needed for complex projects.
                      </p>
                      <div className="flex gap-4 mt-4">
                        <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-3 flex-1">
                          <div className="text-blue-300 font-semibold text-sm">CS Degree</div>
                          <div className="text-gray-400 text-xs">Strong foundation</div>
                        </div>
                        <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-3 flex-1">
                          <div className="text-yellow-300 font-semibold text-sm">Real Experience</div>
                          <div className="text-gray-400 text-xs">Proven results</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Chapter 3: Intel Corporation */}
                  <div className="relative group">
                    <div className="absolute -left-4 top-0 w-1 h-full bg-gradient-to-b from-blue-400 to-transparent rounded-full opacity-60"></div>
                    <div className="pl-8 space-y-3">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-sm font-bold text-white shadow-lg">
                          03
                        </div>
                        <h3 className="text-xl font-semibold text-blue-300">Enterprise Excellence at Intel</h3>
                      </div>
                      <p className="text-base md:text-lg text-gray-300 leading-relaxed">
                        Armed with my Computer Science degree and that relentless hunger to learn and build, I landed at 
                        <span className="text-blue-300 font-semibold bg-blue-300/10 px-2 py-1 rounded"> Intel Corporation</span>, 
                        where I spent 6 incredible years working my way up from entry-level to senior Graphics Software Engineer. 
                        At Intel, I contributed to <span className="text-purple-300 font-semibold">performance-driven, visually complex software </span> 
                        that shipped globally, collaborating with some of the sharpest minds in tech and learning what it truly means to 
                        <span className="text-yellow-300 font-semibold"> build at scale</span>.
                      </p>
                      <div className="grid grid-cols-2 gap-3 mt-4">
                        <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-3 text-center">
                          <div className="text-2xl font-bold text-blue-300">6</div>
                          <div className="text-gray-400 text-xs">Years at Intel</div>
                        </div>
                        <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-3 text-center">
                          <div className="text-2xl font-bold text-purple-300">Global</div>
                          <div className="text-gray-400 text-xs">Software Reach</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Chapter 4: Primorpho Birth */}
                  <div className="relative group">
                    <div className="absolute -left-4 top-0 w-1 h-full bg-gradient-to-b from-emerald-400 to-transparent rounded-full opacity-60"></div>
                    <div className="pl-8 space-y-3">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-sm font-bold text-white shadow-lg">
                          04
                        </div>
                        <h3 className="text-xl font-semibold text-emerald-300">Birth of Primorpho</h3>
                      </div>
                      <p className="text-base md:text-lg text-gray-300 leading-relaxed">
                        After years of building enterprise-level software for a Fortune 500 company, I realized I wanted to bring that same 
                        level of expertise and quality to entrepreneurs and businesses who deserved more than template websites. 
                        That's when <span className="text-emerald-300 font-semibold bg-emerald-300/10 px-2 py-1 rounded">Primorpho</span> was born—to create websites that are more than 
                        just digital placeholders, but powerful tools that <span className="text-purple-300 font-semibold">convert, inspire, and reflect vision</span>.
                      </p>
                      <div className="bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 border border-emerald-500/20 rounded-lg p-4 mt-4">
                        <div className="text-emerald-300 font-semibold text-sm mb-1">Mission Statement</div>
                        <div className="text-gray-300 text-sm italic">
                          "Enterprise-level quality meets entrepreneurial vision—every website should be a business asset, not just a digital presence."
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Chapter 5: Today & Vision */}
                  <div className="relative group">
                    <div className="absolute -left-4 top-0 w-1 h-full bg-gradient-to-b from-yellow-400 to-transparent rounded-full opacity-60"></div>
                    <div className="pl-8 space-y-3">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center text-sm font-bold text-white shadow-lg">
                          05
                        </div>
                        <h3 className="text-xl font-semibold text-yellow-300">Today & Beyond</h3>
                      </div>
                      <p className="text-base md:text-lg text-gray-300 leading-relaxed">
                        Today, I specialize in both <span className="text-purple-300 font-semibold bg-purple-300/10 px-2 py-1 rounded">frontend user experiences</span> and 
                        <span className="text-yellow-300 font-semibold bg-yellow-300/10 px-2 py-1 rounded">robust backend architectures</span>. Whether I'm building AI-powered platforms, 
                        custom restaurant systems, or comprehensive project dashboards, I focus on 
                        <span className="text-cyan-300 font-semibold"> clean, scalable code</span> with user-first design built to professional standards.
                      </p>
                      <p className="text-base md:text-lg text-gray-300 leading-relaxed">
                        When you work with Primorpho, you're working directly with me—<span className="text-purple-300 font-semibold">Mike K.J. Elie</span>. 
                        I bring enterprise-level experience with startup-style agility, and the personal commitment to deliver something 
                        powerful, lasting, and uniquely yours.
                      </p>
                    </div>
                  </div>

                </div>

                {/* Tech Stack Highlights */}
                <div className="pt-6 border-t border-gray-700/30">
                  <h4 className="text-sm font-semibold text-gray-400 mb-3">CORE TECHNOLOGIES</h4>
                  <div className="flex flex-wrap gap-2">
                    {['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'AWS', 'AI Integration'].map((tech) => (
                      <span 
                        key={tech}
                        className="px-3 py-2 text-xs md:text-sm bg-gradient-to-r from-cyan-400/20 to-purple-400/20 
                                 border border-cyan-400/30 rounded-full text-cyan-300 font-medium 
                                 hover:from-cyan-400/30 hover:to-purple-400/30 transition-all duration-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy & Approach Section */}
      <section className="pb-8 md:pb-16 px-4">
        <div className="max-w-6xl mx-auto">
          
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-purple-300 to-emerald-300">
                Philosophy & Approach
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-300 via-purple-300 to-emerald-300 rounded-full mx-auto mb-6"></div>
            <p className="text-lg text-gray-400 max-w-3xl mx-auto leading-relaxed">
              Every project is a partnership. Every website is a story. Every line of code serves a purpose.
            </p>
          </div>

          {/* Core Values Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            
            {/* Value 1: Quality */}
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-cyan-600/10 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative backdrop-blur-sm bg-gray-900/40 border border-cyan-300/30 rounded-xl p-6 h-full hover:border-cyan-300/50 transition-all duration-300">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-400 to-cyan-600 flex items-center justify-center mb-4 mx-auto shadow-lg">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-cyan-300 text-center mb-3">Enterprise Quality</h3>
                <p className="text-gray-300 text-center leading-relaxed text-sm">
                  Every website is built with the same standards I used at Intel—performance, scalability, and reliability at the core.
                </p>
                <div className="mt-4 text-center">
                  <span className="inline-block px-3 py-1 bg-cyan-500/20 text-cyan-300 text-xs rounded-full font-medium">
                    Fortune 500 Standards
                  </span>
                </div>
              </div>
            </div>

            {/* Value 2: Personal Touch */}
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-purple-600/10 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative backdrop-blur-sm bg-gray-900/40 border border-purple-300/30 rounded-xl p-6 h-full hover:border-purple-300/50 transition-all duration-300">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center mb-4 mx-auto shadow-lg">
                  <User className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-purple-300 text-center mb-3">Personal Partnership</h3>
                <p className="text-gray-300 text-center leading-relaxed text-sm">
                  You work directly with me—no middlemen, no confusion. Your vision becomes my mission until it's perfectly realized.
                </p>
                <div className="mt-4 text-center">
                  <span className="inline-block px-3 py-1 bg-purple-500/20 text-purple-300 text-xs rounded-full font-medium">
                    Direct Collaboration
                  </span>
                </div>
              </div>
            </div>

            {/* Value 3: Growth Focus */}
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 to-emerald-600/10 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative backdrop-blur-sm bg-gray-900/40 border border-emerald-300/30 rounded-xl p-6 h-full hover:border-emerald-300/50 transition-all duration-300 md:col-span-2 lg:col-span-1">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center mb-4 mx-auto shadow-lg">
                  <Globe className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-emerald-300 text-center mb-3">Business Impact</h3>
                <p className="text-gray-300 text-center leading-relaxed text-sm">
                  Every design decision and every feature is built with purpose—creating a strong foundation for your business to grow and stand out online.
                </p>
                <div className="mt-4 text-center">
                  <span className="inline-block px-3 py-1 bg-emerald-500/20 text-emerald-300 text-xs rounded-full font-medium">
                    Purpose-Built
                  </span>
                </div>
              </div>
            </div>

          </div>

          {/* Process Overview */}
          <div className="backdrop-blur-sm bg-gray-900/30 border border-gray-700/30 rounded-xl p-8">
            <h3 className="text-2xl font-bold text-center mb-8">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-300">
                How We Work Together
              </span>
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  step: "01",
                  title: "Deep Discovery",
                  description: "We start with understanding your business, goals, and vision. No assumptions—just thoughtful questions and careful listening.",
                  color: "yellow-400",
                  icon: <Target className="w-6 h-6 text-white" />
                },
                {
                  step: "02", 
                  title: "Strategic Design",
                  description: "Every element is designed with purpose—from user flow to visual hierarchy, ensuring your website meets the highest professional standards.",
                  color: "orange-400",
                  icon: <Palette className="w-6 h-6 text-white" />
                },
                {
                  step: "03",
                  title: "Powerful Launch",
                  description: "We don't just launch and leave. You get ongoing support, maintenance recommendations, and a commitment to keeping your site running smoothly.",
                  color: "red-400",
                  icon: <Rocket className="w-6 h-6 text-white" />
                }
              ].map((item, index) => (
                <div key={index} className="text-center relative">
                  <div className="relative mb-6">
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto shadow-lg ${
                      item.color === 'yellow-400' ? 'bg-gradient-to-br from-yellow-400 to-yellow-400/70' :
                      item.color === 'orange-400' ? 'bg-gradient-to-br from-orange-400 to-orange-400/70' :
                      'bg-gradient-to-br from-red-400 to-red-400/70'
                    }`}>
                      {item.icon}
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-gray-800 border-2 border-gray-700 flex items-center justify-center">
                      <span className={`text-xs font-bold ${
                        item.color === 'yellow-400' ? 'text-yellow-400' :
                        item.color === 'orange-400' ? 'text-orange-400' :
                        'text-red-400'
                      }`}>{item.step}</span>
                    </div>
                  </div>
                  <h4 className={`text-lg font-bold mb-3 ${
                    item.color === 'yellow-400' ? 'text-yellow-400' :
                    item.color === 'orange-400' ? 'text-orange-400' :
                    'text-red-400'
                  }`}>{item.title}</h4>
                  <p className="text-gray-300 text-sm leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Call-to-Action Section */}
      <section className="pb-12 md:pb-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="backdrop-blur-sm bg-gray-900/30 border border-gray-700/30 rounded-xl p-8 md:p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-purple-300 to-yellow-300">
                Ready to Bring Your Vision to Life?
              </span>
            </h2>
            <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
              Let's have a conversation about your project. No pressure, no sales pitch—just an honest discussion about how we can create something exceptional together.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="backdrop-blur-sm bg-cyan-400/20 border border-cyan-400/30 text-cyan-300 hover:bg-cyan-400/30 hover:border-cyan-400/50 transition-all duration-300 px-8 py-4" asChild>
                <Link href="/contact">
                  <ArrowRight className="w-5 h-5 mr-2" />
                  Start the Conversation
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="backdrop-blur-sm bg-purple-400/10 border border-purple-400/30 text-purple-300 hover:bg-purple-400/20 hover:border-purple-400/50 transition-all duration-300 px-8 py-4" asChild>
                <Link href="/portfolio">
                  See My Work
                </Link>
              </Button>
            </div>
            
            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-8 mt-12 pt-8 border-t border-gray-700/30">
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-cyan-300 mb-1">7+</div>
                <div className="text-sm text-gray-400">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-purple-300 mb-1">24H</div>
                <div className="text-sm text-gray-400">Response Time</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-yellow-300 mb-1">100%</div>
                <div className="text-sm text-gray-400">Commitment</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}