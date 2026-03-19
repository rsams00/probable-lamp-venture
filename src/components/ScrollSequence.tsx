
"use client";

import React, { useRef, useEffect, useState } from 'react';

interface ScrollSequenceProps {
  frames: string[];
  containerRef: React.RefObject<HTMLDivElement | null>;
  onProgress?: (progress: number) => void;
}

export const ScrollSequence = ({ frames, containerRef, onProgress }: ScrollSequenceProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Preload images
  useEffect(() => {
    let loadedCount = 0;
    const loadedImages: HTMLImageElement[] = [];

    frames.forEach((src, index) => {
      const img = new Image();
      img.src = src;
      img.onload = () => {
        loadedCount++;
        loadedImages[index] = img;
        if (loadedCount === frames.length) {
          setImages(loadedImages);
        }
      };
    });
  }, [frames]);

  // Handle scroll to map to frame index
  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      
      const rect = containerRef.current.getBoundingClientRect();
      const totalHeight = rect.height - window.innerHeight;
      const progress = Math.min(Math.max(-rect.top / totalHeight, 0), 1);
      
      const frameIndex = Math.floor(progress * (frames.length - 1));
      setCurrentIndex(frameIndex);
      if (onProgress) onProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [frames.length, containerRef, onProgress]);

  // Render to canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || images.length === 0) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = images[currentIndex] || images[0];
    if (!img) return;

    // Draw image with "cover" behavior
    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;
    const imgWidth = img.width;
    const imgHeight = img.height;
    
    const ratio = Math.max(canvasWidth / imgWidth, canvasHeight / imgHeight);
    const newWidth = imgWidth * ratio;
    const newHeight = imgHeight * ratio;
    const x = (canvasWidth - newWidth) / 2;
    const y = (canvasHeight - newHeight) / 2;

    ctx.clearRect(0, 0, canvasWidth, canvasHeight);
    ctx.drawImage(img, x, y, newWidth, newHeight);
  }, [currentIndex, images]);

  // Resize canvas
  useEffect(() => {
    const resize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth * window.devicePixelRatio;
        canvasRef.current.height = window.innerHeight * window.devicePixelRatio;
      }
    };
    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="w-full h-full block"
      style={{ width: '100vw', height: '100vh' }}
    />
  );
};
