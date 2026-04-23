import { useRef } from "react";
import MarginaliaHud from "./MarginaliaHud.jsx";

export default function MainScrollContainer({ children }) {
  const containerRef = useRef(null);

  return (
    <>
      <MarginaliaHud containerRef={containerRef} />
      <main 
        ref={containerRef} 
        className="relative h-screen overflow-y-auto snap-y snap-mandatory scroll-smooth"
      >
        {children}
      </main>
    </>
  );
}
