import { motion } from "framer-motion";

export default function ArtifactStage({ children }) {
  return (
    <motion.div 
      drag 
      dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
      whileHover={{ scale: 1.1 }}
      className="cursor-grab active:cursor-grabbing w-full h-full flex items-center justify-center"
    >
      {children}
    </motion.div>
  );
}
