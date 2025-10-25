import { Cpu, Globe, Brain, Shield, DollarSign, Network, Zap, CheckCircle } from "lucide-react";

const ComputeEconomy = () => {
  const features = [
    {
      icon: DollarSign,
      title: "Earn $KCT by Sharing Idle Hardware",
      description: "Turn your unused GPU and CPU power into rewards. Connect to the network and start earning immediately.",
      animation: "money-flow",
      hoverEffect: "3D lift with turquoise glow border expansion"
    },
    {
      icon: Globe,
      title: "Access GPU/CPU Resources Globally",
      description: "Tap into a worldwide network of computing power. Scale on demand without expensive infrastructure.",
      animation: "world-map with connecting nodes",
      hoverEffect: "Network expands, nodes pulse"
    },
    {
      icon: Brain,
      title: "AI, Rendering & Research Workloads",
      description: "Perfect for machine learning, 3D rendering, scientific computing, and data processing.",
      animation: "neural network visualization",
      hoverEffect: "Turquoise energy flow increases"
    },
    {
      icon: Shield,
      title: "Transparent Blockchain-Based Verification",
      description: "Every transaction verified on Kaspa's blockDAG. Trust through transparency and immutability.",
      animation: "block confirmations flowing",
      hoverEffect: "Security scan effect with turquoise"
    }
  ];

  return (
    <section id="compute-economy" className="py-24 relative overflow-hidden bg-black">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-circuit opacity-10"></div>
      <div className="absolute inset-0 dag-pattern"></div>

      {/* Animated Compute Nodes */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Floating GPU/CPU illustrations */}
        <div className="absolute top-1/4 left-1/6 w-8 h-8 bg-gradient-to-br from-[#00FFB2] to-[#1EE6A8] rounded-lg animate-network-pulse opacity-30"></div>
        <div className="absolute top-1/3 right-1/6 w-6 h-6 bg-gradient-to-br from-[#1EE6A8] to-[#00FFB2] rounded-lg animate-network-pulse opacity-25" style={{ animationDelay: '0.4s' }}></div>
        <div className="absolute bottom-1/3 left-1/6 w-7 h-7 bg-gradient-to-br from-[#00FFB2] to-[#1EE6A8] rounded-lg animate-network-pulse opacity-35" style={{ animationDelay: '0.8s' }}></div>
        <div className="absolute bottom-1/4 right-1/6 w-5 h-5 bg-gradient-to-br from-[#1EE6A8] to-[#00FFB2] rounded-lg animate-network-pulse opacity-30" style={{ animationDelay: '1.2s' }}></div>
        
        {/* Energy flow between cards */}
        <div className="absolute top-1/2 left-1/4 w-32 h-px bg-gradient-to-r from-transparent via-[#00FFB2] to-transparent opacity-20 animate-dag-flow"></div>
        <div className="absolute top-1/2 right-1/4 w-32 h-px bg-gradient-to-r from-transparent via-[#1EE6A8] to-transparent opacity-20 animate-dag-flow" style={{ animationDelay: '1.5s' }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            <span className="text-gradient">The Compute Economy</span>
          </h2>
          <p className="text-xl text-[#EAFDF7] opacity-70 max-w-2xl mx-auto">
            What KASCompute Brings to Users
          </p>
        </div>

        {/* Four Feature Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={index}
              className="glass-card p-8 rounded-2xl hover:scale-105 transition-all duration-500 group animate-fade-in-up"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {/* Icon with turquoise accent and glow */}
              <div className="w-16 h-16 bg-gradient-to-br from-[#00FFB2] to-[#1EE6A8] rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform kaspa-glow">
                <feature.icon className="w-8 h-8 text-black" />
              </div>
              
              {/* Title */}
              <h3 className="text-xl font-bold mb-4 text-[#EAFDF7] group-hover:text-[#00FFB2] transition-colors">
                {feature.title}
              </h3>
              
              {/* Description */}
              <p className="text-[#EAFDF7] opacity-70 leading-relaxed">
                {feature.description}
              </p>
              
              {/* Animated border pulse */}
              <div className="absolute inset-0 rounded-2xl border border-[#00FFB2] opacity-0 group-hover:opacity-30 transition-opacity duration-500 animate-pulse-glow"></div>
            </div>
          ))}
        </div>

        {/* Visual Enhancement */}
        <div className="mt-20 text-center">
          <div className="inline-block glass-card p-8 rounded-2xl">
            <div className="text-lg text-[#EAFDF7] opacity-70 mb-4">
              Powered by Decentralized Compute Infrastructure
            </div>
            <div className="flex justify-center space-x-6">
              {/* Animated compute visualization */}
              <div className="flex items-center space-x-2">
                <Cpu className="w-6 h-6 text-[#00FFB2] animate-network-pulse" />
                <span className="text-[#EAFDF7] opacity-70">GPU</span>
              </div>
              <div className="flex items-center space-x-2">
                <Network className="w-6 h-6 text-[#1EE6A8] animate-network-pulse" style={{ animationDelay: '0.5s' }} />
                <span className="text-[#EAFDF7] opacity-70">Network</span>
              </div>
              <div className="flex items-center space-x-2">
                <Zap className="w-6 h-6 text-[#00FFB2] animate-network-pulse" style={{ animationDelay: '1s' }} />
                <span className="text-[#EAFDF7] opacity-70">Compute</span>
              </div>
            </div>
          </div>
        </div>

        {/* Key Benefits */}
        <div className="mt-16 grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="w-12 h-12 bg-gradient-to-br from-[#00FFB2] to-[#1EE6A8] rounded-lg flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-6 h-6 text-black" />
            </div>
            <div className="text-lg font-bold text-[#EAFDF7] mb-2">No Infrastructure Costs</div>
            <div className="text-sm text-[#EAFDF7] opacity-70">Use existing hardware</div>
          </div>
          
          <div className="text-center">
            <div className="w-12 h-12 bg-gradient-to-br from-[#00FFB2] to-[#1EE6A8] rounded-lg flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-6 h-6 text-black" />
            </div>
            <div className="text-lg font-bold text-[#EAFDF7] mb-2">Instant Scalability</div>
            <div className="text-sm text-[#EAFDF7] opacity-70">Scale on demand</div>
          </div>
          
          <div className="text-center">
            <div className="w-12 h-12 bg-gradient-to-br from-[#00FFB2] to-[#1EE6A8] rounded-lg flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-6 h-6 text-black" />
            </div>
            <div className="text-lg font-bold text-[#EAFDF7] mb-2">Global Access</div>
            <div className="text-sm text-[#EAFDF7] opacity-70">Worldwide network</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ComputeEconomy;
