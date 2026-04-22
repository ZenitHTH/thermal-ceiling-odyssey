# 📑 Spec: The Photonic Pivot (A Timeline Odyssey)

**Date:** 2026-04-23  
**Status:** Draft  
**Topic:** Educational Interactive Media (Single HTML)  
**Goal:** Visualize the "Thermal Ceiling" of electronics and the pivot to Silicon Photonics.

---

## 🎨 1. Visual & Artistic Design
The core UI concept is **"The Evolving Artifact."** The page is a single-scroll scrollytelling experience where the "modules" (content containers) are non-standard technical shapes that morph across four eras.

### 1.1 Era-Specific Module Art (CSS Custom Shapes)
*   **Era 1 (The Analog Roots):** 
    *   **Shape:** Irregular, deckle-edge "Notebook Parchment" (using `clip-path: polygon()` with 10+ points for a "torn" look).
    *   **Style:** Sepia tones, hand-sketched drafting lines, Serif typography.
*   **Era 2 (Moore's Law):** 
    *   **Shape:** "PCB Octagons" (45-degree chamfered corners).
    *   **Style:** Blueprint blue background with a subtle "Trace Line" grid. Monospaced technical fonts.
*   **Era 3 (The Thermal Wall):** 
    *   **Shape:** "Shattered Silicon Shards" (Jagged, irregular polygons with "fracture" lines).
    *   **Style:** Dark charcoal background with a red "Heat-Haze" (CSS blur) glow. Aggressive Sans-Serif.
*   **Era 4 (The Photonic Future):** 
    *   **Shape:** "Optical Waveguide Prisms" (Elongated trapezoids and paraxial polygons).
    *   **Style:** Glassmorphism (translucent, high backdrop-blur), neon "light-pipe" gradients (cyan/magenta), sleek modern Sans-Serif.

### 1.2 The Photonic Navigation
*   A **vertical waveguide** (thin neon gradient line) travels down the right edge of the screen.
*   As the user scrolls, "Light Pulses" (moving CSS gradients) travel along the waveguide, triggering "Logic Gate" markers for each era.

---

## 🛠️ 2. Technical Architecture
*   **Format:** Single-click HTML file (HTML5/CSS3/Vanilla JS).
*   **No Libraries:** Zero external dependencies (Tailwind, React, etc.) to ensure "single-click" portability.
*   **Scroll-Triggered Logic:** `IntersectionObserver` will be used to swap CSS classes on the `<body>` and trigger module animations as they enter the viewport.
*   **Performance:** CSS hardware acceleration (`transform: translateZ(0)`) for smooth background transitions between Era 1 (paper) and Era 4 (glass).

---

## 📝 3. Content Strategy
The media will merge the original report with deep-dive research findings:

1.  **Section 1: The Cold Era (Vacuum Tubes):** The luxury of space vs. the mechanical heat of ENIAC.
2.  **Section 2: The Scaling Era (1970-2005):** The rise of Moore's Law and the "Goldilocks" period of Dennard Scaling.
3.  **Section 3: The 90nm Crash (2006):** The moment "Leakage Current" became the enemy. Visualization of the "Power Wall."
4.  **Section 4: The Brute Force Limit:** 
    *   **Liquid Cooling:** The "Spatial Ceiling" of 1000W radiators.
    *   **The Thirsty AI:** Data center water consumption stats (Millions of gallons/day).
5.  **Section 5: The Quantum Wall (1nm/2nm):** Explaining "Quantum Tunneling" (electrons phasing through walls).
6.  **Section 6: The Photonic Pivot:** 
    *   **CPO (Co-Packaged Optics):** Moving light engines onto the GPU.
    *   **Waveguide Bandwidth:** 1000x bandwidth via color multiplexing.

---

## ⚡ 4. Interactive Components
*   **Technical HUD:** A floating glassmorphic "eye" icon. Clicking it toggles "X-Ray Mode," showing the underlying math ($P = I^2 R$) and raw data benchmarks for each section.
*   **The Leakage Interactive:** A slider in Era 2 that "shrinks" a transistor graphic; as it passes 90nm, the graphic begins to "glow" red and shake, simulating thermal instability.

---

## 🧪 5. Verification Plan
*   **Single-File Check:** Ensure all CSS and JS are inline or embedded.
*   **Browser Compatibility:** Test in Chrome/Safari/Firefox (ensuring `backdrop-filter` and `clip-path` are properly prefixed).
*   **Art Review:** Confirm that modules are non-square/non-circle as per user instruction.
*   **No-CLI Run:** Verify file opens directly from a folder without a local server.
