import React from 'react';
import { motion } from 'framer-motion';
import { PaperLayer } from './PapercutArtifact';

export default function SmallFan() {
  return (
    <div className="relative flex flex-col items-center select-none" style={{ width: 260 }}>

      {/* ══ 1. Fan housing — side profile (thin, sitting on heatsink) ══ */}
      <div
        className="relative z-30 flex items-center overflow-hidden"
        style={{
          width: 200,
          height: 28,
          background: 'linear-gradient(180deg, #1a1a2e 0%, #252540 100%)',
          border: '1.5px solid #111',
          borderBottom: '2px solid #333',
          borderRadius: '2px 2px 0 0',
        }}
      >
        {/* Fan blade edges — seen from side = thin spinning horizontal bars */}
        <motion.div
          animate={{ x: [-200, 200] }}
          transition={{ repeat: Infinity, duration: 0.5, ease: 'linear' }}
          className="absolute inset-0 flex items-center"
          style={{ gap: 0 }}
        >
          {[...Array(16)].map((_, i) => (
            <div
              key={i}
              style={{
                width: 6,
                height: '60%',
                background: i % 2 === 0
                  ? 'rgba(255,255,255,0.18)'
                  : 'rgba(255,255,255,0.04)',
                flexShrink: 0,
                marginRight: 7,
                borderRadius: 1,
              }}
            />
          ))}
        </motion.div>

        {/* Fan housing frame (left edge) */}
        <div className="absolute left-0 inset-y-0 w-3 z-10"
          style={{ background: 'linear-gradient(90deg, #111 0%, transparent 100%)' }} />

        {/* Fan housing frame (right edge) */}
        <div className="absolute right-0 inset-y-0 w-3 z-10"
          style={{ background: 'linear-gradient(270deg, #111 0%, transparent 100%)' }} />

        {/* Mounting clip hints (small tabs on sides) */}
        <div className="absolute left-2 inset-y-0 w-px bg-white/10 z-20" />
        <div className="absolute right-2 inset-y-0 w-px bg-white/10 z-20" />

        {/* Label on housing */}
        <div className="absolute right-4 top-1/2 -translate-y-1/2 text-[5px] font-mono text-white/20 tracking-widest z-20 uppercase">
          40mm
        </div>

        {/* Power wires */}
        <div className="absolute -right-6 top-1/2 -translate-y-1/2 flex flex-col gap-0.5 z-30">
          <div className="rounded-full" style={{ width: 22, height: 3, background: '#c0392b' }} />
          <div className="rounded-full" style={{ width: 22, height: 3, background: '#111' }} />
        </div>
      </div>

      {/* ══ 2. Heatsink — gold, VERTICAL fins seen edge-on from the side ══ */}
      <div className="relative z-20 flex flex-col" style={{ width: 220 }}>

        {/* Fin array: vertical fins seen from the side = gold background + dark thin slits */}
        <div
          className="relative overflow-hidden"
          style={{ width: '100%', height: 80 }}
        >
          {/* Gold body background */}
          <div className="absolute inset-0"
            style={{ background: 'linear-gradient(180deg, #e8b020 0%, #c8960e 30%, #a07810 100%)' }} />

          {/* Fin slot gaps — thin dark vertical lines (edge of fins seen from side) */}
          <div className="absolute inset-0 flex flex-row items-stretch px-2">
            {[...Array(28)].map((_, i) => (
              <React.Fragment key={i}>
                {/* Gold fin (solid, bright) */}
                <div
                  style={{
                    flex: 1,
                    background: `linear-gradient(180deg,
                      #f0c030 0%,
                      #d4a017 20%,
                      #b8860b 60%,
                      #8a6008 100%)`,
                  }}
                />
                {/* Slot between fins (dark gap = fin edge shadow) */}
                <div
                  style={{
                    width: 2,
                    flexShrink: 0,
                    background: 'linear-gradient(180deg, #3a2800 0%, #1a1200 50%, #3a2800 100%)',
                  }}
                />
              </React.Fragment>
            ))}
          </div>

          {/* Top highlight (fin tips catch light) */}
          <div className="absolute inset-x-0 top-0 h-2 z-10"
            style={{ background: 'linear-gradient(180deg, #f5d060 0%, transparent 100%)' }} />

          {/* Bottom shadow (base shadow) */}
          <div className="absolute inset-x-0 bottom-0 h-6 z-10"
            style={{ background: 'linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.3) 100%)' }} />

          {/* Left/right depth shadows */}
          <div className="absolute left-0 inset-y-0 w-5 z-10"
            style={{ background: 'linear-gradient(90deg, rgba(0,0,0,0.35) 0%, transparent 100%)' }} />
          <div className="absolute right-0 inset-y-0 w-5 z-10"
            style={{ background: 'linear-gradient(270deg, rgba(0,0,0,0.35) 0%, transparent 100%)' }} />

          {/* PaperLayer shadow for depth */}
          <PaperLayer color="#b8860b" offset={8} className="opacity-0" />
        </div>

        {/* Heatsink base plate — solid gold, no slots */}
        <div
          className="relative"
          style={{
            width: '100%',
            height: 14,
            background: 'linear-gradient(180deg, #c8960e 0%, #7a5200 100%)',
            borderTop: '2px solid #f0c030',
          }}
        >
          <PaperLayer color="#7a5200" offset={5} />
        </div>
      </div>

      {/* ══ 3. CPU Die (i486 DX) ══ */}
      <div className="relative z-10" style={{ width: 160, height: 12 }}>
        <PaperLayer color="#2c3e50" offset={4} className="rounded-b-sm" />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-[5px] font-mono text-white/30 tracking-[0.25em] uppercase">Intel i486 DX</span>
        </div>
        <div className="absolute -bottom-2 inset-x-3 flex justify-around">
          {[...Array(20)].map((_, i) => (
            <div key={i} className="w-px h-2 bg-flat-asbestos/50" />
          ))}
        </div>
      </div>

      {/* ══ 4. PCB ══ */}
      <div className="relative z-0 mt-2" style={{ width: 240, height: 6 }}>
        <PaperLayer color="#27ae60" offset={2} className="opacity-50 rounded-sm" />
      </div>

      {/* ══ Heat shimmer from fins ══ */}
      <div
        className="absolute pointer-events-none z-0"
        style={{ top: 28, left: '50%', transform: 'translateX(-50%)', width: 220, height: 72, overflow: 'hidden' }}
      >
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ y: [72, 0], opacity: [0, 0.28, 0], scaleX: [0.8, 1.8, 0.8] }}
            transition={{ repeat: Infinity, duration: 1.8, delay: i * 0.18, ease: 'easeOut' }}
            className="absolute bottom-0 h-px rounded-full"
            style={{
              width: 12,
              left: `${3 + i * 9.5}%`,
              background: 'rgba(231,76,60,0.5)',
            }}
          />
        ))}
      </div>

      {/* ══ Label ══ */}
      <div className="mt-4 text-[7px] font-mono text-flat-asbestos uppercase tracking-[0.4em] opacity-40 whitespace-nowrap text-center">
        Archive_05 // Intel_486_DX // First_Boxed_Active_Cooler
      </div>
    </div>
  );
}
