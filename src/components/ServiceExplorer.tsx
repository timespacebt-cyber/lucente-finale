import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CheckCircle2 } from "lucide-react";

const tabs = ["Short-Form", "YouTube", "Commercial", "Custom"];

const contentData = {
  "Short-Form": [
    {
      title: "Basic",
      price: "$75",
      desc: "Instagram Reels, TikToks, YouTube Shorts",
      features: ["15-60 second edit", "Basic transitions & effects", "Sound design & music", "Text overlays", "1 revision round", "48-hour delivery"],
      popular: false,
    },
    {
      title: "Standard",
      price: "$125",
      desc: "Polished social content with motion graphics",
      features: ["Everything in Basic", "Motion graphics & animations", "Advanced color grading", "Thumbnail design", "2 revision rounds", "24-hour rush available"],
      popular: true,
    },
    {
      title: "Premium",
      price: "$200",
      desc: "Brand content & high-production shorts",
      features: ["Everything in Standard", "Complex effects & compositing", "Custom animations", "Sound mixing & mastering", "3 revision rounds", "Dedicated editor"],
      popular: false,
    },
  ],
  "YouTube": [
    {
      title: "5-10 Minute Video",
      price: "$400",
      desc: "Vlogs, tutorials, product reviews",
      features: ["Full edit with A-roll & B-roll", "Jump cuts & pacing", "Lower thirds & graphics", "Background music", "Color grading", "3-5 day delivery"],
      popular: false,
    },
    {
      title: "10-20 Minute Video",
      price: "$750",
      desc: "In-depth content, storytelling, documentaries",
      features: ["Everything in 5-10 min", "Advanced storytelling structure", "Motion graphics package", "Sound design & mixing", "Multiple camera angles", "5-7 day delivery"],
      popular: true,
    },
    {
      title: "20+ Minute Video",
      price: "Custom",
      desc: "Long-form content, podcasts, masterclasses",
      features: ["Everything in 10-20 min", "Chapter markers & timestamps", "Intro/outro animations", "Podcast clips", "Audiogram versions", "7-10 day delivery"],
      popular: false,
    },
  ],
  "Commercial": [
    {
      title: "Social Media Ad",
      price: "$600",
      desc: "Facebook, Instagram, TikTok ads (15-60 sec)",
      features: ["Multiple aspect ratio versions", "Attention-grabbing hook", "Text overlays & CTAs", "Motion graphics & animations", "Licensed stock footage", "48-72 hour delivery"],
      popular: false,
    },
    {
      title: "Brand/Explainer Video",
      price: "$1,500+",
      desc: "Product demos, explainer videos, brand stories",
      features: ["1-3 minute polished video", "Script consultation", "Professional animations", "Voiceover integration", "Licensed music", "5-7 day delivery"],
      popular: true,
    },
  ],
  "Custom": [
    {
      title: "Enterprise Projects",
      price: "Contact Us",
      desc: "Documentary films, multi-episode series, event coverage",
      features: ["Dedicated project manager", "Custom workflows", "Scalable team", "Priority support", "Flexible revisions", "White-label options"],
      popular: true,
    },
  ],
};

export default function ServiceExplorer() {
  const [activeTab, setActiveTab] = useState(tabs[0]);

  return (
    <section className="py-32 bg-[#0a1a16] relative overflow-hidden snap-start" id="services">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display italic text-[#FFE5E2] mb-6">
            Transparent Pricing for Every Need
          </h2>
          <p className="text-[#FFE5E2]/60 font-light max-w-2xl mx-auto">
            From short-form social content to long-form YouTube videos.
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 rounded-full text-sm font-medium transition-all ${
                activeTab === tab
                  ? "bg-[#FDF1C2] text-[#0a1a16] shadow-[0_0_20px_rgba(253,241,194,0.3)]"
                  : "bg-white/5 text-[#FFE5E2]/70 hover:bg-white/10 border border-white/10"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Cards */}
        <div className="min-h-[600px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center"
            >
              {contentData[activeTab as keyof typeof contentData].map((card, i) => (
                <div
                  key={card.title}
                  className={`relative p-8 rounded-3xl bg-[#0f1c23]/80 backdrop-blur-xl border ${
                    card.popular ? "border-[#FDF1C2]/50" : "border-white/10"
                  } flex flex-col group hover:-translate-y-2 hover:scale-[1.02] hover:border-[#38bdf8]/50 transition-all duration-300`}
                >
                  {/* Glowing Border Effect */}
                  <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[#0ea5e9]/10 to-[#38bdf8]/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                  
                  {card.popular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-[#FDF1C2] text-[#0a1a16] text-xs font-bold uppercase tracking-wider rounded-full shadow-[0_0_15px_rgba(253,241,194,0.5)]">
                      Most Popular
                    </div>
                  )}

                  <div className="mb-8 relative z-10">
                    <h3 className="text-xl font-display italic text-[#FFE5E2] mb-2">{card.title}</h3>
                    <div className="text-3xl font-bold text-[#FDF1C2] mb-4">{card.price}</div>
                    <p className="text-sm text-[#FFE5E2]/60 font-light">{card.desc}</p>
                  </div>

                  <div className="flex-grow space-y-4 mb-8 relative z-10">
                    {card.features.map((feature, j) => (
                      <div key={j} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-[#FDF1C2] shrink-0" />
                        <span className="text-sm text-[#FFE5E2]/80 font-light">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <button
                    className={`w-full py-4 rounded-full text-sm font-medium transition-all relative z-10 ${
                      card.popular
                        ? "bg-[#FDF1C2] text-[#0a1a16] hover:bg-white"
                        : "bg-white/5 text-[#FFE5E2] border border-white/20 hover:border-[#FDF1C2] hover:text-[#FDF1C2]"
                    }`}
                  >
                    Get Started
                  </button>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
