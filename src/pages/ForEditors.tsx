import { motion } from "motion/react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
import { DollarSign, Calendar, MessageSquareOff, Zap, BookOpen, ShieldCheck } from "lucide-react";

const benefits = [
  { icon: DollarSign, title: "Earn More Than Local Rates", desc: "Work with US, UK, and Australian clients who pay 2-3x what Indian clients offer. $30-60/hour vs ₹500-1000/hour locally." },
  { icon: Calendar, title: "Consistent Monthly Work", desc: "No more feast-or-famine. We match you with clients who need regular editing (weekly or monthly basis). Predictable income." },
  { icon: MessageSquareOff, title: "Zero Client Management", desc: "We handle all communication with clients—briefs, feedback, revisions, payments. You just edit. No awkward conversations, no chasing payments." },
  { icon: Zap, title: "Fast, Reliable Payments", desc: "Get paid within 7 days of completing a project. Every time. Via UPI, bank transfer, or PayPal. No 30-60 day payment terms." },
  { icon: BookOpen, title: "Level Up Your Skills", desc: "Work with international clients means exposure to global standards. Build a world-class portfolio. Get feedback from our team." },
  { icon: ShieldCheck, title: "Fair Treatment & Respect", desc: "We value your expertise. Clear project briefs, reasonable revision requests, no scope creep. You're a partner, not just a vendor." },
];

export default function ForEditors() {
  return (
    <main className="bg-[#0a1a16] min-h-screen font-sans text-[#FFE5E2] selection:bg-[#FDF1C2] selection:text-[#0a1a16]">
      <Navbar />
      
      {/* Hero */}
      <section className="pt-48 pb-32 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0f1c23] to-[#0a1a16] z-0" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-display italic text-[#FFE5E2] mb-8 leading-tight"
          >
            Join Our Network of World-Class Video Editors
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-[#FFE5E2]/70 font-light mb-12 max-w-2xl mx-auto"
          >
            Work with international clients, get paid fairly, skip the client drama. We handle sales, communication, and payments—you focus on editing.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <a href="#apply" className="px-8 py-4 text-lg font-medium text-[#0a1a16] bg-[#FDF1C2] rounded-full hover:scale-105 hover:bg-white transition-all shadow-[0_0_20px_rgba(253,241,194,0.3)]">
              Apply Now
            </a>
            <a href="#benefits" className="px-8 py-4 text-lg font-medium text-[#FFE5E2] border border-white/20 rounded-full hover:scale-105 hover:border-[#FDF1C2] hover:text-[#FDF1C2] transition-all bg-white/5 backdrop-blur-md">
              See Open Opportunities
            </a>
          </motion.div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24 bg-[#0f1c23] border-y border-white/5" id="benefits">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-display italic text-center mb-16">Why Top Editors Choose to Work With Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, i) => (
              <motion.div 
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="p-8 rounded-3xl bg-[#0a1a16]/50 border border-white/5 hover:border-[#FDF1C2]/20 transition-colors group"
              >
                <benefit.icon className="w-10 h-10 text-[#FDF1C2] mb-6 group-hover:scale-110 transition-transform" strokeWidth={1.5} />
                <h3 className="text-xl font-display italic mb-4">{benefit.title}</h3>
                <p className="text-sm text-[#FFE5E2]/60 font-light leading-relaxed">{benefit.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-32 bg-[#0a1a16]" id="apply">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display italic mb-6">Ready to Join? Apply Now</h2>
            <p className="text-[#FFE5E2]/60 font-light">Takes 5 minutes. We'll review and respond within 48 hours.</p>
          </div>

          <form className="space-y-8 bg-[#0f1c23]/50 p-8 md:p-12 rounded-3xl border border-white/10 backdrop-blur-xl">
            <div className="space-y-6">
              <h3 className="text-xl font-display italic text-[#FDF1C2]">Personal Info</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-[#FFE5E2]/80 mb-2">Full Name *</label>
                  <input type="text" className="w-full bg-[#0a1a16] border border-white/10 rounded-xl px-4 py-3 text-[#FFE5E2] focus:outline-none focus:border-[#FDF1C2]/50 transition-colors" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#FFE5E2]/80 mb-2">Email Address *</label>
                  <input type="email" className="w-full bg-[#0a1a16] border border-white/10 rounded-xl px-4 py-3 text-[#FFE5E2] focus:outline-none focus:border-[#FDF1C2]/50 transition-colors" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#FFE5E2]/80 mb-2">Phone Number *</label>
                  <input type="tel" className="w-full bg-[#0a1a16] border border-white/10 rounded-xl px-4 py-3 text-[#FFE5E2] focus:outline-none focus:border-[#FDF1C2]/50 transition-colors" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#FFE5E2]/80 mb-2">City, Country *</label>
                  <input type="text" className="w-full bg-[#0a1a16] border border-white/10 rounded-xl px-4 py-3 text-[#FFE5E2] focus:outline-none focus:border-[#FDF1C2]/50 transition-colors" required />
                </div>
              </div>
            </div>

            <div className="space-y-6 pt-6 border-t border-white/10">
              <h3 className="text-xl font-display italic text-[#FDF1C2]">Portfolio</h3>
              <div>
                <label className="block text-sm font-medium text-[#FFE5E2]/80 mb-2">Portfolio Link (YouTube, Behance, Drive) *</label>
                <input type="url" className="w-full bg-[#0a1a16] border border-white/10 rounded-xl px-4 py-3 text-[#FFE5E2] focus:outline-none focus:border-[#FDF1C2]/50 transition-colors" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#FFE5E2]/80 mb-2">What style would you describe your editing as?</label>
                <textarea rows={3} className="w-full bg-[#0a1a16] border border-white/10 rounded-xl px-4 py-3 text-[#FFE5E2] focus:outline-none focus:border-[#FDF1C2]/50 transition-colors"></textarea>
              </div>
            </div>

            <button type="submit" className="w-full py-4 text-lg font-medium text-[#0a1a16] bg-[#FDF1C2] rounded-xl hover:bg-white transition-all shadow-[0_0_20px_rgba(253,241,194,0.3)] mt-8">
              Submit Application
            </button>
            <p className="text-xs text-center text-[#FFE5E2]/40 mt-4">
              We review all applications within 48 hours. If your portfolio matches our quality standards, we'll reach out via email to schedule the paid trial project.
            </p>
          </form>
        </div>
      </section>

      <Footer />
    </main>
  );
}
