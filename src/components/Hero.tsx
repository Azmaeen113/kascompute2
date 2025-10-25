import { ArrowDown, Cpu, Zap, Globe, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SparklesCore } from "@/components/ui/sparkles";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen bg-black pt-16"
    >
      {/* Sparkles Background for Hero */}
      <div className="absolute inset-0 z-0">
        <SparklesCore
          id="tsparticles-hero"
          background="transparent"
          minSize={0.4}
          maxSize={1.2}
          particleDensity={80}
          className="w-full h-full"
          particleColor="#00FFB2"
        />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto text-center">
          {/* Logo Display */}
          <div className="flex justify-center mb-3">
            <div className="w-40 h-40 md:w-48 md:h-48 rounded-2xl flex items-center justify-center animate-float">
              <img 
                src="/logo.png" 
                alt="KASCompute Logo" 
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          {/* Tagline */}
          <div className="text-sm md:text-base text-[#00FFB2] font-medium mb-2">
            Decentralized Compute Power — Powered by Kaspa
          </div>

          {/* Main Headline */}
          <h1 className="text-xl md:text-3xl lg:text-4xl font-bold leading-tight text-[#EAFDF7] mb-3">
            <span className="text-gradient">Turning idle GPUs & CPUs</span>
            <br />
            <span className="text-gradient">into decentralized</span>
            <br />
            <span className="text-gradient">compute power</span>
          </h1>

          {/* Token Symbol */}
          <div className="inline-block glass-card px-6 py-3 rounded-2xl animate-pulse-glow mb-4">
            <div className="text-2xl md:text-3xl font-bold text-gradient">$KCT</div>
            <div className="text-xs text-[#EAFDF7] mt-1 opacity-70">KASCompute Token</div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-2 justify-center items-center mb-4">
            <Button
              size="lg"
              className="bg-gradient-to-r from-[#00FFB2] to-[#1EE6A8] text-black font-medium text-base px-6 py-4 hover:shadow-2xl hover:shadow-[#00FFB2]/50 transition-all hover:scale-105 kaspa-glow"
            >
              <Zap className="mr-2" size={18} />
              Read Whitepaper
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-[#00FFB2] text-[#00FFB2] hover:bg-[#00FFB2]/10 font-medium text-base px-6 py-4 glass-card"
            >
              <Globe className="mr-2" size={18} />
              Join Telegram
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-[#1EE6A8] text-[#1EE6A8] hover:bg-[#1EE6A8]/10 font-medium text-base px-6 py-4 glass-card"
            >
              <Cpu className="mr-2" size={18} />
              Become a Provider
            </Button>
          </div>

          {/* Key Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 max-w-4xl mx-auto">
            <div className="glass-card p-4 rounded-xl hover:scale-105 transition-transform">
              <div className="w-10 h-10 bg-gradient-to-br from-[#00FFB2] to-[#1EE6A8] rounded-lg flex items-center justify-center mx-auto mb-3">
                <Cpu className="w-5 h-5 text-black" />
              </div>
              <div className="text-lg font-bold text-[#EAFDF7] mb-1">Fast</div>
              <div className="text-xs text-[#EAFDF7] opacity-70">Kaspa's blockDAG speed</div>
            </div>
            
            <div className="glass-card p-4 rounded-xl hover:scale-105 transition-transform">
              <div className="w-10 h-10 bg-gradient-to-br from-[#00FFB2] to-[#1EE6A8] rounded-lg flex items-center justify-center mx-auto mb-3">
                <Shield className="w-5 h-5 text-black" />
              </div>
              <div className="text-lg font-bold text-[#EAFDF7] mb-1">Fair</div>
              <div className="text-xs text-[#EAFDF7] opacity-70">Transparent blockchain verification</div>
            </div>
            
            <div className="glass-card p-4 rounded-xl hover:scale-105 transition-transform">
              <div className="w-10 h-10 bg-gradient-to-br from-[#00FFB2] to-[#1EE6A8] rounded-lg flex items-center justify-center mx-auto mb-3">
                <Globe className="w-5 h-5 text-black" />
              </div>
              <div className="text-lg font-bold text-[#EAFDF7] mb-1">Borderless</div>
              <div className="text-xs text-[#EAFDF7] opacity-70">Global decentralized network</div>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="mt-4 animate-bounce">
            <div className="text-xs text-[#00FFB2] mb-1">Scroll to explore</div>
            <ArrowDown className="w-6 h-6 text-[#00FFB2] mx-auto" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
