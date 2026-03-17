import { motion } from "motion/react";
import { Clock, TrendingUp, HeartHandshake } from "lucide-react";
import VideoPlayer from "./VideoPlayer";

const reasons = [
  {
    icon: Clock,
    title: "Save Time",
    description: "Stop searching for freelancers. We instantly match you with vetted experts.",
  },
  {
    icon: TrendingUp,
    title: "Get Results",
    description: "High-end deliverables that elevate your brand and drive engagement.",
  },
  {
    icon: HeartHandshake,
    title: "No Stress",
    description: "One point of contact. We manage the project, timelines, and quality.",
  },
];

export default function Mission() {
  return (
    <section className="py-32 bg-black relative overflow-hidden snap-start">
      {/* Background Video with Fade */}
      <div 
        className="absolute inset-0 w-full h-full z-0 pointer-events-none"
        style={{
          maskImage: 'linear-gradient(to bottom, transparent 0%, black 20%, black 80%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 20%, black 80%, transparent 100%)'
        }}
      >
        <VideoPlayer 
          src="https://stream.mux.com/9JXDljEVWYwWu01PUkAemafDugK89o01BR6zqJ3aS9u00A.m3u8"
          className="w-full h-full object-cover opacity-80"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-4xl mx-auto mb-24"
        >
          <h2 className="text-4xl md:text-6xl font-display italic text-[#FFE5E2] leading-tight mb-8">
            "The best work comes from the right people. You focus on your business — we'll handle the rest."
          </h2>
          <div className="w-24 h-px bg-[#FDF1C2]/30 mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {reasons.map((reason, i) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
              className="p-8 rounded-3xl bg-[#0a1a16]/50 border border-white/5 backdrop-blur-xl relative group hover:border-[#FDF1C2]/20 transition-colors"
            >
              <div className="w-16 h-16 rounded-2xl bg-[#0f1c23] flex items-center justify-center mb-8 border border-white/10 group-hover:scale-110 transition-transform shadow-[0_0_30px_rgba(253,241,194,0.05)]">
                <reason.icon className="w-8 h-8 text-[#FDF1C2]" strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-display italic text-[#FFE5E2] mb-4">
                {reason.title}
              </h3>
              <p className="text-[#FFE5E2]/60 font-light leading-relaxed">
                {reason.description}
              </p>
              
              {/* Hover Glow */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-b from-[#FDF1C2]/0 to-[#FDF1C2]/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
