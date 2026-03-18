import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Link } from "react-router-dom";
import { AnglerFish } from "../components/AnglerFish";
import { Sparkles, CheckCircle2, MonitorPlay, Zap, ArrowRight, Video, PenTool } from "lucide-react";

export default function FunMode() {
  const [mounted, setMounted] = useState(false);
  const vShapeRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: vShapeRef,
    offset: ["start 80%", "center 30%"]
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  // Number of columns for the stepped gradient animation
  const columns = 30;

  return (
    <div className="min-h-screen bg-white text-neutral-900 font-sans selection:bg-pink-200 overflow-x-hidden">
      {/* Announcement Bar */}
      <div className="w-full bg-gradient-to-r from-[#8aeaff] via-[#83a3ff] to-[#fca6f3] py-2 px-4 text-center text-sm font-medium text-black relative z-50">
        Hollywood Quality at Bollywood Prices. <Link to="/for-clients" className="underline font-bold ml-2">Start your project today →</Link>
      </div>

      {/* Navigation */}
      <nav className="relative z-50 bg-white border-b border-neutral-100">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-black group">
            <AnglerFish className="w-6 h-6 text-black group-hover:scale-110 transition-transform" />
            <span className="font-display italic text-xl tracking-wide font-bold">Lucente</span>
          </Link>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-neutral-600">
            <a href="#services" className="hover:text-black transition-colors">Services</a>
            <a href="#how-it-works" className="hover:text-black transition-colors">How it Works</a>
            <a href="#work" className="hover:text-black transition-colors">Work</a>
            <a href="#about" className="hover:text-black transition-colors">About</a>
            <Link to="/for-editors" className="hover:text-black transition-colors">Join the Team</Link>
          </div>

          <div className="flex items-center gap-4">
            <Link to="/" className="text-sm font-medium text-neutral-500 hover:text-black flex items-center gap-1">
              <Sparkles className="w-4 h-4" /> Exit Fun Mode
            </Link>
            <a href="#contact" className="hidden md:flex px-4 py-2 text-sm font-medium text-black border border-neutral-300 rounded-lg hover:bg-neutral-50 transition-colors">
              TALK TO US
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section with Stepped Gradient Animation */}
      <section className="relative pt-20 pb-0 flex flex-col items-center">
        <div className="max-w-4xl mx-auto text-center px-6 relative z-20 mb-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold tracking-tight text-black mb-6 leading-[1.1]"
          >
            Great work happens when you have the right support
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-neutral-600 mb-10 max-w-2xl mx-auto"
          >
            We handle the talent and the timing, so you don't have to.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link to="/for-clients" className="px-8 py-4 text-base font-medium text-white bg-black rounded-xl hover:bg-neutral-800 transition-colors w-full sm:w-auto">
              Create a project
            </Link>
            <a href="#contact" className="px-8 py-4 text-base font-medium text-black bg-white border border-neutral-200 rounded-xl hover:bg-neutral-50 transition-colors w-full sm:w-auto">
              Talk to us
            </a>
          </motion.div>
        </div>

        {/* LlamaIndex 3D Floating Layers Video (Overlapping) */}
        <div className="w-full max-w-2xl mx-auto relative z-30 px-6 pointer-events-none -mb-32 md:-mb-48">
          <video 
            autoPlay 
            loop 
            muted 
            playsInline 
            className="w-full h-auto object-contain drop-shadow-2xl scale-110"
          >
            <source src="https://www.llamaindex.ai/animations/home-engine.webm" type="video/webm" />
            <source src="https://www.llamaindex.ai/animations/home-engine.mp4" type="video/mp4" />
          </video>
        </div>

        {/* Gradient Background & Marquees Container */}
        <div className="w-full relative z-10 overflow-hidden bg-gradient-to-b from-[#7ae8ff] via-[#d98bff] to-[#ffb067] pt-40 md:pt-56 pb-24">
          {/* Marquees */}
          <div className="w-full flex flex-col gap-10 relative z-20 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
            {/* Row 1: Left to Right */}
            <motion.div 
              className="flex gap-20 items-center font-bold text-3xl md:text-5xl text-black/80 whitespace-nowrap w-max"
              animate={{ x: ["-50%", "0%"] }}
              transition={{ duration: 40, ease: "linear", repeat: Infinity }}
            >
              <span>Adobe Premiere Pro</span>
              <span>After Effects</span>
              <span>DaVinci Resolve</span>
              <span>Final Cut Pro</span>
              <span>Avid Media Composer</span>
              <span>Sony Vegas Pro</span>
              {/* Duplicate for seamless loop */}
              <span>Adobe Premiere Pro</span>
              <span>After Effects</span>
              <span>DaVinci Resolve</span>
              <span>Final Cut Pro</span>
              <span>Avid Media Composer</span>
              <span>Sony Vegas Pro</span>
            </motion.div>

            {/* Row 2: Right to Left */}
            <motion.div 
              className="flex gap-20 items-center font-bold text-3xl md:text-5xl text-black/80 whitespace-nowrap w-max"
              animate={{ x: ["0%", "-50%"] }}
              transition={{ duration: 45, ease: "linear", repeat: Infinity }}
            >
              <span>Photoshop</span>
              <span>Illustrator</span>
              <span>Lightroom</span>
              <span>Figma</span>
              <span>Canva</span>
              <span>Affinity Photo</span>
              {/* Duplicate for seamless loop */}
              <span>Photoshop</span>
              <span>Illustrator</span>
              <span>Lightroom</span>
              <span>Figma</span>
              <span>Canva</span>
              <span>Affinity Photo</span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 px-6 bg-[#fcfcfc]" id="about">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Why choose us</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-white border border-neutral-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-6">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">Vetted Excellence</h3>
              <p className="text-neutral-600 leading-relaxed">We don't just find anyone; we find the right one. Every freelancer in our collective is hand-picked for their specific skill set.</p>
            </div>
            <div className="p-8 rounded-2xl bg-white border border-neutral-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center mb-6">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">A Single Point of Contact</h3>
              <p className="text-neutral-600 leading-relaxed">Forget juggling multiple emails and deadlines. You talk to us, and we handle the rest.</p>
            </div>
            <div className="p-8 rounded-2xl bg-white border border-neutral-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center mb-6">
                <MonitorPlay className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">Guaranteed Delivery</h3>
              <p className="text-neutral-600 leading-relaxed">We manage the quality and the clock, ensuring your project is delivered exactly as envisioned, every single time.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Scroll-Reactive Stepped Gradient V-Shape */}
      <section ref={vShapeRef} className="w-full bg-white flex flex-col items-center pt-10 pb-20">
        {/* Vertical Line & Glow */}
        <div className="relative w-full flex justify-center h-24 md:h-32">
          <div className="w-[1px] h-full bg-gradient-to-b from-transparent to-[#7ae8ff]"></div>
          <div className="absolute bottom-0 w-16 h-16 bg-[#7ae8ff] blur-[24px] rounded-full opacity-80 translate-y-1/2"></div>
        </div>

        {/* Gradient V-Shape */}
        <div className="relative w-full h-[150px] md:h-[180px] bg-gradient-to-b from-[#7ae8ff] via-[#d98bff] to-[#ffb067] overflow-hidden z-0">
          <div className="absolute -top-full left-0 w-full h-full flex items-stretch">
            {/* Left Filler */}
            <motion.div
              className="flex-1 bg-white"
              style={{ y: useTransform(scrollYProgress, [0, 1], ["0%", "50%"]) }}
            />
            
            {/* Center 7 Bars */}
            {[50, 33.33, 16.66, 0, 16.66, 33.33, 50].map((targetY, i) => {
              const y = useTransform(scrollYProgress, [0, 1], ["0%", `${targetY}%`]);
              
              return (
                <motion.div 
                  key={i}
                  className="w-[14vw] sm:w-[80px] shrink-0 bg-white"
                  style={{ y }}
                />
              )
            })}

            {/* Right Filler */}
            <motion.div
              className="flex-1 bg-white"
              style={{ y: useTransform(scrollYProgress, [0, 1], ["0%", "50%"]) }}
            />
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 px-6 bg-white" id="services">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-12">Services</h2>
              
              <div className="space-y-12">
                <div>
                  <h3 className="text-2xl font-bold mb-6 flex items-center gap-3"><PenTool className="text-[#ff8df2]" /> Design</h3>
                  <ul className="space-y-4 text-neutral-600 text-lg">
                    <li className="flex items-center gap-3"><ArrowRight className="w-5 h-5 text-[#ff8df2]" /> Graphic designing</li>
                    <li className="flex items-center gap-3"><ArrowRight className="w-5 h-5 text-[#ff8df2]" /> Poster making</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-2xl font-bold mb-6 flex items-center gap-3"><Video className="text-[#38bdf8]" /> Media</h3>
                  <ul className="space-y-4 text-neutral-600 text-lg">
                    <li className="flex items-center gap-3"><ArrowRight className="w-5 h-5 text-[#38bdf8]" /> Video editing</li>
                    <li className="flex items-center gap-3"><ArrowRight className="w-5 h-5 text-[#38bdf8]" /> Photo editing</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-[#8aeaff]/30 via-[#83a3ff]/30 to-[#fca6f3]/30 rounded-3xl blur-2xl" />
              <div className="relative h-full min-h-[400px] bg-white rounded-3xl border border-neutral-200 shadow-xl overflow-hidden flex items-center justify-center p-12 text-center">
                <div>
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-neutral-100 mb-6">
                    <Sparkles className="w-10 h-10 text-black" />
                  </div>
                  <h3 className="text-3xl font-bold mb-4">100% Risk Reversal</h3>
                  <p className="text-neutral-600 text-lg">We offer a 100% deposit refund if the client is unsatisfied with the first draft—eliminating the risk for international buyers.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 px-6 bg-[#fcfcfc]" id="how-it-works">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">How it Works</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div className="space-y-10">
              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#8aeaff] to-[#83a3ff] text-black flex items-center justify-center font-bold shrink-0 text-xl">1</div>
                <div>
                  <h4 className="text-2xl font-bold mb-2">Tell Us What You Need</h4>
                  <p className="text-neutral-600 text-lg">Describe your project and timeline. Tell us your vision, and we'll handle the scoping and timeline.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#83a3ff] to-[#fca6f3] text-black flex items-center justify-center font-bold shrink-0 text-xl">2</div>
                <div>
                  <h4 className="text-2xl font-bold mb-2">The Match</h4>
                  <p className="text-neutral-600 text-lg">We pair your specific needs with a vetted specialist from our collective. We assign a vetted expert from our network and set the wheels in motion.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#fca6f3] to-[#fba647] text-black flex items-center justify-center font-bold shrink-0 text-xl">3</div>
                <div>
                  <h4 className="text-2xl font-bold mb-2">The Management</h4>
                  <p className="text-neutral-600 text-lg">We act as your single point of contact, overseeing timelines and quality. You approve the preview and receive the final files.</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-10 rounded-3xl border border-neutral-200 shadow-xl flex flex-col justify-center">
              <h3 className="text-3xl font-bold mb-8">Payment structure</h3>
              <div className="space-y-6">
                <div className="p-6 rounded-2xl bg-neutral-50 border border-neutral-100 flex items-center justify-between">
                  <div>
                    <span className="block font-bold text-xl mb-1">Upfront Deposit</span>
                    <span className="text-neutral-500">To initiate work</span>
                  </div>
                  <span className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#83a3ff] to-[#fca6f3]">50%</span>
                </div>
                <div className="p-6 rounded-2xl bg-neutral-50 border border-neutral-100 flex items-center justify-between">
                  <div>
                    <span className="block font-bold text-xl mb-1">Upon Delivery</span>
                    <span className="text-neutral-500">Of watermarked preview</span>
                  </div>
                  <span className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#fca6f3] to-[#fba647]">50%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Work / Gallery */}
      <section className="py-24 px-6 bg-white" id="work">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-16">Our Work</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Before / After 1 */}
            <div className="rounded-3xl overflow-hidden border border-neutral-200 bg-neutral-50 group cursor-pointer shadow-sm hover:shadow-xl transition-all">
              <div className="aspect-video relative overflow-hidden">
                <img src="https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&q=80&w=1000" alt="Video Editing Before" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="px-8 py-4 bg-white text-black font-bold rounded-full">Play Reel</span>
                </div>
              </div>
              <div className="p-8 flex justify-between items-center bg-white">
                <span className="text-lg font-medium text-neutral-500">Before</span>
                <ArrowRight className="text-neutral-300 w-6 h-6" />
                <span className="text-lg font-bold text-black">After</span>
              </div>
            </div>
            
            {/* Before / After 2 */}
            <div className="rounded-3xl overflow-hidden border border-neutral-200 bg-neutral-50 group cursor-pointer shadow-sm hover:shadow-xl transition-all">
              <div className="aspect-video relative overflow-hidden">
                <img src="https://images.unsplash.com/photo-1600508774634-4e11d34730e2?auto=format&fit=crop&q=80&w=1000" alt="Color Grading Before" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="px-8 py-4 bg-white text-black font-bold rounded-full">View Project</span>
                </div>
              </div>
              <div className="p-8 flex justify-between items-center bg-white">
                <span className="text-lg font-medium text-neutral-500">Before</span>
                <ArrowRight className="text-neutral-300 w-6 h-6" />
                <span className="text-lg font-bold text-black">After</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Join the Team CTA */}
      <section className="py-32 px-6 bg-black text-white text-center relative overflow-hidden" id="join">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#83a3ff]/20 pointer-events-none" />
        <div className="max-w-4xl mx-auto relative z-10">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">Do what you love. <br/>We'll handle the rest.</h2>
          <p className="text-xl text-neutral-400 mb-12 max-w-2xl mx-auto">Join our collective of independent experts and focus entirely on your craft while we find the clients and manage the paperwork.</p>
          <Link to="/for-editors" className="inline-block px-10 py-5 text-lg font-bold text-black bg-white rounded-full hover:scale-105 transition-transform">
            TALK TO US
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white py-16 px-6 border-t border-neutral-200">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-2 text-black mb-6">
              <AnglerFish className="w-8 h-8 text-black" />
              <span className="font-display italic text-2xl tracking-wide font-bold">Lucente</span>
            </Link>
            <p className="text-neutral-500 max-w-sm">
              Hollywood Quality at Bollywood Prices. The professional bridge between elite Indian talent and global brands.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold mb-4 text-black text-lg">Agreements</h4>
            <ul className="space-y-3 text-neutral-500">
              <li><a href="#" className="hover:text-black transition-colors">Contacts</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Disclaimer</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Terms of use</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Privacy policy</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Cookie (Later in the game)</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-4 text-black text-lg">Contracts</h4>
            <ul className="space-y-3 text-neutral-500">
              <li><a href="#" className="hover:text-black transition-colors">Agreement to stop client and freelancer to contact</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Client Agreement</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-neutral-100 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-neutral-400">
          <p>© 2026 Lucente Studios. All rights reserved.</p>
          <p>Scale Target: $1 Million revenue within the first year of operation.</p>
        </div>
      </footer>
    </div>
  );
}

