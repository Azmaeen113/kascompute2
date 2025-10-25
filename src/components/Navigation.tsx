import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      // Update active section based on scroll position
      const sections = ["home", "vision", "compute-economy", "tokenomics", "roadmap", "community", "contact"];
      const scrollPosition = window.scrollY + 100;
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  const navItems = [
    { label: "HOME", id: "home" },
    { label: "VISION", id: "vision" },
    { label: "COMPUTE ECONOMY", id: "compute-economy" },
    { label: "TOKENOMICS", id: "tokenomics" },
    { label: "ROADMAP", id: "roadmap" },
    { label: "COMMUNITY", id: "community" },
    { label: "CONTACT", id: "contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "glass-card py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <img 
              src="/logo.png" 
              alt="KASCompute Logo" 
              className="h-16 w-16 object-contain"
            />
            <span className="text-2xl font-bold text-gradient">KASCompute</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`text-sm font-medium transition-colors relative group ${
                  activeSection === item.id 
                    ? "text-[#00FFB2]" 
                    : "text-[#EAFDF7] hover:text-[#00FFB2]"
                }`}
              >
                {item.label}
                <span className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-[#00FFB2] to-[#1EE6A8] transition-all duration-300 ${
                  activeSection === item.id ? "w-full" : "w-0 group-hover:w-full"
                }`}></span>
              </button>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Button className="bg-gradient-to-r from-[#00FFB2] to-[#1EE6A8] text-black font-medium hover:shadow-lg hover:shadow-[#00FFB2]/50 transition-all kaspa-glow">
              Read Whitepaper
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-[#EAFDF7] hover:text-[#00FFB2] transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-6 pb-6 space-y-4 animate-fade-in">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`block w-full text-left text-sm font-medium transition-colors py-2 ${
                  activeSection === item.id 
                    ? "text-[#00FFB2]" 
                    : "text-[#EAFDF7] hover:text-[#00FFB2]"
                }`}
              >
                {item.label}
              </button>
            ))}
            <Button className="w-full bg-gradient-to-r from-[#00FFB2] to-[#1EE6A8] text-black font-medium kaspa-glow">
              Read Whitepaper
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
