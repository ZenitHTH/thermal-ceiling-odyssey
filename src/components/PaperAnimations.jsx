import { motion } from "framer-motion";

export function TunnelingElectrons() {
  return (
    <>
      {[...Array(12)].map((_, i) => (
        <motion.div 
          key={i}
          initial={{ x: 0, y: 0, opacity: 0, scale: 0 }}
          animate={{ 
            x: [0, Math.cos(i * 30 * (Math.PI / 180)) * 160], 
            y: [0, Math.sin(i * 30 * (Math.PI / 180)) * 160],
            opacity: [0, 1, 0],
            scale: [0, 1.5, 0]
          }}
          transition={{ 
            repeat: Infinity, 
            duration: 3, 
            delay: i * 0.25,
            ease: "easeOut"
          }}
          className="absolute w-3 h-3 bg-white rounded-full shadow-[0_0_10px_white]"
        />
      ))}
    </>
  );
}

export function PhotonicFlow() {
  return (
    <motion.div 
      animate={{ x: [0, 260], opacity: [0, 1, 0] }}
      transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
      className="absolute top-1/2 left-0 w-4 h-4 bg-white blur-sm rounded-full"
    />
  );
}

export function HeatWaves() {
  return (
    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-64 h-64 pointer-events-none overflow-hidden">
      {[...Array(10)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ y: 40, opacity: 0, scaleX: 1.5 }}
          animate={{ 
            y: -250, 
            opacity: [0, 0.8, 0],
            scaleX: [1.5, 3, 1],
            x: [0, (i % 2 === 0 ? 40 : -40), 0]
          }}
          transition={{ 
            repeat: Infinity, 
            duration: 1.5, 
            delay: i * 0.15,
            ease: "circOut"
          }}
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-20 h-2 bg-flat-alizarin/60 rounded-full"
        />
      ))}
    </div>
  );
}

export function AirFlow() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ x: 200, opacity: 0 }}
          animate={{ 
            x: -450, 
            opacity: [0, 1, 0],
            scaleX: [1, 2, 1]
          }}
          transition={{ 
            repeat: Infinity, 
            duration: 0.6, 
            delay: i * 0.08,
            ease: "linear"
          }}
          className="absolute w-32 h-3 bg-flat-peter-river shadow-papercut rounded-full"
          style={{ top: `${10 + i * 8}%`, right: -150 }}
        />
      ))}
    </div>
  );
}

export function VacuumGlow() {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      {[1, 2, 3].map((i) => (
        <motion.div
          key={i}
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1.5, opacity: [0, 0.3, 0] }}
          transition={{ repeat: Infinity, duration: 3, delay: i * 1, ease: "easeOut" }}
          className="absolute w-32 h-32 border border-flat-sunflower/40 rounded-full"
        />
      ))}
    </div>
  );
}

export function ElectronLeak() {
  return (
    <div className="absolute inset-0 pointer-events-none">
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ x: 0, y: 0, opacity: 0 }}
          animate={{ 
            x: (Math.random() - 0.5) * 200, 
            y: (Math.random() - 0.5) * 200,
            opacity: [0, 0.8, 0],
            scale: [0, 1, 0]
          }}
          transition={{ 
            repeat: Infinity, 
            duration: 2, 
            delay: Math.random() * 5,
            ease: "circOut"
          }}
          className="absolute w-1.5 h-1.5 bg-flat-alizarin rounded-full"
          style={{ 
            left: `${Math.random() * 100}%`, 
            top: `${Math.random() * 100}%` 
          }}
        />
      ))}
    </div>
  );
}

export function LiquidFlow({ color = "#3498db", dir = 1 }) {
  return (
    <div className="absolute inset-0 flex flex-col justify-around py-4 pointer-events-none overflow-hidden">
      {[...Array(4)].map((_, i) => (
        <motion.div
          key={i}
          animate={{ y: dir > 0 ? [0, 24] : [0, -24] }}
          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
          className="w-full h-2 bg-white/20 rounded-full mb-4"
        />
      ))}
    </div>
  );
}

export function WireNest() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <svg className="w-full h-full" viewBox="0 0 400 400">
        {[...Array(40)].map((_, i) => {
          const x1 = 50 + Math.random() * 300;
          const y1 = 50 + Math.random() * 300;
          const x2 = 50 + Math.random() * 300;
          const y2 = 50 + Math.random() * 300;
          const cx = 50 + Math.random() * 300;
          const cy = 50 + Math.random() * 300;
          
          return (
            <motion.path
              key={i}
              d={`M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`}
              stroke={i % 2 === 0 ? "#f39c12" : "#e67e22"}
              strokeWidth="1.5"
              fill="none"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.6 }}
              transition={{ duration: 2, delay: i * 0.05, ease: "easeInOut" }}
            />
          );
        })}
      </svg>
    </div>
  );
}
