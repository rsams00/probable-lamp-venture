
"use client";

import React, { useState, useEffect } from 'react';
import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { LoadingOverlay } from '@/components/LoadingOverlay';
import { ProductSection, NutritionSection, FAQSection, CTASection } from '@/components/StandardSections';
import { Footer } from '@/components/Footer';

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  // Initialize theme on mount
  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  return (
    <>
      {isLoading ? (
        <LoadingOverlay onComplete={() => setIsLoading(false)} />
      ) : (
        <main className="relative animate-fade-in">
          <Navbar />
          <HeroSection />
          
          <div className="relative z-30">
            <ProductSection />
            <div id="ingredients" className="bg-muted/10 h-1" /> {/* Simple anchor target */}
            <NutritionSection />
            
            <section id="reviews" className="py-24 px-6 md:px-12 text-center bg-background">
              <h2 className="text-4xl mb-12">WHAT THEY SAY</h2>
              <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
                {[1, 2, 3].map(i => (
                  <div key={i} className="p-8 border rounded-3xl bg-muted/20">
                    <p className="text-lg italic mb-6">"This isn't just a drink, it's a sensory masterclass. The attention to detail in the flavor profiling is insane."</p>
                    <div className="flex items-center justify-center gap-2 mb-2">
                      {Array.from({ length: 5 }).map((_, star) => (
                        <span key={star} className="text-primary text-xs">★</span>
                      ))}
                    </div>
                    <span className="text-xs uppercase font-bold tracking-widest text-foreground/40">James C. | Liquid Enthusiast</span>
                  </div>
                ))}
              </div>
            </section>

            <FAQSection />
            <CTASection />
            <Footer />
          </div>
        </main>
      )}
    </>
  );
}
