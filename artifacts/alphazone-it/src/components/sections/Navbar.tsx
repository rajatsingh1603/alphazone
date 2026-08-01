import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Search, Globe, ChevronDown, User, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Products", href: "/" },
  { label: "Solutions", href: "/" },
  { label: "For MSPs", href: "/" },
  { label: "Pricing", href: "/" },
  { label: "Partners", href: "/" },
  { label: "Resources", href: "/" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header 
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled ? "bg-background/95 backdrop-blur-md shadow-md border-b border-border/50" : "bg-transparent"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center">
          <Link href="/" className="text-2xl font-black tracking-tight text-white flex items-center gap-1.5">
            AlphaZone<span className="text-primary text-3xl leading-none">.</span>
          </Link>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
          {navLinks.map((link) => (
            <div key={link.label} className="group relative cursor-pointer flex items-center gap-1 text-sm font-semibold text-gray-300 hover:text-white transition-colors py-2">
              {link.label}
              <ChevronDown className="w-3 h-3 text-gray-500 group-hover:text-primary transition-colors" />
            </div>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="hidden lg:flex items-center gap-6">
          <div className="flex items-center gap-4 text-sm font-semibold text-gray-300">
            <Link href="/" className="hover:text-white transition-colors">Explore Demos</Link>
            <Link href="/" className="hover:text-white transition-colors">Contact Us</Link>
          </div>
          
          <div className="flex items-center gap-3 border-l border-border pl-6">
            <button className="text-gray-400 hover:text-white transition-colors flex items-center gap-1 text-sm font-semibold">
              <Globe className="w-4 h-4" /> EN <ChevronDown className="w-3 h-3" />
            </button>
            <button className="text-gray-400 hover:text-white transition-colors p-1">
              <Search className="w-4 h-4" />
            </button>
            <button className="text-gray-400 hover:text-white transition-colors p-1">
              <User className="w-4 h-4" />
            </button>
            <Link href="/" className="ml-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-md font-bold text-sm hover:bg-primary/90 transition-all hover:-translate-y-0.5 shadow-[0_0_15px_rgba(57,211,83,0.3)]">
              Get Free Trial
            </Link>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden text-white p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-card border-b border-border overflow-hidden"
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link key={link.label} href={link.href} className="text-base font-semibold text-gray-200 py-2 border-b border-border">
                  {link.label}
                </Link>
              ))}
              <div className="flex flex-col gap-3 mt-4">
                <Link href="/" className="text-base font-semibold text-gray-200">Explore Demos</Link>
                <Link href="/" className="text-base font-semibold text-gray-200">Contact Us</Link>
                <Link href="/" className="bg-primary text-primary-foreground px-5 py-3 rounded-md font-bold text-center mt-2">
                  Get Free Trial
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
