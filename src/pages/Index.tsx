import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import ComputeEconomy from "@/components/ComputeEconomy";
import Tokenomics from "@/components/Tokenomics";
import Roadmap from "@/components/Roadmap";
import Community from "@/components/Community";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { SparklesCore } from "@/components/ui/sparkles";

const Index = () => {
  return (
    <div className="min-h-screen bg-black text-[#EAFDF7] relative">
      {/* Sparkles Background for entire site except footer */}
      <div className="absolute inset-0 z-0">
        <SparklesCore
          id="tsparticles"
          background="transparent"
          minSize={0.4}
          maxSize={1.2}
          particleDensity={60}
          className="w-full h-full"
          particleColor="#00FFB2"
        />
      </div>
      
      {/* Content with relative z-index */}
      <div className="relative z-10">
        <Navigation />
        <Hero />
        <About />
        <ComputeEconomy />
        <Tokenomics />
        <Roadmap />
        <Community />
        <Contact />
      </div>
      
      {/* Footer without sparkle background */}
      <div className="relative z-20">
        <Footer />
      </div>
    </div>
  );
};

export default Index;
