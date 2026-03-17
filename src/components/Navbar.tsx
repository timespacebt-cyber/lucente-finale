import { useState } from "react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { AnglerFish } from "./AnglerFish";
import { Sparkles, Crown } from "lucide-react";

export default function Navbar() {
  const [animKey, setAnimKey] = useState(0);
  const [isFunMode, setIsFunMode] = useState(false);

  const handleLogoClick = () => {
    setAnimKey(prev => prev + 1);
  };

  const toggleMode = () => {
    setIsFunMode(!isFunMode);
    if (!isFunMode) {
      window.location.href = "/fun-mode";
    }
  };

  return (
    <div className="fixed top-0 left-0 w-full flex justify-center z-50 pointer-events-none mt-4">
      <motion.nav
        key={animKey}
        initial={{ width: "64px", opacity: 0, y: -50 }}
        animate={{ 
          width: ["64px", "64px", "90%"],
          opacity: [0, 1, 1],
          y: [-50, 0, 0]
        }}
        transition={{ 
          duration: 1.5, 
          times: [0, 0.35, 1], 
          ease: [ [0.175, 0.885, 0.32, 1.2], [0.65, 0, 0.35, 1] ] 
        }}
        className="max-w-7xl h-16 bg-[#0a1a16]/80 backdrop-blur-2xl border border-white/10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)] rounded-full relative pointer-events-auto flex justify-center overflow-hidden"
      >
        {/* Gradient Border Overlay */}
        <div className="absolute inset-0 rounded-full border border-transparent bg-gradient-to-r from-[#0ea5e9]/30 via-[#38bdf8]/10 to-[#0ea5e9]/30 [mask-image:linear-gradient(#fff_0_0)] [mask-composite:exclude] pointer-events-none" />
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0, duration: 0.5 }}
          className="flex items-center justify-between h-full px-6 relative z-10 w-[90vw] max-w-7xl shrink-0"
        >
          <Link to="/" onClick={handleLogoClick} className="flex items-center gap-2 text-[#FFE5E2] group shrink-0">
            <AnglerFish className="w-8 h-8 text-[#0ea5e9] group-hover:scale-110 transition-transform drop-shadow-[0_0_10px_rgba(14,165,233,0.5)]" />
            <span className="font-display italic text-xl tracking-wide">Lucente</span>
          </Link>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-[#FFE5E2]/80 shrink-0">
            <Link to="/#services" className="hover:text-white hover:scale-105 transition-all">Services</Link>
            <Link to="/#how-it-works" className="hover:text-white hover:scale-105 transition-all">How it Works</Link>
            <Link to="/#work" className="hover:text-white hover:scale-105 transition-all">Work</Link>
            <Link to="/#about" className="hover:text-white hover:scale-105 transition-all">About</Link>
            <Link to="/for-editors" className="hover:text-white hover:scale-105 transition-all">Join the Team</Link>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <button
              onClick={toggleMode}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-all text-sm font-medium"
            >
              {isFunMode ? (
                <>
                  <Crown className="w-4 h-4 text-[#FDF1C2]" />
                  <span className="text-[#FDF1C2]">Premium Mode</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-[#0ea5e9]" />
                  <span className="text-[#0ea5e9]">Fun Mode</span>
                </>
              )}
            </button>

            <Link
              to="/for-clients"
              className="hidden md:block px-5 py-2.5 text-sm font-medium text-white bg-gradient-to-r from-[#0ea5e9] to-[#38bdf8] rounded-full hover:scale-105 hover:shadow-[0_0_20px_rgba(56,189,248,0.4)] transition-all"
            >
              Create a Project
            </Link>
            <a
              href="#contact"
              className="px-5 py-2.5 text-sm font-medium text-[#FFE5E2] border border-white/20 rounded-full hover:scale-105 hover:border-[#38bdf8] hover:text-[#38bdf8] transition-all"
            >
              Talk To Us
            </a>
          </div>
        </motion.div>
      </motion.nav>
    </div>
  );
}
