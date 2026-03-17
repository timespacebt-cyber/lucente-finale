import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Instagram, Linkedin, MessageCircle } from "lucide-react";
import { AnglerFish } from "./AnglerFish";

export default function Footer() {
  return (
    <footer className="bg-[#0f1c23] pt-32 pb-12 relative overflow-hidden snap-start" id="contact">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center mb-32"
        >
          <h2 className="text-5xl md:text-7xl font-display italic text-[#FFE5E2] mb-8 leading-tight">
            Ready to scale your content <br className="hidden md:block" />
            without the hassle?
          </h2>
          <Link
            to="/for-clients"
            className="inline-block px-10 py-5 text-xl font-medium text-[#0a1a16] bg-[#FDF1C2] rounded-full hover:scale-105 hover:bg-white transition-all shadow-[0_0_30px_rgba(253,241,194,0.4)]"
          >
            Start Your Project
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-24">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 text-[#FFE5E2] mb-6 group">
              <AnglerFish className="w-10 h-10 text-[#0ea5e9] group-hover:scale-110 transition-transform drop-shadow-[0_0_10px_rgba(14,165,233,0.5)]" />
              <span className="font-display italic text-2xl tracking-wide">Lucente</span>
            </Link>
            <p className="text-[#FFE5E2]/60 font-light mb-8 max-w-xs">
              World-Class Video Editing, Accessible Pricing. Based in India, serving the world.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#FDF1C2] hover:text-[#0a1a16] transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#FDF1C2] hover:text-[#0a1a16] transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#FDF1C2] hover:text-[#0a1a16] transition-colors">
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-medium text-[#FDF1C2] mb-6 uppercase tracking-wider text-sm">For Clients</h4>
            <ul className="space-y-4 text-[#FFE5E2]/70 font-light">
              <li><Link to="/for-clients#pricing" className="hover:text-[#FDF1C2] transition-colors">Services & Pricing</Link></li>
              <li><Link to="/#how-it-works" className="hover:text-[#FDF1C2] transition-colors">How It Works</Link></li>
              <li><Link to="/#work" className="hover:text-[#FDF1C2] transition-colors">Portfolio</Link></li>
              <li><Link to="/for-clients#pricing" className="hover:text-[#FDF1C2] transition-colors">Book a Consultation</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-medium text-[#FDF1C2] mb-6 uppercase tracking-wider text-sm">For Editors</h4>
            <ul className="space-y-4 text-[#FFE5E2]/70 font-light">
              <li><Link to="/for-editors#benefits" className="hover:text-[#FDF1C2] transition-colors">Why Join Us</Link></li>
              <li><Link to="/for-editors#benefits" className="hover:text-[#FDF1C2] transition-colors">Rates & Payments</Link></li>
              <li><Link to="/for-editors#apply" className="hover:text-[#FDF1C2] transition-colors">Apply Now</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-medium text-[#FDF1C2] mb-6 uppercase tracking-wider text-sm">Legal</h4>
            <ul className="space-y-4 text-[#FFE5E2]/70 font-light">
              <li><a href="#" className="hover:text-[#FDF1C2] transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-[#FDF1C2] transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-[#FDF1C2] transition-colors">Refund Policy</a></li>
              <li><a href="#" className="hover:text-[#FDF1C2] transition-colors">Client Agreement</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-[#FFE5E2]/40 font-light">
          <p>© 2026 Lucente Studios. All rights reserved.</p>
          <p>Made with ❤️ in Hyderabad, India</p>
        </div>
      </div>
    </footer>
  );
}
