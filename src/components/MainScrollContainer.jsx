import { useRef } from "react";
import MarginaliaHud from "./MarginaliaHud.jsx";
import WaveguideNav from "./WaveguideNav.jsx";

export default function MainScrollContainer({ children }) {
  const containerRef = useRef(null);

  return (
    <>
      <WaveguideNav containerRef={containerRef} />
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
