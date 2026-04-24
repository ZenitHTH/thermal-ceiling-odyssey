import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState, useRef } from "react";

const LOGS = [
  { threshold: 0.13, message: "ANALOG_DISSIPATION: MACRO_THERMAL_TRANSPORT_NOMINAL" },
  { threshold: 0.26, message: "SCALING_LIMIT: DENNARD_BREAKDOWN // HEAT_FLUX_DENSITY_CRITICAL" },
  { threshold: 0.39, message: "DARK_SILICON: THERMAL_CAPACITANCE_STALL // CORE_SHUTDOWN" },
  { threshold: 0.52, message: "LIQUID_ERA: NEWTON_COOLING_VIOLATION // TDP_1000W_DETECTION" },
  { threshold: 0.65, message: "ATOMIC_LIMIT: QUANTUM_TUNNELING_EVENT // JUNCTION_TEMP_STALL" },
  { threshold: 0.78, message: "PHOTONIC_PIVOT: ZERO_THERMAL_CARRIERS // LIGHT_CIRCUIT_STABLE" },
];

export default function MarginaliaHud({ containerRef }) {
  const { scrollYProgress } = useScroll({ container: containerRef });
  const [activeLogs, setActiveLogs] = useState(["[INITIALIZE_ARCHIVE_AUDIT]"]);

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
              className="text-[9px] text-flat-midnight leading-tight"
            >
              <span className="opacity-50 mr-1">{">"}</span>
              {log.split("").map((char, charIdx) => (
                <motion.span
                  key={charIdx}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ 
                    delay: charIdx * 0.02,
                    duration: 0.1
                  }}
                >
                  {char}
                </motion.span>
              ))}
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
