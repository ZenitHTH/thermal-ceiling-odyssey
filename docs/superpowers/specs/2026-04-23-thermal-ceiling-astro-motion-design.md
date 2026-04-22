# 📑 Spec: The Photonic Pivot (Astro + Framer Motion)

**Date:** 2026-04-23  
**Status:** Draft  
**Topic:** Interactive Educational Media (Astro + Framer Motion)  
**Goal:** Build a component-based, high-performance scrollytelling experience using Astro and Framer Motion.

---

## 🎨 1. Visual & Artistic Design (Islands)
The core UI concept is **"The Evolving Artifact."** The timeline is a single-scroll scrollytelling experience where the "modules" (content containers) are non-standard technical shapes that morph across four eras.

### 1.1 Era-Specific Module Art (Framer Motion Enhanced)
*   **Era 1 (The Analog Roots):** 
    *   **Shape:** Irregular, deckle-edge "Notebook Parchment."
    *   **Motion:** `initial={{ opacity: 0, y: 50 }}` while scrolling, with a subtle "paper-shake" effect using `animate={{ x: [0, 1, -1, 0] }}`.
*   **Era 2 (Moore's Law):** 
    *   **Shape:** "PCB Octagons" (45-degree chamfered corners).
    *   **Motion:** `layout` transitions for the PCB traces, making them "pulse" with cyan light when the user interacts with the slider.
*   **Era 3 (The Thermal Wall):** 
    *   **Shape:** "Shattered Silicon Shards."
    *   **Motion:** High-frequency jitter `animate={{ x: [-2, 2, -2] }}` as the "Leakage Slider" passes the 90nm wall, simulating thermal stress.
*   **Era 4 (The Photonic Future):** 
    *   **Shape:** "Optical Waveguide Prisms."
    *   **Motion:** `layoutId` to morph the shards into smooth prisms. Glassmorphism with `animate={{ backdropFilter: "blur(20px)" }}`.

### 1.2 Interactive Technical Artifacts (New)
Each section features a **Floating 3D-like Artifact** with drag and hover interactions:
*   **Era 1: The 6L6 Vacuum Tube.** A hand-drawn SVG that glows orange as you scroll.
*   **Era 2: The Transistor Scaling Map.** A schematic that "leaks" red electricity below 90nm.
*   **Era 3: The Thermal Stress Map.** A thermal-imaging style GPU die showing "Hot Spots."
*   **Era 4: The Photonic CPO (Co-Packaged Optic).** A crystalline prism that splits white light into a spectrum.

---

## 🛠️ 2. Technical Architecture (The Stack)
*   **Framework:** Astro (Static Site Generator).
*   **Interactive Layer:** React + Framer Motion (for "Islands" hydration).
*   **Islands Strategy:** 
    *   `client:visible` for the Era modules and Artifacts.
    *   `client:load` for the Navigation, HUD, and "Narrative OS" overlay.
*   **Styling:** Vanilla CSS + TailwindCSS (for utility layout and glassmorphism).
*   **High-Efficiency Bundle:** Configure Astro for a standalone folder build (`dist/`) that can be opened locally.

---

## 📝 3. Content Strategy (The Narrative)
The media will merge the original report with deep-dive research findings:
1.  **Section 1: The Cold Era (Vacuum Tubes):** The luxury of space vs. the mechanical heat of ENIAC.
2.  **Section 2: The Scaling Era (1970-2005):** The rise of Moore's Law and the "Goldilocks" period of Dennard Scaling.
3.  **Section 3: The 90nm Crash (2006):** The moment "Leakage Current" became the enemy. Visualization of the "Power Wall."
4.  **Section 4: The Brute Force Limit:** Water-cooling paradox and the "Thirsty AI."
5.  **Section 5: The Quantum Wall (1nm/2nm):** Explaining "Quantum Tunneling."
6.  **Section 6: The Photonic Pivot:** CPO (Co-Packaged Optics) and light-speed bandwidth.

---

## ⚡ 4. Interactive Components (React Islands)
*   **LeakageSlider.jsx:** A React component that manages the "Thermal Heat" state across the page.
*   **TechnicalHUD.jsx:** A floating glassmorphic "eye" icon. Clicking it toggles "X-Ray Mode."
*   **WaveguideNav.jsx:** A vertical navigation rail that pulses as you scroll.
*   **NarrativeOS.jsx:** A faint overlay that provides technical annotations in the margins.

---

## 🧪 5. Verification Plan
*   **Build Check:** Ensure `npm run build` succeeds and results in a functional `dist/` folder.
*   **Artifact Interaction:** Test drag and hover effects for the vacuum tube and prism.
*   **Animation Smoothness:** Verify 60fps scrolling on both mobile and desktop.
*   **Island Hydration:** Confirm that JavaScript only loads for the interactive components.
*   **Geometry Review:** Ensure all modules use complex `clip-path` as specified in the artistic design.
