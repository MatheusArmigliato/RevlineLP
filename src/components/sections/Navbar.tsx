"use client";

import { useState, useEffect } from "react";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";

const navLinks = [
  { name: "Home", href: "#" },
  { name: "Serviços", href: "#servicos" },
  { name: "Resultados", href: "#resultados" },
  { name: "Sobre", href: "#sobre" },
  { name: "Contato", href: "#contato" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-bg-900/80 backdrop-blur-md border-b border-stroke py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-1 group">
          <span className="font-display font-bold text-2xl tracking-tighter text-white">REV</span>
          <span className="font-display font-bold text-2xl tracking-tighter text-red-primary group-hover:animate-pulse-glow">LINE</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium uppercase tracking-widest text-text-mid hover:text-white transition-colors"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="flex items-center gap-4">
          <Button className="hidden md:flex gap-2 group">
            AGENDAR REMAP
            <MessageCircle className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Button>
          
          {/* Mobile menu button could go here */}
        </div>
      </div>
    </header>
  );
}
