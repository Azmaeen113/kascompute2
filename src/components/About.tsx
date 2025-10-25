import { Quote, Network, Zap, Shield } from "lucide-react";

const About = () => {
  return (
    <section id="vision" className="py-24 relative overflow-hidden bg-black">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-circuit opacity-10"></div>
      <div className="absolute inset-0 dag-pattern"></div>

      {/* Animated Network Visualization */}
      <div className="absolute inset-0 overflow-hidden">
        {/* DAG Structure Nodes */}
        <div className="absolute top-1/4 left-1/4 w-6 h-6 bg-[#00FFB2] rounded-full animate-network-pulse opacity-40"></div>
        <div className="absolute top-1/3 right-1/3 w-4 h-4 bg-[#1EE6A8] rounded-full animate-network-pulse opacity-30" style={{ animationDelay: '0.3s' }}></div>
        <div className="absolute bottom-1/3 left-1/3 w-5 h-5 bg-[#00FFB2] rounded-full animate-network-pulse opacity-35" style={{ animationDelay: '0.6s' }}></div>
        <div className="absolute bottom-1/4 right-1/4 w-4 h-4 bg-[#1EE6A8] rounded-full animate-network-pulse opacity-40" style={{ animationDelay: '0.9s' }}></div>
        
        {/* DAG Connection Lines */}
        <div className="absolute top-1/4 left-1/4 w-24 h-px bg-gradient-to-r from-[#00FFB2] to-transparent opacity-20"></div>
        <div className="absolute top-1/3 right-1/3 w-px h-20 bg-gradient-to-b from-[#1EE6A8] to-transparent opacity-20"></div>
        <div className="absolute bottom-1/3 left-1/3 w-20 h-px bg-gradient-to-r from-transparent to-[#00FFB2] opacity-20"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            <span className="text-gradient">Vision & Mission</span>
          </h2>
          <p className="text-xl text-[#EAFDF7] opacity-70 max-w-2xl mx-auto">
            Democratizing Access to Computing Power
          </p>
        </div>

        {/* Main Statement Card */}
        <div className="max-w-4xl mx-auto mb-20">
          <div className="glass-card p-12 rounded-3xl text-center animate-fade-in-up">
            <div className="w-20 h-20 bg-gradient-to-br from-[#00FFB2] to-[#1EE6A8] rounded-full flex items-center justify-center mx-auto mb-8 kaspa-glow">
              <Quote className="w-10 h-10 text-black" />
            </div>
            
            <blockquote className="text-2xl md:text-3xl font-medium text-[#EAFDF7] leading-relaxed mb-8">
              "KASCompute aims to democratize access to computing power —{" "}
              <span className="text-gradient">fast, fair, and borderless</span>{" "}
              through Kaspa's blockDAG technology."
            </blockquote>
            
            <div className="text-lg text-[#EAFDF7] opacity-70">
              Building the future of decentralized compute infrastructure
            </div>
          </div>
        </div>

        {/* Three Core Principles */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="glass-card p-8 rounded-2xl text-center hover:scale-105 transition-transform animate-fade-in-up">
            <div className="w-16 h-16 bg-gradient-to-br from-[#00FFB2] to-[#1EE6A8] rounded-2xl flex items-center justify-center mx-auto mb-6 kaspa-glow">
              <Zap className="w-8 h-8 text-black" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-[#EAFDF7]">Fast</h3>
            <p className="text-[#EAFDF7] opacity-70 leading-relaxed">
              Leveraging Kaspa's blockDAG architecture for lightning-fast transaction processing and real-time compute verification
            </p>
          </div>

          <div className="glass-card p-8 rounded-2xl text-center hover:scale-105 transition-transform animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            <div className="w-16 h-16 bg-gradient-to-br from-[#00FFB2] to-[#1EE6A8] rounded-2xl flex items-center justify-center mx-auto mb-6 kaspa-glow">
              <Shield className="w-8 h-8 text-black" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-[#EAFDF7]">Fair</h3>
            <p className="text-[#EAFDF7] opacity-70 leading-relaxed">
              Transparent blockchain verification ensures every compute job is validated fairly, with no centralized control or bias
            </p>
          </div>

          <div className="glass-card p-8 rounded-2xl text-center hover:scale-105 transition-transform animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
            <div className="w-16 h-16 bg-gradient-to-br from-[#00FFB2] to-[#1EE6A8] rounded-2xl flex items-center justify-center mx-auto mb-6 kaspa-glow">
              <Network className="w-8 h-8 text-black" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-[#EAFDF7]">Borderless</h3>
            <p className="text-[#EAFDF7] opacity-70 leading-relaxed">
              Global decentralized network connecting compute providers and users worldwide, transcending geographical boundaries
            </p>
          </div>
        </div>

        {/* Visual Enhancement */}
        <div className="mt-20 text-center">
          <div className="inline-block glass-card p-8 rounded-2xl">
            <div className="text-lg text-[#EAFDF7] opacity-70 mb-4">
              Powered by Kaspa's Revolutionary BlockDAG Technology
            </div>
            <div className="flex justify-center space-x-4">
              {/* Animated DAG visualization */}
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-[#00FFB2] rounded-full animate-network-pulse"></div>
                <div className="w-3 h-3 bg-[#1EE6A8] rounded-full animate-network-pulse" style={{ animationDelay: '0.5s' }}></div>
                <div className="w-3 h-3 bg-[#00FFB2] rounded-full animate-network-pulse" style={{ animationDelay: '1s' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
