import { motion, useScroll, useTransform } from "framer-motion";

export default function WaveguideNav({ containerRef }) {
  const { scrollYProgress } = useScroll({ container: containerRef });
  const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div className="fixed right-8 top-[10vh] h-[80vh] w-[2px] bg-black/10 z-50">
      <motion.div style={{ height }} className="w-full bg-cyan-500 shadow-[0_0_10px_#00ffff]" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <div key={i} className="absolute left-[-4px]" style={{ top: `${i * 20}%` }}>
          <div className="w-2 h-2 rounded-full bg-black/20" />
        </div>
      ))}
    </div>
  );
}
