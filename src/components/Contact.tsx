import { Mail, Copy, Check, ExternalLink, Twitter, Send, Instagram, Github, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { toast } from "sonner";

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText("team@kascompute.io");
    setCopied(true);
    toast.success("Email copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  const socialIcons = [
    {
      name: "X (Twitter)",
      icon: Twitter,
      link: "https://x.com/KASCompute",
      color: "hover:text-[#00FFB2]"
    },
    {
      name: "Telegram",
      icon: Send,
      link: "https://t.me/kascompute",
      color: "hover:text-[#00FFB2]"
    },
    {
      name: "Instagram",
      icon: Instagram,
      link: "https://www.instagram.com/kascompute/",
      color: "hover:text-[#00FFB2]"
    },
    {
      name: "GitHub",
      icon: Github,
      link: "#",
      color: "hover:text-[#1EE6A8]"
    }
  ];

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-black">
      {/* Background */}
      <div className="absolute inset-0 bg-circuit opacity-10"></div>
      <div className="absolute inset-0 dag-pattern"></div>

      {/* Subtle network pattern */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-[#00FFB2] rounded-full animate-network-pulse opacity-30"></div>
        <div className="absolute top-1/3 right-1/3 w-2 h-2 bg-[#1EE6A8] rounded-full animate-network-pulse opacity-25" style={{ animationDelay: '0.5s' }}></div>
        <div className="absolute bottom-1/3 left-1/3 w-4 h-4 bg-[#00FFB2] rounded-full animate-network-pulse opacity-20" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            <span className="text-gradient">Get in Touch</span>
          </h2>
          <p className="text-xl text-[#EAFDF7] opacity-70 max-w-2xl mx-auto">
            Ready to join the decentralized compute revolution?
          </p>
        </div>

        {/* Contact Information Card */}
        <div className="max-w-2xl mx-auto mb-16 animate-fade-in-up">
          <div className="glass-card p-8 rounded-2xl text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-[#00FFB2] to-[#1EE6A8] rounded-full flex items-center justify-center mx-auto mb-6 kaspa-glow">
              <Mail className="w-8 h-8 text-black" />
            </div>

            <h3 className="text-2xl font-bold text-[#EAFDF7] mb-4">Contact Us</h3>
            
            <div className="bg-black/50 rounded-xl p-4 mb-6">
              <p className="text-sm text-[#EAFDF7] opacity-70 mb-2">Email Address</p>
              <p className="text-lg font-mono text-[#EAFDF7] break-all">
                team@kascompute.io
              </p>
            </div>

            <Button
              onClick={copyEmail}
              className="bg-gradient-to-r from-[#00FFB2] to-[#1EE6A8] text-black font-medium hover:shadow-lg hover:shadow-[#00FFB2]/50 kaspa-glow"
            >
              {copied ? (
                <>
                  <Check className="mr-2" size={16} />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="mr-2" size={16} />
                  Copy Email
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Social Icons Row */}
        <div className="max-w-2xl mx-auto mb-16 animate-fade-in-up">
          <div className="glass-card p-8 rounded-2xl text-center">
            <h3 className="text-xl font-bold text-[#EAFDF7] mb-6">Connect With Us</h3>
            
            <div className="flex justify-center space-x-6">
              {socialIcons.map((social, index) => (
                <a
                  key={index}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-12 h-12 bg-gradient-to-br from-[#00FFB2] to-[#1EE6A8] rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 kaspa-glow`}
                  title={social.name}
                >
                  <social.icon className="w-6 h-6 text-black" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Business Inquiries Section */}
        <div className="max-w-2xl mx-auto mb-16 animate-fade-in-up">
          <div className="glass-card p-8 rounded-2xl text-center">
            <h3 className="text-xl font-bold text-[#EAFDF7] mb-4">For Partnerships and Collaborations</h3>
            <p className="text-[#EAFDF7] opacity-70 mb-6">
              Interested in partnering with KASCompute? We're always looking for innovative collaborations.
            </p>
            
            <Button
              onClick={() => window.open('mailto:team@kascompute.io?subject=Partnership Inquiry', '_blank')}
              className="bg-gradient-to-r from-[#1EE6A8] to-[#00FFB2] text-black font-medium hover:shadow-lg hover:shadow-[#1EE6A8]/50 kaspa-glow"
            >
              <Mail className="mr-2" size={16} />
              Send Partnership Inquiry
            </Button>
          </div>
        </div>

        {/* Website Link */}
        <div className="max-w-2xl mx-auto text-center animate-fade-in">
          <div className="glass-card p-6 rounded-2xl">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Globe className="w-6 h-6 text-[#00FFB2]" />
              <span className="text-lg font-medium text-[#EAFDF7]">Official Website</span>
            </div>
            
            <a
              href="http://kascompute.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#00FFB2] hover:text-[#1EE6A8] transition-colors underline decoration-[#00FFB2] hover:decoration-[#1EE6A8]"
            >
              http://kascompute.org/
            </a>
          </div>
        </div>

        {/* Special Callout */}
        <div className="max-w-4xl mx-auto mt-16 text-center animate-fade-in">
          <div className="glass-card p-8 rounded-3xl">
            <div className="text-2xl md:text-3xl font-bold text-[#EAFDF7] mb-4">
              <span className="text-gradient">Ready to Build the Future?</span>
            </div>
            <div className="text-lg text-[#EAFDF7] opacity-70">
              Join us in revolutionizing decentralized compute infrastructure
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
