import { motion } from "motion/react";
import { MessageSquare, Users, PenTool, CheckCircle } from "lucide-react";

const steps = [
  {
    icon: MessageSquare,
    title: "Tell Us What You Need",
    description: "Quick call or 2-minute brief for project understanding.",
  },
  {
    icon: Users,
    title: "The Perfect Match",
    description: "Pair with a vetted specialist from the collective.",
  },
  {
    icon: PenTool,
    title: "Project Comes to Life",
    description: "We manage the process and quality; you stay updated.",
  },
  {
    icon: CheckCircle,
    title: "Stress-Free Delivery",
    description: "Review and approve final results on time.",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-32 bg-[#0a1a16] relative overflow-hidden snap-start" id="how-it-works">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-24"
        >
          <h2 className="text-4xl md:text-5xl font-display italic text-[#FFE5E2] mb-6">
            Your Journey With Us
          </h2>
          <p className="text-[#FFE5E2]/60 font-light max-w-2xl mx-auto">
            A seamless process designed to save you time and deliver exceptional results.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          {/* Connecting Line */}
          <div className="hidden md:block absolute top-12 left-1/8 right-1/8 h-px bg-gradient-to-r from-transparent via-[#FDF1C2]/20 to-transparent" />

          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
              className="relative flex flex-col items-center text-center group"
            >
              <div className="w-24 h-24 rounded-full bg-[#0f1c23] border border-white/10 flex items-center justify-center mb-8 relative z-10 group-hover:scale-110 transition-transform duration-500 shadow-[0_0_30px_rgba(253,241,194,0.05)]">
                <step.icon className="w-10 h-10 text-[#FDF1C2]" strokeWidth={1.5} />
                <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-[#FDF1C2] text-[#0a1a16] flex items-center justify-center font-bold text-sm shadow-lg">
                  {i + 1}
                </div>
              </div>
              <h3 className="text-xl font-display italic text-[#FFE5E2] mb-4">
                {step.title}
              </h3>
              <p className="text-[#FFE5E2]/60 font-light leading-relaxed max-w-xs">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
