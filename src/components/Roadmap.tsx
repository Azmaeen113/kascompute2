import { Rocket, Network, Zap, CheckCircle2, Clock, Circle, Layers, Server, Globe } from "lucide-react";

const Roadmap = () => {
  const phases = [
    {
      phase: "1️⃣",
      title: "Foundation",
      timeline: "2025–2026",
      icon: Layers,
      status: "in-progress",
      badge: "Foundation",
      goal: "Establish brand and technical foundation",
      milestones: [
        { text: "Branding & Visual Identity", done: true },
        { text: "Website Launch", done: true },
        { text: "MVP Development", done: false, inProgress: true },
        { text: "Community Building", done: false, inProgress: true },
        { text: "Whitepaper v1.0", done: false },
        { text: "Initial Network Testing", done: false },
      ],
    },
    {
      phase: "2️⃣",
      title: "Compute Layer",
      timeline: "2026–2027",
      icon: Server,
      status: "upcoming",
      badge: "Compute Layer",
      goal: "Launch functional compute network",
      milestones: [
        { text: "Proof-of-Compute Protocol Launch", done: false },
        { text: "Node Network Deployment", done: false },
        { text: "Provider Onboarding", done: false },
        { text: "Compute Marketplace Beta", done: false },
        { text: "API Development", done: false },
        { text: "Smart Contract Integration", done: false },
      ],
    },
    {
      phase: "3️⃣",
      title: "Expansion",
      timeline: "2028+",
      icon: Globe,
      status: "future",
      badge: "Expansion",
      goal: "Become leading decentralized compute protocol",
      milestones: [
        { text: "Strategic Partnerships", done: false },
        { text: "Enterprise Integration", done: false },
        { text: "Marketplace Expansion", done: false },
        { text: "Cross-chain Bridges", done: false },
        { text: "Mainnet Launch", done: false },
        { text: "Global Adoption", done: false },
      ],
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "in-progress":
        return "text-[#00FFB2]";
      case "upcoming":
        return "text-[#00FFB2]";
      case "future":
        return "text-[#1EE6A8]";
      default:
        return "text-[#EAFDF7]";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "in-progress":
        return Clock;
      case "upcoming":
        return Circle;
      case "future":
        return Circle;
      default:
        return CheckCircle2;
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "in-progress":
        return "IN PROGRESS";
      case "upcoming":
        return "UPCOMING";
      case "future":
        return "FUTURE";
      default:
        return "COMPLETED";
    }
  };

  return (
    <section id="roadmap" className="py-24 relative overflow-hidden bg-black">
      {/* Background */}
      <div className="absolute inset-0 bg-circuit opacity-10"></div>
      <div className="absolute inset-0 dag-pattern"></div>

      {/* Animated roadmap path */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-4 h-4 bg-[#00FFB2] rounded-full animate-network-pulse opacity-40"></div>
        <div className="absolute top-1/2 right-1/3 w-3 h-3 bg-[#1EE6A8] rounded-full animate-network-pulse opacity-30" style={{ animationDelay: '0.5s' }}></div>
        <div className="absolute bottom-1/3 left-1/3 w-5 h-5 bg-[#00FFB2] rounded-full animate-network-pulse opacity-35" style={{ animationDelay: '1s' }}></div>
        
        {/* Turquoise energy flowing along timeline */}
        <div className="absolute top-1/2 left-1/4 w-32 h-px bg-gradient-to-r from-transparent via-[#00FFB2] to-transparent opacity-20 animate-dag-flow"></div>
        <div className="absolute top-1/2 right-1/4 w-32 h-px bg-gradient-to-r from-transparent via-[#1EE6A8] to-transparent opacity-20 animate-dag-flow" style={{ animationDelay: '1.5s' }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            <span className="text-gradient">Roadmap</span>
          </h2>
          <p className="text-xl text-[#EAFDF7] opacity-70">The Journey Ahead</p>
        </div>

        {/* Timeline */}
        <div className="max-w-6xl mx-auto">
          {/* Horizontal Timeline Line */}
          <div className="hidden lg:block mb-16">
            <div className="relative h-1 bg-gradient-to-r from-[#00FFB2] via-[#1EE6A8] to-[#00FFB2] rounded-full opacity-30">
              <div className="absolute inset-0 bg-gradient-to-r from-[#00FFB2] via-[#1EE6A8] to-[#00FFB2] rounded-full animate-pulse-glow"></div>
            </div>
          </div>

          <div className="space-y-12">
            {phases.map((phase, index) => {
              const StatusIcon = getStatusIcon(phase.status);
              const PhaseIcon = phase.icon;
              const statusColor = getStatusColor(phase.status);

              return (
                <div
                  key={index}
                  className="relative animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  {/* Phase Card */}
                  <div className="glass-card p-8 rounded-2xl hover:scale-105 transition-all duration-500 group">
                    {/* Phase Header */}
                    <div className="flex items-center justify-between mb-8">
                      <div className="flex items-center gap-4">
                        <div className="text-4xl font-bold text-gradient">{phase.phase}</div>
                        <div>
                          <div className="text-sm text-[#EAFDF7] opacity-70 mb-1">{phase.timeline}</div>
                          <h3 className="text-3xl font-bold text-[#EAFDF7]">{phase.title}</h3>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <div className={`w-16 h-16 bg-gradient-to-br from-[#00FFB2] to-[#1EE6A8] rounded-2xl flex items-center justify-center kaspa-glow`}>
                          <PhaseIcon className="w-8 h-8 text-black" />
                        </div>
                        <div className={`flex items-center gap-2 ${statusColor} text-sm font-bold`}>
                          <StatusIcon size={16} />
                          <span>{getStatusLabel(phase.status)}</span>
                        </div>
                      </div>
                    </div>

                    {/* Badge */}
                    <div className="inline-block bg-gradient-to-r from-[#00FFB2] to-[#1EE6A8] text-black text-sm font-bold px-4 py-2 rounded-full mb-6">
                      {phase.badge}
                    </div>

                    {/* Goal */}
                    <div className="text-lg text-[#EAFDF7] opacity-70 mb-8">
                      Goal: {phase.goal}
                    </div>

                    {/* Milestones */}
                    <div className="grid md:grid-cols-2 gap-4">
                      {phase.milestones.map((milestone, mIndex) => (
                        <div
                          key={mIndex}
                          className="flex items-center gap-3 text-sm"
                        >
                          {milestone.done ? (
                            <CheckCircle2 className="w-5 h-5 text-[#00FFB2] flex-shrink-0" />
                          ) : milestone.inProgress ? (
                            <Clock className="w-5 h-5 text-[#1EE6A8] flex-shrink-0 animate-network-pulse" />
                          ) : (
                            <Circle className="w-5 h-5 text-[#EAFDF7] opacity-30 flex-shrink-0" />
                          )}
                          <span className={milestone.done ? "text-[#EAFDF7]" : milestone.inProgress ? "text-[#1EE6A8]" : "text-[#EAFDF7] opacity-50"}>
                            {milestone.text}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Animated border pulse */}
                    <div className="absolute inset-0 rounded-2xl border border-[#00FFB2] opacity-0 group-hover:opacity-30 transition-opacity duration-500 animate-pulse-glow"></div>
                  </div>

                  {/* Connection Line */}
                  {index < phases.length - 1 && (
                    <div className="hidden lg:block absolute left-1/2 top-full w-px h-12 bg-gradient-to-b from-[#00FFB2] to-transparent opacity-30 transform -translate-x-1/2"></div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Visual Enhancement */}
        <div className="mt-20 text-center">
          <div className="inline-block glass-card p-8 rounded-2xl">
            <div className="text-lg text-[#EAFDF7] opacity-70 mb-4">
              Milestone markers pulse as you scroll
            </div>
            <div className="flex justify-center space-x-4">
              {/* Animated milestone markers */}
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

export default Roadmap;
