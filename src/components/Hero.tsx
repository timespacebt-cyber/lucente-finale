import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black snap-start">
      {/* 🔱 The 3-Layer Hero Strategy */}
      
      {/* Bottom Layer (The Video) */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-0 z-0 bg-black"
      >
        {/* 
          TO USE YOUR UPLOADED VIDEO:
          1. Open the File Explorer on the left panel.
          2. Upload your video into the "public" folder.
          3. Name it "anglerfish.mp4".
        */}
        <video
          src="/anglerfish.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Middle Layer (The "Deep Sea" Filter) */}
      <div className="absolute inset-0 z-0 bg-[#0a1a16]/70 backdrop-blur-[2px] pointer-events-none" />

      {/* Top Layer (The Content) */}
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
