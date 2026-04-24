import React from 'react';
import { motion } from 'framer-motion';
import { PaperLayer } from './PapercutArtifact';

// Sub-components for better modularity
function Coupling({ x, y, rotate = 0 }) {
  return (
    <div
      className="absolute z-30 flex items-center justify-center"
      style={{ left: x - 12, top: y - 6, width: 24, height: 12, transform: `rotate(${rotate}deg)` }}
    >
      <div className="w-full h-full bg-flat-asbestos rounded-sm shadow-md border border-black/10" />
      <div className="absolute w-full h-0.5 bg-white/10 top-1" />
    </div>
  );
}

const LeftPillar = ({ leftX }) => (
  <div className="absolute z-20" style={{ left: leftX - 30, top: 75, width: 60, height: 180 }}>
    {/* Main Reservoir (Top) */}
    <div className="absolute top-0 w-full h-[105px]">
      <PaperLayer color="#7f8c8d" offset={8} className="rounded-xl shadow-2xl" />
      <div className="absolute inset-2 bg-flat-midnight/90 rounded-lg border-2 border-white/10 overflow-hidden">
        <motion.div
          animate={{ height: ["40%", "60%", "40%"] }}
          transition={{ repeat: Infinity, duration: 3 }}
          className="absolute bottom-0 w-full bg-flat-peter-river/20"
        />
      </div>
    </div>

    {/* Industrial Pump (Bottom) */}
    <div className="absolute bottom-0 w-full h-[60px]">
      <PaperLayer color="#2c3e50" offset={5} className="rounded-lg shadow-xl" />
      <div className="absolute inset-2 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
          className="border-t-2 border-flat-peter-river rounded-full shadow-[0_0_10px_rgba(52,152,219,0.3)]"
          style={{ width: 30, height: 30 }}
        />
      </div>
    </div>
    <div className="absolute -top-4 left-1/2 -translate-x-1/2 text-[6px] font-mono text-flat-asbestos uppercase tracking-[0.4em] whitespace-nowrap">
      Source_Reservoir
    </div>
  </div>
);

const CenterPillar = ({ centerX }) => (
  <div className="absolute z-20" style={{ left: centerX - 48, top: 165, width: 96, height: 72 }}>
    <PaperLayer color="#2c3e50" offset={6} className="rounded-lg shadow-2xl" />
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
  <div className="absolute z-20" style={{ left: rightX - 30, top: 75, width: 60, height: 180 }}>
    <PaperLayer color="#7f8c8d" offset={8} className="rounded-xl shadow-2xl opacity-60" />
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
  const WIDTH = 432;
  const HEIGHT = 288;
  const CENTER_X = WIDTH / 2;
  const LEFT_X = CENTER_X - 144;
  const RIGHT_X = CENTER_X + 144;

  return (
    <div
      className="relative group overflow-hidden"
      style={{ width: WIDTH, height: HEIGHT }}
    >
      {/* 1. Left Pillar: Source Column (Tank + Pump) */}
      <LeftPillar leftX={LEFT_X} />

      {/* 2. Center Pillar: Work Column (CPU Block) */}
      <CenterPillar centerX={CENTER_X} />

      {/* 3. Right Pillar: Return Column (Manifold) */}
      <RightPillar rightX={RIGHT_X} />

      {/* 4. Header: Dissipator Radiator */}
      <div className="absolute z-20" style={{ left: 30, top: 15, width: 372, height: 36 }}>
        <PaperLayer color="#2c3e50" offset={6} className="rounded-md shadow-2xl" />
        <div className="absolute inset-2 flex justify-around px-6">
          {[...Array(30)].map((_, i) => (
            <div key={i} className="h-full bg-black/40 rounded-full" style={{ width: 3 }} />
          ))}
        </div>
      </div>

      {/* 5. Precision Fittings (Couplings) */}
      <Coupling x={LEFT_X} y={180} rotate={90} />   {/* Tank Out */}
      <Coupling x={LEFT_X} y={195} rotate={90} />   {/* Pump In */}
      <Coupling x={LEFT_X + 30} y={225} />           {/* Pump Out */}
      <Coupling x={CENTER_X - 48} y={225} />         {/* CPU In */}
      <Coupling x={CENTER_X} y={165} rotate={90} />  {/* CPU Out */}
      <Coupling x={CENTER_X} y={51} rotate={90} />   {/* Rad In */}
      <Coupling x={RIGHT_X} y={51} rotate={90} />    {/* Rad Out */}
      <Coupling x={RIGHT_X} y={75} rotate={90} />    {/* Manifold In */}
      <Coupling x={RIGHT_X - 30} y={90} />           {/* Manifold Out */}
      <Coupling x={LEFT_X + 30} y={90} />            {/* Tank Return */}

      {/* 6. Hardline Industrial Loop (SVG) */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-10" viewBox={`0 0 ${WIDTH} ${HEIGHT}`}>
        {/* Pressure: Pump Out -> CPU In */}
        <path d={`M ${LEFT_X + 30} 225 L ${CENTER_X - 48} 225`} fill="none" stroke="#38bdf8" strokeWidth="9" opacity="0.3" />

        {/* Heat: CPU Out -> Rad In */}
        <path d={`M ${CENTER_X} 165 L ${CENTER_X} 51`} fill="none" stroke="#f43f5e" strokeWidth="9" opacity="0.3" />

        {/* Rad internal: center -> right */}
        <path d={`M ${CENTER_X} 33 L ${RIGHT_X} 33`} fill="none" stroke="#fbbf24" strokeWidth="9" opacity="0.3" />

        {/* Return: Manifold Out -> Tank Return */}
        <path d={`M ${RIGHT_X - 30} 90 L ${LEFT_X + 30} 90`} fill="none" stroke="#fbbf24" strokeWidth="9" opacity="0.3" />
      </svg>

      {/* 7. Dynamic Thermal Particles */}
      <div className="absolute inset-0 pointer-events-none z-10">
        {[
          // 1. Pump -> CPU (Cold)
          { x: [LEFT_X + 30, CENTER_X - 48], y: [225, 225], color: '#38bdf8', duration: 1.5 },
          // 2. CPU -> Radiator (Hot)
          { x: [CENTER_X, CENTER_X], y: [165, 51], color: '#f43f5e', duration: 1.2 },
          // 3. Radiator Internal Flow
          { x: [CENTER_X, CENTER_X, RIGHT_X, RIGHT_X], y: [51, 33, 33, 51], color: '#fbbf24', duration: 1.5 },
          // 4. Manifold -> Tank (Return)
          { x: [RIGHT_X - 30, LEFT_X + 30], y: [90, 90], color: '#fbbf24', duration: 2 }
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
                width: 9,
                height: 9,
                left: -4,
                top: -4,
                backgroundColor: segment.color
              }}
            />
          ))
        ))}
      </div>

      {/* 8. Industrial Branding & Status */}
      <div className="absolute bottom-4 left-6 font-mono text-[6px] text-flat-midnight opacity-40 uppercase tracking-[0.5em] flex flex-col gap-1">
        <span>System_Type:</span>
        <span>SYMMETRICAL_INDUSTRIAL_LOOP_v08</span>
        <span>Status: OPTIMIZED</span>
      </div>
    </div>
  );
}
