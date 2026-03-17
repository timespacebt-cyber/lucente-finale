import { motion } from "motion/react";
import { useState } from "react";

const works = [
  { id: 1, title: "Tech Review Channel", category: "YouTube", image: "https://picsum.photos/seed/tech/800/600" },
  { id: 2, title: "Fitness Brand", category: "Social Media", image: "https://picsum.photos/seed/fitness/800/600" },
  { id: 3, title: "E-commerce Ad", category: "Commercial", image: "https://picsum.photos/seed/ecommerce/800/600" },
  { id: 4, title: "Business Podcast", category: "YouTube", image: "https://picsum.photos/seed/podcast/800/600" },
  { id: 5, title: "Creator Daily", category: "Social Media", image: "https://picsum.photos/seed/creator/800/600" },
  { id: 6, title: "SaaS Explainer", category: "Commercial", image: "https://picsum.photos/seed/saas/800/600" },
];

export default function Gallery() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section className="py-32 bg-[#0f1c23] relative overflow-hidden snap-start" id="work">
      <div className="max-w-7xl mx-auto px-6 relative z-10 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-display italic text-[#FFE5E2] mb-6">
            See What We've Created
          </h2>
          <p className="text-[#FFE5E2]/60 font-light max-w-2xl">
            A glimpse into our collective's best work across industries.
          </p>
        </motion.div>
      </div>

      {/* Endless Marquee */}
      <div
        className="relative w-full overflow-hidden flex"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <motion.div
          className="flex gap-8 px-4"
          animate={{ x: isHovered ? "0%" : "-50%" }}
          transition={{
            duration: 40,
            ease: "linear",
            repeat: Infinity,
            repeatType: "loop",
          }}
          style={{ width: "fit-content" }}
        >
          {/* Duplicate array for seamless loop */}
          {[...works, ...works].map((work, i) => (
            <div
              key={`${work.id}-${i}`}
              className="relative w-[300px] md:w-[400px] h-[400px] md:h-[500px] rounded-3xl overflow-hidden group cursor-pointer shrink-0"
              style={{ perspective: "1000px" }}
            >
              <motion.div
                className="w-full h-full relative"
                whileHover={{ rotateY: 5, translateZ: 20 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              >
                <img
                  src={work.image}
                  alt={work.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a1a16]/90 via-[#0a1a16]/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
                
                {/* Content Reveal */}
                <div className="absolute bottom-0 left-0 w-full p-8 translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                  <div className="inline-block px-3 py-1 bg-[#FDF1C2] text-[#0a1a16] text-xs font-bold uppercase tracking-wider rounded-full mb-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    {work.category}
                  </div>
                  <h3 className="text-2xl font-display italic text-[#FFE5E2] opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
                    {work.title}
                  </h3>
                </div>
              </motion.div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
