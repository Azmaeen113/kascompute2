import { Twitter, Send, MessageCircle, Globe, Mail, ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const Footer = () => {
  const copyEmail = () => {
    navigator.clipboard.writeText("team@kascompute.io");
    toast.success("Email copied to clipboard!");
  };

  const quickLinks = [
    { label: "Vision", href: "#vision" },
    { label: "Compute Economy", href: "#compute-economy" },
    { label: "Tokenomics", href: "#tokenomics" },
    { label: "Roadmap", href: "#roadmap" },
    { label: "Community", href: "#community" },
    { label: "Whitepaper", href: "#" },
  ];

  const resources = [
    { label: "Official Website", href: "http://kascompute.org/" },
    { label: "Email", href: "mailto:team@kascompute.io" },
    { label: "GitHub", href: "#" },
    { label: "Documentation", href: "#" },
  ];

  const socials = [
    { icon: Twitter, href: "https://x.com/KASCompute", label: "X (Twitter)" },
    { icon: Send, href: "https://t.me/kascompute", label: "Telegram" },
    { icon: MessageCircle, href: "#", label: "Discord" },
    { icon: Github, href: "#", label: "GitHub" },
  ];

  return (
    <footer className="relative overflow-hidden bg-black border-t border-[#00FFB2]/20">
      {/* Background */}
      <div className="absolute inset-0 bg-circuit opacity-5"></div>
      
      {/* Turquoise separator line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00FFB2] to-transparent"></div>

      <div className="container mx-auto px-4 py-16 relative z-10">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Column 1 - Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-10 w-10 bg-gradient-to-br from-[#00FFB2] to-[#1EE6A8] rounded-lg flex items-center justify-center kaspa-glow">
                <span className="text-black font-black text-lg">KC</span>
              </div>
              <span className="text-2xl font-bold text-gradient">KASCompute</span>
            </div>
            <p className="text-sm text-[#EAFDF7] opacity-70 mb-4 leading-relaxed">
              Decentralized Compute Power — Powered by Kaspa
            </p>
            <p className="text-xs text-[#EAFDF7] opacity-50 mb-4">
              Building the future of decentralized compute infrastructure through Kaspa's revolutionary blockDAG technology.
            </p>
            <div className="text-xs text-[#EAFDF7] opacity-50">
              © 2025 KASCompute. All rights reserved.
            </div>
          </div>

          {/* Column 2 - Quick Links */}
          <div>
            <h3 className="text-sm font-bold text-[#EAFDF7] mb-4 uppercase tracking-wider">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-sm text-[#EAFDF7] opacity-70 hover:text-[#00FFB2] transition-colors inline-block group"
                  >
                    <span className="relative">
                      {link.label}
                      <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#00FFB2] group-hover:w-full transition-all duration-300"></span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - Resources & Social */}
          <div>
            <h3 className="text-sm font-bold text-[#EAFDF7] mb-4 uppercase tracking-wider">Resources & Social</h3>
            <ul className="space-y-2 mb-6">
              {resources.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-sm text-[#EAFDF7] opacity-70 hover:text-[#00FFB2] transition-colors inline-block group"
                  >
                    <span className="relative">
                      {link.label}
                      <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#00FFB2] group-hover:w-full transition-all duration-300"></span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            
            {/* Social Icons */}
            <div className="flex gap-3">
              {socials.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-black/50 hover:bg-[#00FFB2]/20 flex items-center justify-center transition-colors group kaspa-glow"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5 text-[#EAFDF7] opacity-70 group-hover:text-[#00FFB2] transition-colors" />
                </a>
              ))}
            </div>
            
            {/* Built on Kaspa Badge */}
            <div className="mt-4 inline-flex items-center gap-2 bg-gradient-to-r from-[#00FFB2] to-[#1EE6A8] text-black text-xs font-bold px-3 py-1 rounded-full">
              <Globe className="w-3 h-3" />
              Built on Kaspa
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#00FFB2]/20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-[#EAFDF7] opacity-70">
            <div className="flex items-center gap-4">
              <span>Hosted on Strato</span>
              <span className="hidden md:inline">•</span>
              <span>Powered by Kaspa BlockDAG</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-[#00FFB2] rounded-full animate-pulse"></div>
              <span>Decentralized Compute Network</span>
            </div>
          </div>

          {/* Important Disclaimer */}
          <div className="mt-6 p-4 bg-black/50 border border-[#00FFB2]/20 rounded-lg">
            <p className="text-xs text-[#EAFDF7] opacity-70 text-center leading-relaxed">
              <strong>Important Disclaimer:</strong> KASCompute is in development. Token economics and features subject to change. Always DYOR.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
