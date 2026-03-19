
"use client";

import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Moon, Sun } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Energy', href: '#product' },
  { label: 'Formula', href: '#ingredients' },
  { label: 'Stats', href: '#nutrition' },
  { label: 'Intel', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
];

export const Navbar = () => {
  const [activeSection, setActiveSection] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = NAV_LINKS.map(link => document.querySelector(link.href));
      const currentSection = sections.find(section => {
        if (!section) return false;
        const rect = section.getBoundingClientRect();
        return rect.top >= 0 && rect.top <= window.innerHeight / 2;
      });

      if (currentSection) {
        setActiveSection(currentSection.id);
      } else if (window.scrollY < window.innerHeight) {
        setActiveSection('');
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle('dark');
  };

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={cn(
      "fixed top-0 left-0 w-full z-50 transition-all duration-300 py-4 px-6 md:px-12 flex items-center justify-between",
      scrolled ? "bg-background/90 backdrop-blur-xl border-b border-white/5" : "bg-transparent"
    )}>
      <div className="flex items-center gap-2">
        <span className="font-headline text-2xl font-bold tracking-tighter text-white">VENTURE ENERGY</span>
        <span className="text-[10px] bg-primary px-1.5 py-0.5 rounded font-bold">CORE</span>
      </div>

      <div className="hidden md:flex items-center gap-10">
        {NAV_LINKS.map(link => (
          <a
            key={link.label}
            href={link.href}
            onClick={(e) => scrollToSection(e, link.href)}
            className={cn(
              "text-[11px] uppercase tracking-[0.2em] font-medium transition-all hover:text-primary",
              activeSection === link.href.slice(1) ? "text-primary opacity-100" : "text-white/50"
            )}
          >
            {link.label}
          </a>
        ))}
      </div>

      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleTheme}
          className="rounded-full text-white/50 hover:text-white"
        >
          {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </Button>
        <Button className="rounded-full px-8 bg-white text-black font-bold text-xs tracking-widest hover:bg-white/90 transition-all uppercase">
          Deploy
        </Button>
      </div>
    </nav>
  );
};
