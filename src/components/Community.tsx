import { Users, MessageCircle, Twitter, Send, Globe, Mail, Instagram, Github, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { toast } from "sonner";

const Community = () => {
  const [email, setEmail] = useState("");

  const socials = [
    {
      name: "Telegram",
      icon: Send,
      handle: "https://t.me/kascompute",
      members: "Join 1,000+ members",
      description: "Real-time updates and community discussions",
      gradient: "from-[#00FFB2] to-[#1EE6A8]",
      link: "https://t.me/kascompute",
      animated: "message bubbles floating"
    },
    {
      name: "X (Twitter)",
      icon: Twitter,
      handle: "@KASCompute",
      members: "Follow for updates",
      description: "Latest news, updates, and announcements",
      gradient: "from-[#1EE6A8] to-[#00FFB2]",
      link: "https://x.com/KASCompute",
      animated: "tweet preview"
    },
    {
      name: "Instagram",
      icon: Instagram,
      handle: "@kascompute",
      members: "Visual updates",
      description: "Visual updates and community highlights",
      gradient: "from-[#00FFB2] to-[#1EE6A8]",
      link: "https://www.instagram.com/kascompute/",
      animated: "story highlights"
    },
  ];

  const additionalPlatforms = [
    {
      name: "Discord",
      icon: MessageCircle,
      status: "Coming Soon",
      description: "Developer community and technical discussions",
      gradient: "from-[#1EE6A8] to-[#00FFB2]",
    },
    {
      name: "GitHub",
      icon: Github,
      status: "Future",
      description: "Open source development and contributions",
      gradient: "from-[#00FFB2] to-[#1EE6A8]",
    },
  ];

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast.success("Successfully subscribed to newsletter!");
      setEmail("");
    }
  };

  return (
    <section id="community" className="py-24 relative overflow-hidden bg-black">
      {/* Background */}
      <div className="absolute inset-0 bg-circuit opacity-10"></div>
      <div className="absolute inset-0 dag-pattern"></div>

      {/* Animated social connection lines */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-4 h-4 bg-[#00FFB2] rounded-full animate-network-pulse opacity-40"></div>
        <div className="absolute top-1/3 right-1/3 w-3 h-3 bg-[#1EE6A8] rounded-full animate-network-pulse opacity-30" style={{ animationDelay: '0.5s' }}></div>
        <div className="absolute bottom-1/3 left-1/3 w-5 h-5 bg-[#00FFB2] rounded-full animate-network-pulse opacity-35" style={{ animationDelay: '1s' }}></div>
        
        {/* Floating icons */}
        <div className="absolute top-1/4 right-1/4 w-6 h-6 bg-gradient-to-br from-[#00FFB2] to-[#1EE6A8] rounded-lg animate-network-pulse opacity-20"></div>
        <div className="absolute bottom-1/4 left-1/4 w-4 h-4 bg-gradient-to-br from-[#1EE6A8] to-[#00FFB2] rounded-lg animate-network-pulse opacity-25" style={{ animationDelay: '0.8s' }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            <span className="text-gradient">Join the KASCompute Community</span>
          </h2>
          <p className="text-xl text-[#EAFDF7] opacity-70 max-w-3xl mx-auto">
            Connect with builders, providers, and innovators
          </p>
        </div>

        {/* Social Platform Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16 max-w-6xl mx-auto">
          {socials.map((social, index) => (
            <a
              key={index}
              href={social.link}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card p-8 rounded-2xl hover:scale-105 transition-all duration-500 group cursor-pointer animate-fade-in-up"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className={`w-16 h-16 bg-gradient-to-br ${social.gradient} rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform kaspa-glow`}>
                <social.icon className="w-8 h-8 text-black" />
              </div>

              <h3 className="text-2xl font-bold mb-2 text-[#EAFDF7] group-hover:text-[#00FFB2] transition-colors">{social.name}</h3>
              <div className="text-sm text-[#EAFDF7] opacity-70 mb-2">{social.handle}</div>
              <div className="text-lg font-bold text-gradient mb-3">{social.members}</div>
              <p className="text-[#EAFDF7] opacity-70 mb-6 leading-relaxed">{social.description}</p>

              <div className="flex items-center gap-2 text-xs mb-4">
                <div className="w-2 h-2 bg-[#00FFB2] rounded-full animate-pulse"></div>
                <span className="text-[#EAFDF7] opacity-70">{social.animated}</span>
              </div>

              <Button className="w-full bg-gradient-to-r from-[#00FFB2] to-[#1EE6A8] text-black font-medium hover:shadow-lg hover:shadow-[#00FFB2]/50 kaspa-glow">
                <ExternalLink className="w-4 h-4 mr-2" />
                Join {social.name}
              </Button>
            </a>
          ))}
        </div>

        {/* Additional/Future Platforms */}
        <div className="grid md:grid-cols-2 gap-6 mb-16 max-w-4xl mx-auto">
          {additionalPlatforms.map((platform, index) => (
            <div
              key={index}
              className="glass-card p-6 rounded-2xl hover:scale-105 transition-all duration-300 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className={`w-12 h-12 bg-gradient-to-br ${platform.gradient} rounded-xl flex items-center justify-center kaspa-glow`}>
                  <platform.icon className="w-6 h-6 text-black" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-[#EAFDF7]">{platform.name}</h4>
                  <div className="text-sm text-[#00FFB2] font-medium">{platform.status}</div>
                </div>
              </div>
              <p className="text-[#EAFDF7] opacity-70">{platform.description}</p>
            </div>
          ))}
        </div>

        {/* Newsletter Signup */}
        <div className="max-w-2xl mx-auto mb-16 animate-scale-in">
          <div className="glass-card p-8 rounded-2xl text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-[#00FFB2] to-[#1EE6A8] rounded-full flex items-center justify-center mx-auto mb-6 kaspa-glow">
              <Mail className="w-8 h-8 text-black" />
            </div>

            <h3 className="text-2xl md:text-3xl font-bold mb-3 text-[#EAFDF7]">Stay Updated</h3>
            <p className="text-[#EAFDF7] opacity-70 mb-6">
              Subscribe to our newsletter for the latest updates, insights, and exclusive announcements
            </p>

            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
              <Input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 bg-black/50 border-[#00FFB2] focus:border-[#00FFB2] text-[#EAFDF7] placeholder-[#EAFDF7]/50"
                required
              />
              <Button
                type="submit"
                className="bg-gradient-to-r from-[#00FFB2] to-[#1EE6A8] text-black font-medium hover:shadow-lg hover:shadow-[#00FFB2]/50 kaspa-glow"
              >
                Subscribe
              </Button>
            </form>

            <p className="text-xs text-[#EAFDF7] opacity-70 mt-4">
              Join our community. Unsubscribe anytime.
            </p>
          </div>
        </div>

        {/* Community Stats Bar */}
        <div className="max-w-5xl mx-auto animate-fade-in">
          <div className="glass-card p-8 rounded-2xl">
            <div className="flex items-center justify-center gap-3 mb-6">
              <Users className="w-8 h-8 text-[#00FFB2]" />
              <h3 className="text-2xl font-bold text-[#EAFDF7]">Community Stats</h3>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { label: "Total Community Size", value: "1,000+" },
                { label: "Active Providers", value: "50+" },
                { label: "Compute Jobs Completed", value: "10K+" },
                { label: "Network Uptime", value: "99.9%" }
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl font-bold text-gradient mb-1">{stat.value}</div>
                  <div className="text-sm text-[#EAFDF7] opacity-70">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Community;
