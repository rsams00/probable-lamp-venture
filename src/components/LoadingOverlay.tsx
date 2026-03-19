
"use client";

import React, { useEffect, useState } from 'react';
import { Progress } from '@/components/ui/progress';

export const LoadingOverlay = ({ onComplete }: { onComplete: () => void }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 500);
          return 100;
        }
        return prev + Math.random() * 20;
      });
    }, 120);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[100] bg-[#05070a] flex flex-col items-center justify-center p-6 text-center">
      <div className="mb-12">
        <h1 className="text-5xl font-headline tracking-tighter text-white mb-2">VENTURE ENERGY</h1>
        <div className="flex items-center justify-center gap-2">
          <div className="h-[1px] w-8 bg-primary" />
          <p className="text-[10px] font-mono tracking-[0.4em] text-primary uppercase">Peak Performance Fuel</p>
          <div className="h-[1px] w-8 bg-primary" />
        </div>
      </div>
      
      <div className="w-full max-w-xs">
        <Progress value={progress} className="h-[2px] bg-white/5" />
        <div className="mt-4 flex justify-between text-[9px] font-mono tracking-widest uppercase text-white/30">
          <span>Initializing Systems</span>
          <span>{Math.floor(progress)}%</span>
        </div>
      </div>
    </div>
  );
};
