import { motion, useScroll, useTransform } from "framer-motion";

const ERA_ASSETS = [
  { id: 'analog', color: '#fdf6e3', label: 'Vacuum Tube' },
  { id: 'scaling', color: '#003366', label: 'Prescott Die' },
  // ... rest of 6 eras
];

export default function ParallaxCanvas() {
  const { scrollYProgress } = useScroll();
  
  // Example: Map scroll to background color shift
  const bgColor = useTransform(scrollYProgress, [0, 1], ["#fdf6e3", "#050510"]);
  const tubeRotate = useTransform(scrollYProgress, [0, 0.2], [0, 45]);

  return (
    <motion.div 
      style={{ backgroundColor: bgColor }} 
      className="fixed inset-0 -z-10 overflow-hidden"
      data-testid="parallax-background"
    >
      {/* Schematic Layer */}
      <div className="absolute inset-0 opacity-5 pointer-events-none bg-[url('/grid.svg')] animate-pulse" />
      
      {/* Ghost Artifact Layer */}
      <motion.div style={{ rotate: tubeRotate }} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-10">
         {/* Artifact SVG Placeholder */}
         <div className="w-[80vw] h-[80vw] border-2 border-dashed border-current rounded-full" />
      </motion.div>
    </motion.div>
  );
}
