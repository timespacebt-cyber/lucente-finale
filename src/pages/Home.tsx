import { useState } from "react";
import { AnimatePresence } from "motion/react";
import Loader from "../components/Loader";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import TrustBar from "../components/TrustBar";
import Mission from "../components/Mission";
import ServiceExplorer from "../components/ServiceExplorer";
import Gallery from "../components/Gallery";
import HowItWorks from "../components/HowItWorks";
import Footer from "../components/Footer";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <main className="bg-[#0a1a16] min-h-screen font-sans text-[#FFE5E2] selection:bg-[#FDF1C2] selection:text-[#0a1a16] overflow-x-hidden">
      <AnimatePresence mode="wait">
        {isLoading && <Loader onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      <div style={{ opacity: isLoading ? 0 : 1, transition: "opacity 0.5s ease-out" }}>
        <Navbar />
        <Hero />
        <TrustBar />
        <Mission />
        <ServiceExplorer />
        <Gallery />
        <HowItWorks />
        <Footer />
      </div>
    </main>
  );
}
