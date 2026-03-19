
"use client";

import React, { useState, useRef, useEffect } from 'react';
import { DRINK_VARIANTS } from '@/lib/variant-data';
import { ScrollSequence } from './ScrollSequence';
import { Button } from '@/components/ui/button';
import { ChevronDown, ChevronUp, Instagram, Facebook, Twitter } from 'lucide-react';
import { cn } from '@/lib/utils';

export const HeroSection = () => {
  const [variantIndex, setVariantIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const currentVariant = DRINK_VARIANTS[variantIndex];

  const nextVariant = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setVariantIndex((prev) => (prev + 1) % DRINK_VARIANTS.length);
      setIsTransitioning(false);
    }, 500);
  };

  const prevVariant = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setVariantIndex((prev) => (prev - 1 + DRINK_VARIANTS.length) % DRINK_VARIANTS.length);
      setIsTransitioning(false);
    }, 500);
  };

  useEffect(() => {
    // Update primary color dynamically based on variant
    document.documentElement.style.setProperty('--primary', hexToHsl(currentVariant.themeColor));
  }, [currentVariant]);

  // Utility to convert hex to HSL for CSS variable consistency
  function hexToHsl(hex: string): string {
    const r = parseInt(hex.slice(1, 3), 16) / 255;
    const g = parseInt(hex.slice(3, 5), 16) / 255;
    const b = parseInt(hex.slice(5, 7), 16) / 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s = 0, l = (max + min) / 2;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = (g - b) / d + (g < b ? 6 : 0); break;
        case g: h = (b - r) / d + 2; break;
        case b: h = (r - g) / d + 4; break;
      }
      h /= 6;
    }
    return `${Math.round(h * 360)} ${Math.round(s * 100)}% ${Math.round(l * 100)}%`;
  }

  return (
    <section ref={containerRef} className="parallax-hero bg-background">
      <div className="sticky-hero">
        {/* Background Animation */}
        <div className="absolute inset-0 z-0">
          <ScrollSequence 
            frames={currentVariant.frames} 
            containerRef={containerRef}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background/20 opacity-60 pointer-events-none" />
        </div>

        {/* Left Side Content Overlay */}
        <div className={cn(
          "relative z-10 h-full flex items-center px-6 md:px-12 transition-all duration-500",
          isTransitioning ? "opacity-0 translate-x-[-20px]" : "opacity-100 translate-x-0"
        )}>
          <div className="max-w-xl">
            <div className="mb-2">
              <span className="text-xs tracking-[0.5em] font-light text-foreground/40 uppercase">Flavor Selection</span>
            </div>
            <h1 className="text-7xl md:text-9xl font-headline font-bold leading-none mb-0 text-primary">
              {currentVariant.name}
            </h1>
            <p className="text-xl md:text-2xl font-body font-light tracking-widest text-foreground/70 uppercase mb-8">
              {currentVariant.subtitle}
            </p>
            <p className="text-sm md:text-base text-foreground/60 leading-relaxed mb-10 max-w-sm">
              {currentVariant.description}
            </p>
            
            <div className="flex gap-4">
              <Button 
                variant="outline" 
                className="rounded-full px-8 py-6 bg-transparent border-foreground/20 text-foreground hover:bg-foreground/10 transition-colors"
              >
                ADD TO CART
              </Button>
              <Button 
                className="rounded-full px-8 py-6 bg-foreground text-background hover:opacity-90 transition-opacity"
              >
                BUY NOW
              </Button>
            </div>
          </div>
        </div>

        {/* Right Side Navigation */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 z-20 flex items-center pr-6 md:pr-12 gap-8">
          <div className="hidden md:block">
            <span className="text-[12rem] font-headline font-bold opacity-5 leading-none select-none">
              {currentVariant.id}
            </span>
          </div>

          <div className="flex flex-col items-center gap-4">
            <button 
              onClick={prevVariant}
              className="group flex flex-col items-center gap-2 hover:text-primary transition-colors disabled:opacity-30"
              disabled={isTransitioning}
            >
              <span className="text-[10px] font-mono tracking-widest uppercase rotate-180 [writing-mode:vertical-lr]">Prev</span>
              <ChevronUp className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
            </button>
            <div className="w-[1px] h-20 bg-foreground/10" />
            <button 
              onClick={nextVariant}
              className="group flex flex-col items-center gap-2 hover:text-primary transition-colors disabled:opacity-30"
              disabled={isTransitioning}
            >
              <ChevronDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
              <span className="text-[10px] font-mono tracking-widest uppercase [writing-mode:vertical-lr]">Next</span>
            </button>
          </div>
        </div>

        {/* Bottom Social Icons */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex items-center gap-8 opacity-40">
          <a href="#" className="hover:text-primary transition-colors"><Twitter className="w-4 h-4" /></a>
          <a href="#" className="hover:text-primary transition-colors"><Instagram className="w-4 h-4" /></a>
          <a href="#" className="hover:text-primary transition-colors"><Facebook className="w-4 h-4" /></a>
        </div>
      </div>
    </section>
  );
};
