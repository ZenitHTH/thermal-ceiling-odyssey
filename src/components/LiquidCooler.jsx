import React from 'react';
import { motion } from 'framer-motion';
import { PaperLayer } from './PapercutArtifact';

// Sub-components for better modularity
function Coupling({ x, y, rotate = 0 }) {
  return (
    <div
      className="absolute z-30 flex items-center justify-center"
      style={{ left: x - 16, top: y - 8, width: 32, height: 16, transform: `rotate(${rotate}deg)` }}
    >
      <div className="w-full h-full bg-flat-asbestos rounded-sm shadow-md border border-black/10" />
      <div className="absolute w-full h-0.5 bg-white/10 top-1" />
    </div>
  );
}

const LeftPillar = ({ leftX }) => (
  <div className="absolute z-20" style={{ left: leftX - 40, top: 100, width: 80, height: 240 }}>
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
    <div className="absolute -top-4 left-1/2 -translate-x-1/2 text-[6px] font-mono text-flat-asbestos uppercase tracking-[0.4em] whitespace-nowrap">
      Source_Reservoir
    </div>
  </div>
);

const CenterPillar = ({ centerX }) => (
  <div className="absolute z-20" style={{ left: centerX - 64, top: 220, width: 128, height: 96 }}>
    <PaperLayer color="#2c3e50" offset={8} className="rounded-lg shadow-2xl" />
    <div className="absolute inset-0 border border-white/10 rounded-lg flex flex-col items-center justify-center overflow-hidden">
      <motion.div
        animate={{ opacity: [0.1, 0.3, 0.1] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-0 w-full h-1/2 bg-flat-alizarin/10"
      />
      <span className="text-[6px] font-mono text-white/30 z-10 tracking-[0.2em] uppercase font-bold">THERMAL_CORE</span>
    </div>
  </div>
);

const RightPillar = ({ rightX }) => (
  <div className="absolute z-20" style={{ left: rightX - 40, top: 100, width: 80, height: 240 }}>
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
);

export default function LiquidCooler() {
  const WIDTH = 576;
  const HEIGHT = 384;
  const CENTER_X = WIDTH / 2;
  const LEFT_X = CENTER_X - 192;
  const RIGHT_X = CENTER_X + 192;

  return (
    <div
      className="relative scale-90 md:scale-100 group"
      style={{ width: WIDTH, height: HEIGHT }}
    >
      {/* 0. PC Chassis Frame */}
      <div className="absolute inset-0 border-4 border-flat-midnight/20 bg-flat-midnight/5 rounded-[2rem] shadow-inner z-0" />
      
      {/* 1. Left Pillar: Source Column (Tank + Pump) */}
      <LeftPillar leftX={LEFT_X} />

      {/* 2. Center Pillar: Work Column (CPU Block) */}
      <CenterPillar centerX={CENTER_X} />

      {/* 3. Right Pillar: Return Column (Manifold) */}
      <RightPillar rightX={RIGHT_X} />

      {/* 4. Header: Dissipator Radiator */}
      <div className="absolute z-20" style={{ left: 40, top: 20, width: 496, height: 48 }}>
        <PaperLayer color="#2c3e50" offset={8} className="rounded-md shadow-2xl" />
        <div className="absolute inset-2 flex justify-around px-8">
          {[...Array(40)].map((_, i) => (
            <div key={i} className="h-full bg-black/40 rounded-full" style={{ width: 4 }} />
          ))}
        </div>
      </div>

      {/* 5. Precision Fittings (Couplings) */}
      <Coupling x={LEFT_X} y={240} rotate={90} />   {/* Tank Out */}
      <Coupling x={LEFT_X} y={260} rotate={90} />   {/* Pump In */}
      <Coupling x={LEFT_X + 40} y={300} />  {/* Pump Out */}
      <Coupling x={CENTER_X - 64} y={300} /> {/* CPU In */}
      <Coupling x={CENTER_X} y={220} rotate={90} />      {/* CPU Out */}
      <Coupling x={CENTER_X} y={68} rotate={90} />       {/* Rad In */}
      <Coupling x={RIGHT_X} y={68} rotate={90} />        {/* Rad Out */}
      <Coupling x={RIGHT_X} y={100} rotate={90} />       {/* Manifold In */}
      <Coupling x={RIGHT_X - 40} y={120} />  {/* Manifold Out */}
      <Coupling x={LEFT_X + 40} y={120} />   {/* Tank Return */}

      {/* 6. Hardline Industrial Loop (SVG) */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-10" viewBox={`0 0 ${WIDTH} ${HEIGHT}`}>
        {/* Supply: Tank -> Pump */}
        <path d={`M ${LEFT_X} 240 L ${LEFT_X} 260`} fill="none" stroke="#38bdf8" strokeWidth="8" opacity="0.3" />

        {/* Pressure: Pump -> CPU */}
        <path d={`M ${LEFT_X + 40} 300 L ${CENTER_X - 64} 300`} fill="none" stroke="#38bdf8" strokeWidth="8" opacity="0.3" />

        {/* Heat: CPU -> Rad */}
        <path d={`M ${CENTER_X} 220 L ${CENTER_X} 68`} fill="none" stroke="#f43f5e" strokeWidth="8" opacity="0.3" />

        {/* Radiator Internal Flow */}
        <path d={`M ${CENTER_X} 68 L ${CENTER_X} 44 L ${RIGHT_X} 44 L ${RIGHT_X} 68`} fill="none" stroke="#fbbf24" strokeWidth="8" opacity="0.3" />

        {/* Cooling: Rad -> Manifold */}
        <path d={`M ${RIGHT_X} 68 L ${RIGHT_X} 100`} fill="none" stroke="#fbbf24" strokeWidth="8" opacity="0.3" />

        {/* Return: Manifold -> Tank */}
        <path d={`M ${RIGHT_X - 40} 120 L ${LEFT_X + 40} 120`} fill="none" stroke="#fbbf24" strokeWidth="8" opacity="0.3" />
      </svg>

      {/* 7. Dynamic Thermal Particles */}
      <div className="absolute inset-0 pointer-events-none z-10">
        {[
          // 1. Tank -> Pump (Cold)
          { x: [LEFT_X, LEFT_X], y: [240, 260], color: '#38bdf8', duration: 0.8 },
          // 2. Pump -> CPU (Cold)
          { x: [LEFT_X + 40, CENTER_X - 64], y: [300, 300], color: '#38bdf8', duration: 1.5 },
          // 3. CPU -> Radiator (Hot)
          { x: [CENTER_X, CENTER_X], y: [220, 68], color: '#f43f5e', duration: 1.2 },
          // 4. Radiator Internal Flow
          { x: [CENTER_X, CENTER_X, RIGHT_X, RIGHT_X], y: [68, 44, 44, 68], color: '#fbbf24', duration: 1.5 },
          // 5. Radiator -> Manifold (Cooled)
          { x: [RIGHT_X, RIGHT_X], y: [68, 100], color: '#fbbf24', duration: 0.8 },
          // 6. Manifold -> Tank (Return)
          { x: [RIGHT_X - 40, LEFT_X + 40], y: [120, 120], color: '#fbbf24', duration: 2 }
        ].map((segment, segIdx) => (
          [...Array(3)].map((_, i) => (
            <motion.div
              key={`${segIdx}-${i}`}
              animate={{ 
                x: segment.x, 
                y: segment.y,
                opacity: [0, 1, 0] 
              }}
              transition={{ 
                repeat: Infinity, 
                duration: segment.duration, 
                delay: (segment.duration / 3) * i,
                ease: "linear" 
              }}
              className="absolute rounded-full blur-[1px]"
              style={{ 
                width: 12, 
                height: 12, 
                left: -6, 
                top: -6,
                backgroundColor: segment.color 
              }}
            />
          ))
        ))}
      </div>

      {/* 8. Industrial Branding & Status */}
      <div className="absolute bottom-6 left-8 font-mono text-[7px] text-flat-midnight opacity-40 uppercase tracking-[0.5em] flex flex-col gap-1">
        <span>System_Type:</span>
        <span>SYMMETRICAL_INDUSTRIAL_LOOP_v08</span>
        <span>Status: OPTIMIZED</span>
      </div>
    </div>
  );
}
