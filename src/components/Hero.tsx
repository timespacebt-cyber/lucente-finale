import { motion } from "motion/react";
import VideoPlayer from "./VideoPlayer";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0a1a16] snap-start">
      {/* Video Background Layer */}
      <div className="absolute inset-0 z-0">
        <VideoPlayer
          src="https://stream.mux.com/T6oQJQ02cQ6N01TR6iHwZkKFkbepS34dkkIc9iukgy400g.m3u8"
          className="w-full h-full object-cover opacity-60 mix-blend-screen"
        />
        {/* Video Overlay */}
        <div className="absolute inset-0 bg-[#0a1a16]/60 backdrop-blur-[2px]" />
        
        {/* Decorative Gradients */}
        <div className="absolute top-[-20%] left-[20%] w-[600px] h-[600px] bg-[#FDF1C2]/10 blur-[120px] mix-blend-screen rounded-full pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[20%] w-[500px] h-[500px] bg-[#FFE5E2]/10 blur-[120px] mix-blend-screen rounded-full pointer-events-none" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center mt-20 space-y-12 flex flex-col items-center">
        {/* Pre-headline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md"
        >
          <span className="w-2 h-2 rounded-full bg-[#FDF1C2] animate-pulse" />
          <span className="text-sm font-medium text-[#FFE5E2]/80 uppercase tracking-wider">
            Where Innovation Meets Execution
          </span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-6xl sm:text-8xl lg:text-[110px] font-display italic text-transparent bg-clip-text bg-gradient-to-b from-[#FFE5E2] via-[#FFE5E2] to-[#FDF1C2]/60 leading-[0.9] tracking-tighter"
        >
          Great Work,<br />Without the Search
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-lg sm:text-[20px] text-[#FFE5E2] leading-[1.65] max-w-xl mx-auto font-sans font-light"
        >
          You bring the vision, we bring the people — from logos to full products,
          describe your projects and we do the rest.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          {/* Primary Button */}
          <Link
            to="/for-clients"
            className="group flex items-center gap-4 pl-6 pr-2 py-2 rounded-full bg-[#FDF1C2] hover:bg-white transition-all shadow-[0_0_20px_rgba(253,241,194,0.15)] hover:shadow-[0_0_20px_rgba(253,241,194,0.3)] hover:scale-105"
          >
            <span className="font-medium text-lg text-[#0a1a16] font-sans">Create a Project</span>
            <div className="w-10 h-10 rounded-full bg-[#0a1a16] group-hover:bg-[#0f1c23] flex items-center justify-center transition-colors">
              <ArrowRight className="w-5 h-5 text-[#FDF1C2]" />
            </div>
          </Link>

          {/* Secondary Button */}
          <a
            href="#contact"
            className="group flex items-center gap-2 px-4 py-2 rounded-lg text-[#FFE5E2]/70 hover:text-[#FFE5E2] backdrop-blur-sm hover:bg-white/5 transition-all font-sans"
          >
            Talk To Us
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
