import React from 'react';
import { motion } from 'framer-motion';
import { PaperLayer } from './PapercutArtifact';
import { HeatWaves, AirFlow } from './PaperAnimations';

export default function SingleTower() {
  return (
    <div className="relative w-80 h-96 flex flex-col items-center justify-end pb-12 group">
      {/* Background Airflow Animation */}
      <AirFlow />

      {/* CPU Heat Waves */}
      <div className="absolute bottom-4 z-0">
        <HeatWaves />
      </div>

      {/* Baseplate / CPU */}
      <div className="relative w-56 h-12 z-20">
         <PaperLayer color="#2c3e50" offset={6} className="rounded-sm" />
         <PaperLayer color="#7f8c8d" offset={3} className="rounded-sm" />
         <div className="absolute inset-0 border border-black/10 flex items-center justify-center">
            <span className="text-[7px] font-mono text-white/20 tracking-tighter uppercase">High_Performance_Contact</span>
         </div>
      </div>

      {/* Vertical Heatpipes with Red Neon Heat Glow */}
      <div className="absolute bottom-16 w-36 h-64 flex justify-around px-8 z-10">
         {[1,2,3].map(i => (
           <div key={i} className="relative w-4 h-full">
              <motion.div 
                animate={{ 
                  opacity: [0.4, 1, 0.4],
                  scaleX: [1, 1.5, 1],
                }}
                transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.3 }}
                className="absolute inset-0 bg-flat-alizarin rounded-full blur-sm"
              />
              <PaperLayer color="#c0392b" offset={4} className="rounded-full" />
              <PaperLayer color="#e67e22" offset={2} className="rounded-full" />
           </div>
         ))}
      </div>

      {/* Massive Single Fin Stack */}
      <div className="absolute bottom-24 w-72 h-56 flex flex-col justify-between z-10">
         {[...Array(18)].map((_, i) => (
           <div key={i} className="relative w-full h-1">
              <PaperLayer color="#bdc3c7" offset={1.5} className="rounded-sm" />
              <div className="absolute inset-0 bg-flat-asbestos/10" />
           </div>
         ))}
      </div>

      {/* Industrial Side Fan */}
      <div className="absolute bottom-24 -right-4 w-14 h-56 z-30">
         <PaperLayer color="#2c3e50" offset={8} className="rounded-r-xl shadow-2xl" />
         <div className="absolute inset-0 flex flex-col justify-around py-4">
            {[1,2,3].map(i => (
              <motion.div 
                key={i} 
                animate={{ opacity: [0.2, 0.5, 0.2] }}
                transition={{ repeat: Infinity, duration: 0.8 }}
                className="w-full h-12 border-y border-white/10 bg-black/40" 
              />
            ))}
         </div>
      </div>
    </div>
  );
}
