import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

const icons = [
  { label: "Ps", name: "Photoshop" },
  { label: "Pr", name: "Premiere" },
  { label: "Ae", name: "After Effects" },
  { label: "Lr", name: "Lightroom" },
  { label: "Ai", name: "Illustrator" },
  { label: "Fi", name: "Figma" },
  { label: "Wf", name: "Webflow" },
  { label: "Dv", name: "DaVinci" },
];

export default function TrustBar() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "center center"]
  });

  const clipRight = useTransform(scrollYProgress, [0, 1], [100, 0]);
  const clipPath = useTransform(clipRight, (val) => `inset(0 ${val}% 0 0)`);
  const lineLeft = useTransform(clipRight, (val) => `${100 - val}%`);
  const lineOpacity = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0, 1, 1, 0]);

  return (
    <section ref={containerRef} className="py-24 bg-[#0a1a16] border-t border-white/5 relative overflow-hidden snap-start">
      {/* Background Text Reveal */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none overflow-hidden select-none">
        <div className="relative inline-block">
          {/* Ghost Text */}
          <div className="text-[18vw] font-display italic font-bold text-[#0ea5e9]/5 tracking-tighter leading-none">
            LUCENTE
          </div>
          {/* Lit Text */}
          <motion.div 
            className="absolute top-0 left-0 text-[18vw] font-display italic font-bold text-[#38bdf8]/15 tracking-tighter leading-none"
            style={{ clipPath }}
          >
            LUCENTE
          </motion.div>
          {/* Photon Line */}
          <motion.div 
            className="absolute top-[-10%] bottom-[-10%] w-[2px] bg-[#7dd3fc] shadow-[0_0_30px_#38bdf8,0_0_10px_#ffffff]"
            style={{ left: lineLeft, opacity: lineOpacity }}
          />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-sm font-medium text-[#FDF1C2] uppercase tracking-widest mb-6">
              Who We Serve
            </h3>
            <div className="space-y-6">
              <div>
                <h4 className="text-lg font-display italic text-[#FFE5E2] mb-2">Lifestyle</h4>
                <p className="text-[#FFE5E2]/60 font-light leading-relaxed">
                  Cafes • Gyms • Salons • Restaurants • Local Shops
                </p>
              </div>
              <div className="h-px w-full bg-gradient-to-r from-white/10 to-transparent" />
              <div>
                <h4 className="text-lg font-display italic text-[#FFE5E2] mb-2">Digital</h4>
                <p className="text-[#FFE5E2]/60 font-light leading-relaxed">
                  Content Creators • E-commerce • Startups • Real Estate
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <h3 className="text-sm font-medium text-[#FDF1C2] uppercase tracking-widest mb-8 md:text-right">
              Our Creative Bench
            </h3>
            <div className="flex flex-wrap gap-4 md:justify-end">
              {icons.map((icon, i) => (
                <motion.div
                  key={icon.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  whileHover={{ scale: 1.1, y: -5 }}
                  className="w-14 h-14 rounded-xl bg-[#0f1c23] border border-white/10 flex items-center justify-center group relative cursor-pointer shadow-[0_4px_20px_rgba(0,0,0,0.5)]"
                >
                  <span className="font-display italic text-xl text-[#FFE5E2]/80 group-hover:text-[#FDF1C2] transition-colors">
                    {icon.label}
                  </span>
                  <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity text-xs text-[#FFE5E2]/60 whitespace-nowrap">
                    {icon.name}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#0ea5e9] rounded-full blur-[150px] opacity-10 pointer-events-none" />
    </section>
  );
}
