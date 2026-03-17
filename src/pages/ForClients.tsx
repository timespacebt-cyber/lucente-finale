import { motion } from "motion/react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
import { Video, Smartphone, ShoppingBag, Briefcase, Mic, Building2, CheckCircle2, XCircle } from "lucide-react";

const clients = [
  { icon: Video, title: "YouTube Creators", desc: "10k-1M+ subscribers", what: "Weekly video editing, thumbnails, shorts" },
  { icon: Smartphone, title: "Social Media Influencers", desc: "Instagram, TikTok, Twitter", what: "Daily Reels, Stories, TikToks" },
  { icon: ShoppingBag, title: "E-commerce Brands", desc: "Shopify, Amazon sellers", what: "Product videos, ads, UGC content" },
  { icon: Briefcase, title: "Marketing Agencies", desc: "Digital marketing firms", what: "White-label editing for client campaigns" },
  { icon: Mic, title: "Podcasters", desc: "Audio & video podcasts", what: "Full episodes, clips, audiograms" },
  { icon: Building2, title: "Businesses & Startups", desc: "SaaS, services, B2B", what: "Explainers, demos, training videos" },
];

const retainers = [
  {
    title: "Starter",
    bestFor: "New YouTubers, small brands",
    price: "$1,200/mo",
    save: "Save 20%",
    features: ["4 YouTube videos (up to 10 min)", "OR 15 short-form videos", "Priority support", "Dedicated editor", "48-hour turnaround", "2 revisions per video", "Monthly strategy call"],
    popular: false,
  },
  {
    title: "Growth",
    bestFor: "Established creators, growing brands",
    price: "$2,800/mo",
    save: "Save 25%",
    features: ["8 YouTube videos (up to 15 min)", "OR 30 short-form videos", "Thumbnail design (8/month)", "Video titles & descriptions", "Social media clips from videos", "24-hour rush available", "Weekly check-ins"],
    popular: true,
  },
  {
    title: "Scale",
    bestFor: "Full-time creators, agencies, brands",
    price: "$6,500/mo",
    save: "Save 30%",
    features: ["20 YouTube videos", "OR 60 short-form videos", "Dedicated editor + backup", "Account manager", "Same-day rush delivery", "Unlimited minor revisions", "Custom graphics package"],
    popular: false,
  },
];

export default function ForClients() {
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
            Video Editing That Scales With Your Growth
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-[#FFE5E2]/70 font-light mb-12 max-w-2xl mx-auto"
          >
            From YouTube creators to Fortune 500 brands—we handle video editing so you can focus on creating content that converts.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <a href="#pricing" className="px-8 py-4 text-lg font-medium text-[#0a1a16] bg-[#FDF1C2] rounded-full hover:scale-105 hover:bg-white transition-all shadow-[0_0_20px_rgba(253,241,194,0.3)]">
              View Pricing
            </a>
            <Link to="/#work" className="px-8 py-4 text-lg font-medium text-[#FFE5E2] border border-white/20 rounded-full hover:scale-105 hover:border-[#FDF1C2] hover:text-[#FDF1C2] transition-all bg-white/5 backdrop-blur-md">
              See Our Work
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Who We Serve */}
      <section className="py-24 bg-[#0f1c23] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-display italic text-center mb-16">Trusted by Content Creators & Brands Worldwide</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {clients.map((client, i) => (
              <motion.div 
                key={client.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="p-8 rounded-3xl bg-[#0a1a16]/50 border border-white/5 hover:border-[#FDF1C2]/20 transition-colors group"
              >
                <client.icon className="w-10 h-10 text-[#FDF1C2] mb-6 group-hover:scale-110 transition-transform" strokeWidth={1.5} />
                <h3 className="text-xl font-display italic mb-2">{client.title}</h3>
                <p className="text-sm text-[#FDF1C2]/80 mb-4">{client.desc}</p>
                <p className="text-sm text-[#FFE5E2]/60 font-light">{client.what}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Retainers */}
      <section className="py-32 bg-[#0a1a16]" id="pricing">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-display italic mb-6">Save 15-25% With Monthly Retainers</h2>
            <p className="text-[#FFE5E2]/60 font-light max-w-2xl mx-auto">Perfect for creators and brands with regular content needs.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {retainers.map((pkg, i) => (
              <motion.div 
                key={pkg.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                className={`relative p-8 rounded-3xl backdrop-blur-xl border ${pkg.popular ? 'bg-[#0f1c23] border-[#FDF1C2]/50 shadow-[0_0_40px_rgba(253,241,194,0.1)]' : 'bg-[#0f1c23]/50 border-white/10'} flex flex-col`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-[#FDF1C2] text-[#0a1a16] text-xs font-bold uppercase tracking-wider rounded-full shadow-[0_0_15px_rgba(253,241,194,0.5)]">
                    Most Popular
                  </div>
                )}
                <div className="mb-8">
                  <h3 className="text-2xl font-display italic mb-2">{pkg.title}</h3>
                  <p className="text-sm text-[#FFE5E2]/60 font-light mb-6">{pkg.bestFor}</p>
                  <div className="text-4xl font-bold text-[#FDF1C2] mb-2">{pkg.price}</div>
                  <div className="text-sm font-medium text-emerald-400">{pkg.save}</div>
                </div>
                <div className="flex-grow space-y-4 mb-8">
                  {pkg.features.map((feature, j) => (
                    <div key={j} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#FDF1C2] shrink-0" />
                      <span className="text-sm text-[#FFE5E2]/80 font-light">{feature}</span>
                    </div>
                  ))}
                </div>
                <button className={`w-full py-4 rounded-full text-sm font-medium transition-all ${pkg.popular ? 'bg-[#FDF1C2] text-[#0a1a16] hover:bg-white' : 'bg-white/5 text-[#FFE5E2] border border-white/20 hover:border-[#FDF1C2] hover:text-[#FDF1C2]'}`}>
                  Get Started
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
