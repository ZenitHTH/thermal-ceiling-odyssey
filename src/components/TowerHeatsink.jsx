import React from 'react';
import { motion } from 'framer-motion';
import { PaperLayer } from './PapercutArtifact';
import { HeatWaves, AirFlow } from './PaperAnimations';

function HeatsinkUnit({ offset = 0 }) {
  return (
    <div className="relative w-40 h-64 flex flex-col items-center justify-end pb-8" style={{ transform: `translateX(${offset}px)` }}>
      {/* Vertical Heatpipes with Red Neon */}
      <div className="absolute bottom-12 w-24 h-48 flex justify-around px-4 z-10">
         {[1,2].map(i => (
           <div key={i} className="relative w-3 h-full">
              <motion.div 
                animate={{ opacity: [0.5, 1, 0.5], scaleX: [1, 1.4, 1] }}
                transition={{ repeat: Infinity, duration: 1.2, delay: i * 0.2 }}
                className="absolute inset-0 bg-flat-alizarin rounded-full blur-md"
              />
              <PaperLayer color="#c0392b" offset={4} className="rounded-full" />
              <PaperLayer color="#e67e22" offset={2} className="rounded-full" />
           </div>
         ))}
      </div>

      {/* Fin Stack */}
      <div className="absolute bottom-16 w-36 h-36 flex flex-col justify-between z-10">
         {[...Array(12)].map((_, i) => (
           <div key={i} className="relative w-full h-1">
              <PaperLayer color="#bdc3c7" offset={1.5} className="rounded-sm" />
              <div className="absolute inset-0 bg-flat-asbestos/20" />
           </div>
         ))}
      </div>

      {/* CPU Base */}
      <div className="relative w-32 h-8 z-20">
         <PaperLayer color="#2c3e50" offset={4} className="rounded-sm" />
         <div className="absolute inset-0 border border-white/5 flex items-center justify-center">
            <span className="text-[6px] font-mono text-white/20">PROC_NODE</span>
         </div>
      </div>
      <HeatWaves />
    </div>
  );
}

export default function TowerHeatsink() {
  return (
    <div className="relative w-[32rem] h-96 flex items-center justify-center group scale-90 md:scale-100">
      {/* Server Chassis */}
      <div className="absolute inset-0 border-2 border-flat-midnight/20 bg-flat-midnight/5 rounded-3xl shadow-inner" />
      <PaperLayer color="#2c3e50" offset={16} className="rounded-3xl opacity-10" />

      {/* Dual CPU Configuration */}
      <div className="flex gap-16 items-end pb-12">
        <HeatsinkUnit offset={-20} />
        <HeatsinkUnit offset={20} />
      </div>

      {/* Industrial Fan Wall (Right) */}
      <div className="absolute right-4 top-1/2 -translate-y-1/2 w-16 h-80 flex flex-col justify-around py-4">
         {[1,2,3].map(i => (
           <div key={i} className="relative w-12 h-20">
              <PaperLayer color="#34495e" offset={6} className="rounded-xl shadow-2xl" />
              <div className="absolute inset-0 flex items-center justify-center">
                 <motion.div 
                   animate={{ rotate: 360 }}
                   transition={{ repeat: Infinity, duration: 0.2, ease: "linear" }}
                   className="w-10 h-10 border-4 border-white/10 rounded-full border-dashed"
                 />
              </div>
           </div>
         ))}
      </div>

      {/* Airflow Particles */}
      <div className="absolute inset-0 z-30">
        <AirFlow />
      </div>

      {/* Technical Labels */}
      <div className="absolute top-6 left-8 flex flex-col gap-1">
         <div className="text-[8px] font-mono text-flat-midnight font-bold tracking-widest uppercase">
            RACK_ID: DC_AUDIT_402 // POWER_MODE: HIGH_DENSITY
         </div>
         <div className="flex gap-4">
            <div className="text-[7px] font-mono text-flat-emerald opacity-60">LOAD: 1.21 MW</div>
            <div className="text-[7px] font-mono text-flat-alizarin opacity-60">TEMP: 88.4°C</div>
         </div>
      </div>
      
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 font-mono text-[7px] text-flat-midnight opacity-30 uppercase tracking-[0.5em]">
         Industrial_Scale_Calculation_Array
      </div>
    </div>
  );
}
