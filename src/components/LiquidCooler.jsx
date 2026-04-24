import React from 'react';
import { motion } from 'framer-motion';
import PaperLayer from './PapercutArtifact';

export default function LiquidCooler() {
  const WIDTH = 576;
  const HEIGHT = 384;
  const CENTER_X = WIDTH / 2;
  const LEFT_X = CENTER_X - 192;
  const RIGHT_X = CENTER_X + 192;
  const TOP_Y = 40;

  return (
    <div
      className="relative scale-90 md:scale-100 group"
      style={{ width: WIDTH, height: HEIGHT }}
    >
      {/* 0. PC Chassis Frame */}
      <div className="absolute inset-0 border-4 border-flat-midnight/20 bg-flat-midnight/5 rounded-[2rem] shadow-inner z-0" />
      
      {/* 1. Left Pillar: Source Column (Tank + Pump) */}
      <div className="absolute z-20" style={{ left: LEFT_X - 40, top: 100, width: 80, height: 240 }}>
        {/* Main Reservoir (Top) */}
        <div className="absolute top-0 w-full h-[140px]">
          <PaperLayer color="#7f8c8d" offset={10} className="rounded-xl shadow-2xl" />
          <div className="absolute inset-2 bg-flat-midnight/90 rounded-lg border-2 border-white/10 overflow-hidden">
            <motion.div
              animate={{ height: ["40%", "60%", "40%"] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="absolute bottom-0 w-full bg-flat-peter-river/20"
            />
          </div>
        </div>
        
        {/* Industrial Pump (Bottom) */}
        <div className="absolute bottom-0 w-full h-[80px]">
          <PaperLayer color="#2c3e50" offset={6} className="rounded-lg shadow-xl" />
          <div className="absolute inset-2 flex items-center justify-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
              className="border-t-2 border-flat-peter-river rounded-full shadow-[0_0_10px_rgba(52,152,219,0.3)]"
              style={{ width: 40, height: 40 }}
            />
          </div>
        </div>
      </div>

      {/* 2. Center Pillar: Work Column (CPU Block) */}
      <div className="absolute z-20" style={{ left: CENTER_X - 64, top: 220, width: 128, height: 96 }}>
        <PaperLayer color="#2c3e50" offset={8} className="rounded-lg shadow-2xl" />
        <div className="absolute inset-0 border border-white/10 rounded-lg flex flex-col items-center justify-center overflow-hidden">
          <div className="absolute bottom-0 w-full h-1/2 bg-flat-alizarin/10 animate-pulse" />
          <span className="text-[6px] font-mono text-white/30 z-10 tracking-[0.2em] uppercase font-bold">THERMAL_CORE</span>
        </div>
      </div>

      {/* 3. Right Pillar: Return Column (Manifold) */}
      <div className="absolute z-20" style={{ left: RIGHT_X - 40, top: 100, width: 80, height: 240 }}>
        <PaperLayer color="#7f8c8d" offset={10} className="rounded-xl shadow-2xl opacity-60" />
        <div className="absolute inset-2 bg-flat-midnight/90 rounded-lg border-2 border-white/10 overflow-hidden">
          <motion.div
            animate={{ opacity: [0.1, 0.3, 0.1] }}
            transition={{ repeat: Infinity, duration: 4 }}
            className="absolute inset-0 bg-flat-orange/10"
          />
        </div>
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 text-[6px] font-mono text-flat-asbestos uppercase tracking-[0.4em] whitespace-nowrap">
          Return_Manifold
        </div>
      </div>
    </div>
  );
}
