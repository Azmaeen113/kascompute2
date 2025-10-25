import { Coins, Lock, TrendingDown, CheckCircle, Copy, Check, Cpu, Vault } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const Tokenomics = () => {
  const [copied, setCopied] = useState(false);

  const copyText = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    toast.success("Copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="tokenomics" className="py-24 relative overflow-hidden bg-black">
      {/* Background */}
      <div className="absolute inset-0 bg-circuit opacity-10"></div>
      <div className="absolute inset-0 dag-pattern"></div>

      {/* Flowing token particles */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-[#00FFB2] rounded-full animate-network-pulse opacity-40"></div>
        <div className="absolute top-1/3 right-1/3 w-3 h-3 bg-[#1EE6A8] rounded-full animate-network-pulse opacity-30" style={{ animationDelay: '0.5s' }}></div>
        <div className="absolute bottom-1/3 left-1/3 w-2 h-2 bg-[#00FFB2] rounded-full animate-network-pulse opacity-35" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-1/4 right-1/4 w-3 h-3 bg-[#1EE6A8] rounded-full animate-network-pulse opacity-40" style={{ animationDelay: '1.5s' }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            <span className="text-gradient">Tokenomics</span>
            <span className="text-[#00FFB2]"> $KCT</span>
          </h2>
          <p className="text-xl text-[#EAFDF7] opacity-70">Built for Sustainable Decentralization</p>
        </div>

        {/* Token Overview Card */}
        <div className="max-w-md mx-auto mb-16 text-center animate-scale-in">
          <div className="glass-card p-8 rounded-3xl relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[#00FFB2]/20 to-[#1EE6A8]/20 animate-gradient-shift"></div>
            <div className="relative z-10">
              <div className="text-5xl md:text-6xl font-bold text-gradient mb-2">10,000,000,000</div>
              <div className="text-[#EAFDF7] text-lg mb-2">KCT</div>
              <div className="text-[#EAFDF7] opacity-70">Total Supply</div>
            </div>
          </div>
        </div>

        {/* Distribution Visualization - Circular Chart */}
        <div className="max-w-lg mx-auto mb-16 animate-fade-in-up">
          <div className="glass-card p-8 rounded-3xl text-center">
            <div className="relative w-64 h-64 mx-auto mb-8">
              {/* Circular Chart */}
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                {/* 90% Proof-of-Compute */}
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="url(#gradient1)"
                  strokeWidth="8"
                  strokeDasharray={`${90 * 2.51} ${100 * 2.51}`}
                  className="animate-scale-in"
                  style={{ animationDelay: '0.5s' }}
                />
                {/* 10% Treasury & Ecosystem */}
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="url(#gradient2)"
                  strokeWidth="8"
                  strokeDasharray={`${10 * 2.51} ${100 * 2.51}`}
                  strokeDashoffset={`-${90 * 2.51}`}
                  className="animate-scale-in"
                  style={{ animationDelay: '0.7s' }}
                />
                {/* Gradients */}
                <defs>
                  <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#00FFB2" />
                    <stop offset="100%" stopColor="#1EE6A8" />
                  </linearGradient>
                  <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#1EE6A8" />
                    <stop offset="100%" stopColor="#00FFB2" />
                  </linearGradient>
                </defs>
              </svg>
              
              {/* Center Text */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="text-2xl font-bold text-[#EAFDF7]">0%</div>
                <div className="text-sm text-[#EAFDF7] opacity-70">Pre-mine</div>
                <div className="text-sm text-[#EAFDF7] opacity-70">or VC</div>
              </div>
            </div>
            
            <div className="text-lg text-[#EAFDF7] opacity-70">
              Rotating holographic effect on chart
            </div>
          </div>
        </div>

        {/* Distribution Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-16 max-w-4xl mx-auto">
          {/* Proof-of-Compute (90%) */}
          <div className="glass-card p-8 rounded-2xl hover:scale-105 transition-all duration-300 animate-fade-in-up">
            <div className="flex items-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-[#00FFB2] to-[#1EE6A8] rounded-2xl flex items-center justify-center mr-4 kaspa-glow">
                <Cpu className="w-8 h-8 text-black" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-[#EAFDF7]">Proof-of-Compute</h3>
                <div className="text-3xl font-bold text-gradient">90%</div>
              </div>
            </div>
            
            <div className="text-2xl font-bold text-[#EAFDF7] mb-4">9,000,000,000 KCT</div>
            <p className="text-[#EAFDF7] opacity-70 mb-6 leading-relaxed">
              Distributed as mining rewards to compute providers
            </p>
            
            {/* Progress bar */}
            <div className="w-full bg-black/50 rounded-full h-3 mb-4 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#00FFB2] to-[#1EE6A8] animate-scale-in"
                style={{ width: "90%", animationDelay: "0.5s" }}
              ></div>
            </div>
            
            <div className="text-sm text-[#EAFDF7] opacity-70">
              Distribution timeline: ≈14 years
            </div>
          </div>

          {/* Treasury & Ecosystem (10%) */}
          <div className="glass-card p-8 rounded-2xl hover:scale-105 transition-all duration-300 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            <div className="flex items-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-[#1EE6A8] to-[#00FFB2] rounded-2xl flex items-center justify-center mr-4 kaspa-glow">
                <Vault className="w-8 h-8 text-black" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-[#EAFDF7]">Treasury & Ecosystem</h3>
                <div className="text-3xl font-bold text-gradient">10%</div>
              </div>
            </div>
            
            <div className="text-2xl font-bold text-[#EAFDF7] mb-4">1,000,000,000 KCT</div>
            <p className="text-[#EAFDF7] opacity-70 mb-6 leading-relaxed">
              Reserved for development, partnerships, and ecosystem growth
            </p>
            
            {/* Progress bar */}
            <div className="w-full bg-black/50 rounded-full h-3 mb-4 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#1EE6A8] to-[#00FFB2] animate-scale-in"
                style={{ width: "10%", animationDelay: "0.7s" }}
              ></div>
            </div>
            
            <div className="text-sm text-[#EAFDF7] opacity-70">
              Strategic allocation for growth
            </div>
          </div>
        </div>

        {/* Emission Model Card */}
        <div className="max-w-2xl mx-auto mb-16 animate-fade-in-up">
          <div className="glass-card p-8 rounded-2xl text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-[#00FFB2] to-[#1EE6A8] rounded-2xl flex items-center justify-center mx-auto mb-6 kaspa-glow">
              <TrendingDown className="w-8 h-8 text-black" />
            </div>
            
            <h3 className="text-2xl font-bold text-[#EAFDF7] mb-4">Emission Schedule</h3>
            
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <div className="text-3xl font-bold text-gradient mb-2">Monthly -1% Decay</div>
                <div className="text-[#EAFDF7] opacity-70">Emission reduction rate</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gradient mb-2">≈14 Years</div>
                <div className="text-[#EAFDF7] opacity-70">Total distribution period</div>
              </div>
            </div>
            
            {/* Animated decay curve graph placeholder */}
            <div className="w-full h-32 bg-black/50 rounded-lg flex items-center justify-center">
              <div className="text-[#EAFDF7] opacity-70">Animated decay curve graph</div>
            </div>
          </div>
        </div>

        {/* Key Highlights */}
        <div className="grid md:grid-cols-4 gap-4 mb-16 max-w-4xl mx-auto">
          {[
            { text: "0% Pre-mine", icon: CheckCircle },
            { text: "0% VC Allocation", icon: CheckCircle },
            { text: "Fair Launch", icon: CheckCircle },
            { text: "Community Driven", icon: CheckCircle }
          ].map((highlight, index) => (
            <div
              key={index}
              className="glass-card p-4 rounded-xl text-center hover:scale-105 transition-transform animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <highlight.icon className="w-6 h-6 text-[#00FFB2] mx-auto mb-2" />
              <div className="text-sm font-medium text-[#EAFDF7]">{highlight.text}</div>
            </div>
          ))}
        </div>

        {/* Special Callout */}
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          <div className="glass-card p-8 rounded-3xl">
            <div className="text-3xl md:text-4xl font-bold text-[#EAFDF7] mb-4">
              <span className="text-gradient">No Pre-mine. No VC. 100% Fair Distribution.</span>
            </div>
            <div className="text-lg text-[#EAFDF7] opacity-70">
              KASCompute is committed to a truly decentralized and fair launch
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Tokenomics;
