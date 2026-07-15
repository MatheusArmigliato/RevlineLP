"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { GripVertical } from "lucide-react";

export function DynoSlider() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  // Stats data
  const stockHP = 220;
  const remapHP = 310;
  const stockTorque = 350;
  const remapTorque = 480;

  // Animated numbers based on slider position
  const currentHP = stockHP + ((remapHP - stockHP) * (sliderPosition / 100));
  const currentTorque = stockTorque + ((remapTorque - stockTorque) * (sliderPosition / 100));

  const handlePointerMove = (e: React.PointerEvent | PointerEvent) => {
    if (!isDragging || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
    const percentage = (x / rect.width) * 100;
    setSliderPosition(percentage);
  };

  useEffect(() => {
    const handleUp = () => setIsDragging(false);
    const handleMove = (e: PointerEvent) => handlePointerMove(e);
    
    if (isDragging) {
      window.addEventListener("pointerup", handleUp);
      window.addEventListener("pointermove", handleMove);
    }
    
    return () => {
      window.removeEventListener("pointerup", handleUp);
      window.removeEventListener("pointermove", handleMove);
    };
  }, [isDragging]);

  return (
    <section id="resultados" className="py-32 bg-bg-800 relative overflow-hidden">
      <div className="container mx-auto px-6">
        
        <div className="text-center mb-16">
          <h2 className="font-display font-bold text-4xl md:text-5xl uppercase tracking-tighter text-white mb-4">
            A Prova <span className="text-red-primary">no Dyno</span>
          </h2>
          <p className="text-text-mid max-w-2xl mx-auto text-lg">
            Arraste o slider e veja a diferença real de potência e torque que nosso remapeamento entrega.
          </p>
        </div>

        <div className="max-w-5xl mx-auto glass-card rounded-3xl p-6 md:p-12 relative">
          
          {/* Stats Display */}
          <div className="flex justify-between items-center mb-8 gap-4 flex-wrap">
            <div className="flex flex-col">
              <span className="text-xs font-bold uppercase tracking-widest text-text-mid mb-1">Potência (HP)</span>
              <div className="font-mono text-5xl md:text-7xl font-bold text-white tabular-nums">
                {Math.round(currentHP)}<span className="text-2xl text-red-primary">cv</span>
              </div>
              <div className="text-sm font-bold text-red-primary mt-2">
                +{Math.round(currentHP - stockHP)}cv Ganho
              </div>
            </div>
            
            <div className="flex flex-col text-right">
              <span className="text-xs font-bold uppercase tracking-widest text-text-mid mb-1">Torque (NM)</span>
              <div className="font-mono text-5xl md:text-7xl font-bold text-white tabular-nums">
                {Math.round(currentTorque)}<span className="text-2xl text-red-primary">nm</span>
              </div>
              <div className="text-sm font-bold text-red-primary mt-2">
                +{Math.round(currentTorque - stockTorque)}nm Ganho
              </div>
            </div>
          </div>

          {/* Interactive Graph Area */}
          <div 
            ref={containerRef}
            className="relative w-full h-[300px] md:h-[400px] bg-bg-900 rounded-xl overflow-hidden cursor-ew-resize border border-stroke"
            onPointerDown={(e) => {
              setIsDragging(true);
              handlePointerMove(e);
            }}
          >
            {/* Grid lines */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#2A2A2E_1px,transparent_1px),linear-gradient(to_bottom,#2A2A2E_1px,transparent_1px)] bg-[size:40px_40px] opacity-20"></div>

            {/* BASE LAYER: Original Stock Graph (Gray) */}
            <div className="absolute inset-0 flex items-end">
               {/* Decorative SVG Graph for Stock */}
               <svg viewBox="0 0 1000 400" preserveAspectRatio="none" className="w-full h-full absolute bottom-0">
                  <path d="M0,400 Q100,350 200,300 T400,250 T600,200 T800,180 T1000,180 L1000,400 Z" fill="rgba(160,160,166,0.1)" />
                  <path d="M0,400 Q100,350 200,300 T400,250 T600,200 T800,180 T1000,180" fill="none" stroke="#A0A0A6" strokeWidth="2" strokeDasharray="5,5" />
               </svg>
            </div>

            {/* TOP LAYER: Remap Graph (Red) clipped by slider */}
            <div 
              className="absolute inset-0 flex items-end"
              style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
            >
              {/* Decorative SVG Graph for Remap */}
              <svg viewBox="0 0 1000 400" preserveAspectRatio="none" className="w-full h-full absolute bottom-0">
                  <defs>
                    <linearGradient id="redGlow" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="rgba(224,16,32,0.4)" />
                      <stop offset="100%" stopColor="rgba(224,16,32,0)" />
                    </linearGradient>
                  </defs>
                  <path d="M0,400 Q100,320 200,250 T400,150 T600,80 T800,50 T1000,50 L1000,400 Z" fill="url(#redGlow)" />
                  <path d="M0,400 Q100,320 200,250 T400,150 T600,80 T800,50 T1000,50" fill="none" stroke="#E01020" strokeWidth="4" className="drop-shadow-[0_0_8px_rgba(255,34,51,0.8)]" />
               </svg>
            </div>

            {/* Slider Handle */}
            <div 
              className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize z-10 shadow-[0_0_10px_rgba(255,255,255,0.5)] flex items-center justify-center transform -translate-x-1/2"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="w-8 h-12 bg-white rounded-md flex items-center justify-center shadow-lg text-bg-900 absolute">
                <GripVertical className="w-5 h-5" />
              </div>
            </div>

            {/* Labels inside graph */}
            <div className="absolute top-4 left-4 flex gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-text-mid"></div>
                <span className="text-xs font-bold text-text-mid uppercase tracking-widest">Original</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-primary shadow-[0_0_10px_rgba(224,16,32,0.8)]"></div>
                <span className="text-xs font-bold text-white uppercase tracking-widest">Remap Stage 2</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
