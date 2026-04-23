import { motion } from "framer-motion";

/**
 * A wrapper component that provides a layered, cardstock-like inspection area for artifacts.
 * Features drag interactivity and a subtle hover scale effect.
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children - The artifact or content to be layered.
 */
export default function PapercutArtifact({ children }) {
  return (
    <motion.div 
      drag 
      dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
      dragTransition={{ power: 0.1, timeConstant: 200 }}
      whileHover={{ scale: 1.02 }}
      className="cursor-grab active:cursor-grabbing w-full h-full flex items-center justify-center relative group"
    >
      {/* Background shadow layer simulating a physical ghost layer */}
      <div className="absolute inset-0 bg-black/5 rounded-lg scale-95 group-active:scale-90 transition-transform" />
      
      {/* The actual layered content area */}
      <div className="relative z-10 w-full h-full flex items-center justify-center">
        {children}
      </div>
    </motion.div>
  );
}

/**
 * A utility component that renders a solid colored layer with a fixed offset and rotation.
 * 
 * @param {Object} props
 * @param {string} props.color - A Flat UI color for the layer background.
 * @param {number} props.offset - The pixel offset for translation and z-index calculation.
 * @param {number} props.rotate - The rotation in degrees for the layer.
 * @param {string} props.className - Additional tailwind classes.
 * @param {React.ReactNode} props.children - Optional content within the layer.
 */
export function PaperLayer({ color, offset = 4, rotate = 0, className = "", children }) {
  return (
    <div 
      className={`absolute inset-0 shadow-papercut transition-transform ${className}`}
      style={{ 
        backgroundColor: color,
        transform: `translate(${offset}px, ${offset}px) rotate(${rotate}deg)`,
        zIndex: -offset
      }}
    >
      {children}
    </div>
  );
}
