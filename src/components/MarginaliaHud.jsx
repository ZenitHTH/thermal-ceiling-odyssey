import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState, useRef } from "react";

const LOGS = [
  { threshold: 0.13, message: "ANALOG_FOUNDATIONS: PHYSICAL_LOGIC_OBSERVED" },
  { threshold: 0.26, message: "SCALING_LIMIT: DENNARD_SCALING_BREAKDOWN" },
  { threshold: 0.39, message: "DARK_SILICON: POWER_DENSITY_STALL" },
  { threshold: 0.52, message: "LIQUID_ERA: TDP_EXCEEDS_AIR_CAPACITY" },
  { threshold: 0.65, message: "ATOMIC_LIMIT: QUANTUM_TUNNELING_DETECTED" },
  { threshold: 0.78, message: "PHOTONIC_PIVOT: ZERO_THERMAL_TRANSPORT" },
];

export default function MarginaliaHud() {
  const { scrollYProgress } = useScroll();
  const [activeLogs, setActiveLogs] = useState(["[INITIALIZE_ARCHIVE_AUDIT]"]);
  const scrollRef = useRef(null);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const newLogs = LOGS.filter(log => latest > log.threshold).map(log => log.message);
    const allLogs = ["[INITIALIZE_ARCHIVE_AUDIT]", ...newLogs];
    // Check if lengths are different to avoid unnecessary state updates
    if (allLogs.length !== activeLogs.length) {
      setActiveLogs(allLogs);
    }
  });

  return (
    <div className="fixed top-8 left-8 z-50 w-64 pointer-events-none select-none font-mono">
      <div className="bg-white border border-black/10 p-4 shadow-papercut rotate-[-1deg] relative">
        <div className="text-[10px] text-flat-asbestos mb-3 border-b border-black/5 pb-1 flex justify-between">
          <span>FIELD_NOTES_V2.0</span>
          <span>●</span>
        </div>
        <div className="space-y-2 max-h-48 overflow-hidden">
          {activeLogs.map((log, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: -5 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-[9px] text-flat-midnight leading-tight"
            >
              {`> ${log}`}
            </motion.div>
          ))}
        </div>
        {/* Progress Tape */}
        <div className="mt-4 h-1 bg-black/5 relative">
          <motion.div 
            style={{ scaleX: scrollYProgress }} 
            className="absolute inset-0 bg-flat-peter-river origin-left"
          />
        </div>
      </div>
    </div>
  );
}
