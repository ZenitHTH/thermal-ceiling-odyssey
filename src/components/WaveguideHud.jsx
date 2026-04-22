import { motion, useScroll, useMotionValueEvent, useTransform } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import { Activity, ShieldAlert, Cpu } from "lucide-react";

const LOGS = [
  { threshold: 0.13, message: "ANALOG CIRCUITRY DETECTED // VACUUM TUBE OPERATIONAL // HEAT OUTPUT: NOMINAL" },
  { threshold: 0.26, message: "SCALING WALL REACHED // DENNARD SCALING HALTED // LEAKAGE DETECTED AT 90nm" },
  { threshold: 0.39, message: "DARK SILICON PROTOCOL // CORE CLOCK STALL // POWER BUDGET EXCEEDED" },
  { threshold: 0.52, message: "LIQUID COOLING ENGAGED // TDP: 1000W+ // CLUSTER STABILITY: CRITICAL" },
  { threshold: 0.65, message: "QUANTUM TUNNELING EVENT // ATOMIC GATE BREACH // LOGIC DEGRADATION DETECTED" },
  { threshold: 0.78, message: "PHOTONIC TRANSITION COMPLETE // LIGHT CIRCUIT STABLE // ZERO HEAT DETECTED" },
];

export default function WaveguideHud() {
  const { scrollYProgress } = useScroll();
  const [activeLogs, setActiveLogs] = useState(["SYSTEM_INITIALIZE: COMPLETED", "SCANNING_RELIANCE_LAYER..."]);
  const scrollRef = useRef(null);
  
  // Progress indicators
  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const [displayScanPercent, setDisplayScanPercent] = useState(0);

  // Sync scroll depth with scan logs
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setDisplayScanPercent(Math.floor(latest * 100));
    
    const newLogs = LOGS
      .filter(log => latest > log.threshold)
      .map(log => log.message);
    
    const allLogs = ["SYSTEM_INITIALIZE: COMPLETED", "SCANNING_RELIANCE_LAYER...", ...newLogs];
    
    if (allLogs.length !== activeLogs.length) {
      setActiveLogs(allLogs);
    }
  });

  // Keep log container scrolled to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [activeLogs]);

  return (
    <div className="fixed bottom-8 left-8 z-50 w-80 pointer-events-none select-none">
      <motion.div 
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="bg-black/60 backdrop-blur-xl border border-white/20 p-5 rounded-sm shadow-[0_0_40px_rgba(0,0,0,0.6)]"
      >
        
        {/* Hardware Scan Header */}
        <div className="flex items-center justify-between mb-4 border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <div className="relative">
              <Activity className="w-4 h-4 text-cyan-400 animate-pulse" />
              <div className="absolute inset-0 w-4 h-4 bg-cyan-400/20 blur-sm rounded-full animate-ping" />
            </div>
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-cyan-50/90 font-bold">Hardware_Scan_V4.2.1</span>
          </div>
          <div className="flex items-center gap-1.5 font-mono text-[10px] text-cyan-400/80">
             <span className="opacity-50">L#</span>
             <span>01-ER6</span>
          </div>
        </div>

        {/* Scrolling Log Output Area */}
        <div 
          ref={scrollRef}
          className="h-32 overflow-y-auto space-y-3.5 pr-2 scroll-smooth"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {activeLogs.map((log, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: -8, filter: "blur(6px)" }}
              animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="text-[9px] font-mono leading-tight flex items-start group"
            >
              <span className="text-cyan-500/60 mr-2 opacity-50 font-bold shrink-0">{'>'}</span>
              <span className="text-white/70 uppercase font-medium tracking-tight group-last:text-cyan-200 group-last:font-bold">{log}</span>
            </motion.div>
          ))}
        </div>

        {/* Status Indicators and Progress */}
        <div className="mt-5 pt-3 border-t border-white/10">
          <div className="flex justify-between items-end mb-2">
            <div className="flex flex-col gap-1.5">
               <div className="flex items-center gap-2 text-[8px] font-mono text-white/40 uppercase tracking-widest">
                  <Cpu className="w-3 h-3 text-cyan-500/40" />
                  <span>CPU_LOAD: 42%</span>
               </div>
               <div className="flex items-center gap-2 text-[8px] font-mono text-white/40 uppercase tracking-widest">
                  <ShieldAlert className="w-3 h-3 text-red-500/40 animate-pulse" />
                  <span>HEAT_DANGER: YES</span>
               </div>
            </div>
            
            <div className="text-right">
               <div className="text-[14px] font-mono font-bold text-cyan-400 leading-none mb-0.5">
                 {displayScanPercent.toString().padStart(3, '0')}%
               </div>
               <div className="text-[7px] font-mono text-white/30 uppercase tracking-widest">SCAN_DEPTH</div>
            </div>
          </div>
          
          {/* Main Visual Progress Bar */}
          <div className="h-[2px] w-full bg-white/5 relative overflow-hidden mt-1">
            <motion.div 
              style={{ width: progressWidth }}
              className="h-full bg-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.8)]"
            />
          </div>
          
          <div className="mt-1 flex justify-between items-center text-[6px] font-mono text-white/20 uppercase">
             <span>P_PIVOT_INIT</span>
             <span>WAVEGUIDE_STABLE</span>
          </div>
        </div>
      </motion.div>
      
      {/* Corner Accents */}
      <div className="absolute -top-1 -right-1 w-3 h-3 border-t-2 border-r-2 border-cyan-500/40" />
      <div className="absolute -bottom-1 -left-1 w-3 h-3 border-b-2 border-l-2 border-cyan-500/40" />
      
      {/* Floating Artifact Decor */}
      <div className="absolute -right-6 top-1/2 -translate-y-1/2 w-4 h-16 bg-white/5 border-l border-white/10 backdrop-blur-sm flex flex-col items-center justify-around py-2">
         {[1,2,3].map(i => <div key={i} className="w-1 h-1 bg-cyan-400/30 rounded-full" />)}
      </div>
    </div>
  );
}
