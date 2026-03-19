
"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Star, Zap, Activity, ShieldCheck, Target } from 'lucide-react';

export const ProductSection = () => (
  <section id="product" className="py-32 px-6 md:px-12 bg-[#05070a] relative overflow-hidden">
    <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-24 items-center">
      <div className="animate-slide-up">
        <div className="flex items-center gap-2 mb-6">
          <div className="h-[1px] w-6 bg-primary" />
          <span className="text-[10px] font-mono uppercase tracking-[0.5em] text-primary">Core Formula</span>
        </div>
        <h2 className="text-5xl md:text-6xl mb-10 leading-[1.1]">The Science of <span className="text-primary italic">Unstoppable</span></h2>
        <p className="text-base text-white/50 mb-10 leading-relaxed font-light">
          Venture Energy is engineered for those who treat life like a mission. Our formula balances high-octane energy with cognitive stabilizers, ensuring you hit your targets without the crash. No fluff, no filler—just pure performance.
        </p>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {[
            { icon: <Target className="w-4 h-4 text-primary" />, text: "Neuro-Focus Matrix" },
            { icon: <ShieldCheck className="w-4 h-4 text-primary" />, text: "Clean Extraction Lab-Verified" },
            { icon: <Activity className="w-4 h-4 text-primary" />, text: "Zero Crash Sustainment" },
            { icon: <Zap className="w-4 h-4 text-primary" />, text: "L-Theanine Stabilized" }
          ].map((item, i) => (
            <li key={i} className="flex items-center gap-4 text-[11px] uppercase tracking-widest font-bold">
              <span className="p-2.5 bg-white/5 border border-white/10 rounded-lg">{item.icon}</span>
              {item.text}
            </li>
          ))}
        </ul>
      </div>
      <div className="relative aspect-square bg-gradient-to-br from-white/5 to-transparent rounded-[3rem] border border-white/5 overflow-hidden shadow-2xl">
        <img 
          src="https://picsum.photos/seed/venture-tech/1000/1000" 
          alt="Technical Macro" 
          className="w-full h-full object-cover opacity-60 hover:opacity-100 transition-all duration-1000"
          data-ai-hint="tech macro"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#05070a] to-transparent opacity-60" />
      </div>
    </div>
  </section>
);

export const NutritionSection = () => (
  <section id="nutrition" className="py-32 px-6 md:px-12 bg-black">
    <div className="max-w-7xl mx-auto flex flex-col items-center">
      <div className="text-center mb-20">
        <h2 className="text-4xl mb-4">TACTICAL STATS</h2>
        <p className="text-white/30 text-xs tracking-[0.3em] font-mono">SPECIFICATION OVERVIEW</p>
      </div>
      <Card className="w-full max-w-md border border-white/10 bg-[#05070a] shadow-2xl rounded-2xl overflow-hidden">
        <CardHeader className="border-b border-white/5 bg-white/[0.02]">
          <CardTitle className="text-2xl font-bold tracking-tight">V-1 ENERGY CORE</CardTitle>
          <p className="text-[10px] uppercase font-mono text-white/40">Serving Size: 1 Unit (12 FL OZ)</p>
        </CardHeader>
        <CardContent className="p-8 font-mono text-xs">
          <div className="flex justify-between items-end border-b-2 border-white pb-2 mb-4">
            <span className="font-bold text-lg uppercase italic">Potential Energy</span>
            <span className="text-4xl font-bold">10</span>
          </div>
          <div className="space-y-3 border-b border-white/10 pb-4 mb-4">
            <div className="flex justify-between"><span>Lipid Density</span><span className="font-bold">0%</span></div>
            <div className="flex justify-between"><span>Sodium Balance</span><span className="font-bold">0%</span></div>
            <div className="flex justify-between font-bold border-t border-white/10 pt-3"><span>Carbohydrate Charge</span><span>1%</span></div>
            <div className="flex justify-between pl-4 text-white/60"><span>Active Sugars</span><span>3g</span></div>
            <div className="flex justify-between font-bold border-t border-white/10 pt-3"><span>Neuro-Complex</span><span>1200mg</span></div>
          </div>
          <p className="text-[9px] leading-relaxed text-white/20 italic uppercase tracking-tighter">
            *Percentage values based on standard human baseline requirements. Results may vary by metabolism and mission intensity.
          </p>
        </CardContent>
      </Card>
    </div>
  </section>
);

export const FAQSection = () => (
  <section id="faq" className="py-32 px-6 md:px-12 bg-[#05070a]">
    <div className="max-w-3xl mx-auto">
      <h2 className="text-4xl text-center mb-20 tracking-tighter">INTEL DEBRIEF</h2>
      <Accordion type="single" collapsible className="w-full">
        <AccordionItem value="item-1" className="border-white/5">
          <AccordionTrigger className="text-sm uppercase tracking-widest hover:text-primary py-6">Operational Range</AccordionTrigger>
          <AccordionContent className="text-white/40 leading-relaxed text-xs">
            Global logistics enabled. North America and EU fulfillment within 48-hour windows. Real-time tracking provided on all deployments.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-2" className="border-white/5">
          <AccordionTrigger className="text-sm uppercase tracking-widest hover:text-primary py-6">Container Integrity</AccordionTrigger>
          <AccordionContent className="text-white/40 leading-relaxed text-xs">
            100% Aerospace-grade aluminum. Fully recyclable. Our reclamation initiative ensures zero waste in the energy cycle.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-3" className="border-white/5">
          <AccordionTrigger className="text-sm uppercase tracking-widest hover:text-primary py-6">Focus Matrix</AccordionTrigger>
          <AccordionContent className="text-white/40 leading-relaxed text-xs">
            We utilize L-Theanine and Alpha-GPC to smooth the stimulant curve. This ensures clean energy without the jitter associated with conventional beverages.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  </section>
);

export const CTASection = () => (
  <section className="py-32 px-6 md:px-12 bg-primary text-white text-center">
    <div className="max-w-4xl mx-auto">
      <h2 className="text-6xl md:text-8xl mb-8 leading-none font-headline font-bold">READY FOR DEPLOYMENT?</h2>
      <p className="text-sm mb-16 opacity-80 uppercase tracking-[0.3em] max-w-2xl mx-auto font-medium">Join the Venture Vanguard. Secure your monthly supply of V-1 energy cores.</p>
      <div className="flex flex-col md:flex-row gap-4 justify-center">
        <input 
          type="email" 
          placeholder="SECURE EMAIL" 
          className="bg-black/10 border-2 border-white/20 px-8 py-5 rounded-full focus:outline-none focus:border-white placeholder:text-white/40 text-center md:text-left min-w-[320px] font-mono text-xs"
        />
        <button className="rounded-full px-12 py-5 bg-white text-black hover:bg-white/90 transition-all font-bold text-xs tracking-widest uppercase">
          Initialize Subscription
        </button>
      </div>
    </div>
  </section>
);
