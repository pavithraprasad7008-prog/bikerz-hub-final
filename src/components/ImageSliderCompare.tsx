import React, { useState, useRef } from 'react';
import { Sparkles, Sliders } from 'lucide-react';

interface ImageSliderCompareProps {
  beforeImg: string;
  afterImg: string;
  heightClass?: string;
}

export default function ImageSliderCompare({ beforeImg, afterImg, heightClass = 'h-64' }: ImageSliderCompareProps) {
  const [sliderPosition, setSliderPosition] = useState(50); // percentage 0-100
  const containerRef = useRef<HTMLDivElement>(null);

  const handleSliderMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length > 0) {
      handleSliderMove(e.touches[0].clientX);
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (e.buttons === 1) { // Left mouse button clicked down
      handleSliderMove(e.clientX);
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center text-[10px] font-mono text-zinc-500 uppercase tracking-wider px-1">
        <span>◀ ISSUE REVEAL (BEFORE)</span>
        <span className="flex items-center gap-1 text-red-500">
          <Sparkles className="w-3.5 h-3.5" />
          SLIDE TO COMPARE REPAIR
        </span>
        <span className="text-right">REPAIR PROOF (AFTER) ▶</span>
      </div>

      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
        className={`relative w-full ${heightClass} rounded-2xl overflow-hidden border border-zinc-900 select-none cursor-ew-resize bg-zinc-950`}
      >
        {/* AFTER PICTURE (Base tier) */}
        <img
          src={afterImg}
          alt="After Custom Repair"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* BEFORE PICTURE (Overlay clip-path) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
        >
          <img
            src={beforeImg}
            alt="Before Issue Diagnostics"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>

        {/* DRAG HANDLE BAR */}
        <div
          className="absolute top-0 bottom-0 w-1 bg-red-650 flex items-center justify-center transform -translate-x-1/2 pointer-events-none"
          style={{ left: `${sliderPosition}%` }}
        >
          <div className="w-8 h-8 rounded-full bg-zinc-950 border border-red-500 text-red-400 flex items-center justify-center shadow-[0_0_15px_rgba(239,68,68,0.3)]">
            <Sliders className="w-4 h-4 rotate-90" />
          </div>
        </div>
      </div>
    </div>
  );
}
