
"use client";

import React from 'react';
import { Twitter, Instagram, Facebook, Globe } from 'lucide-react';

export const Footer = () => {
  return (
    <footer id="contact" className="bg-[#05070a] text-white py-24 px-6 md:px-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-16 mb-24">
          <div className="md:col-span-1">
            <h3 className="text-2xl font-headline font-bold text-white mb-6">VENTURE ENERGY<span className="text-primary">.</span></h3>
            <p className="text-white/40 text-xs leading-relaxed max-w-xs font-light">
              Pioneering the next frontier of human performance. Clean energy, sharp focus, zero compromise.
            </p>
          </div>
          
          <div>
            <h4 className="text-[10px] font-mono uppercase tracking-[0.3em] text-primary mb-8">Ecosystem</h4>
            <ul className="space-y-4 text-xs font-light text-white/60">
              <li><a href="#" className="hover:text-white transition-colors">Performance Lab</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Fleet Subscriptions</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Tactical Gear</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Locator</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-mono uppercase tracking-[0.3em] text-primary mb-8">Directives</h4>
            <ul className="space-y-4 text-xs font-light text-white/60">
              <li><a href="#" className="hover:text-white transition-colors">Mission Brief</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Sustainability</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Intelligence</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Recruitment</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-mono uppercase tracking-[0.3em] text-primary mb-8">Connect</h4>
            <div className="flex gap-6 mb-8">
              <a href="#" className="text-white/40 hover:text-primary transition-colors"><Twitter className="w-4 h-4" /></a>
              <a href="#" className="text-white/40 hover:text-primary transition-colors"><Instagram className="w-4 h-4" /></a>
              <a href="#" className="text-white/40 hover:text-primary transition-colors"><Facebook className="w-4 h-4" /></a>
              <a href="#" className="text-white/40 hover:text-primary transition-colors"><Globe className="w-4 h-4" /></a>
            </div>
            <p className="text-[10px] font-mono text-white/20 uppercase tracking-widest">HQ: 34.0522° N, 118.2437° W</p>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-[9px] font-mono tracking-[0.5em] text-white/20 uppercase">
            © 2024 VENTURE ENERGY CORP. ALL SYSTEMS NOMINAL.
          </p>
          <div className="flex gap-10 text-[9px] font-mono tracking-[0.5em] text-white/20 uppercase">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Compliance</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
