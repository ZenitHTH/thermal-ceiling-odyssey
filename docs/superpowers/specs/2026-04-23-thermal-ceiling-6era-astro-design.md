# 📑 Spec: The Photonic Pivot (6-Era Astro + Framer Motion)

**Date:** 2026-04-23  
**Status:** Draft  
**Topic:** Interactive Educational Media (Astro + Framer Motion)  
**Goal:** Build a 6-chapter, high-performance scrollytelling experience visualizing the hardware "walls" and the photonic solution.

---

## 🎨 1. Visual & Artistic Design (The 6-Era Flow)
The UI evolves across 6 eras, using **Astro Islands** for interactive artifacts and **Framer Motion** for physics-based transitions.

### 1.1 Era-Specific Modules & Artifacts
| Era | Narrative | Module Shape | Interactive Artifact |
| :--- | :--- | :--- | :--- |
| **1. Macroscopic** | The Cold Era of Vacuum Tubes. | Torn Parchment | **6L6 Vacuum Tube** (Glows on scroll) |
| **2. Scaling** | Moore's Law & the 90nm Wall. | PCB Octagon | **Pentium 4 Die** (Heats up on slider) |
| **3. Parallel** | Multi-Core & Dark Silicon. | Split Rectangles | **Core 2 Duo** (Segments "Darken" to cool) |
| **4. Brute Force** | AI clusters & Liquid Cooling. | Liquid Shards | **H100 + Cold Plate** (Detachable cooling) |
| **5. Atomic** | 1nm Wall & Quantum Tunneling. | Fractured Silicon | **GAAFET Schematic** (Electrons "ghosting") |
| **6. Photonic** | Light Circuits & CPO. | Optical Prisms | **CPO Module** (Spectrum splitting) |

### 1.2 The Narrative OS Overlay
*   A translucent HUD stays fixed, printing "Hardware Diagnostic" logs as the user scrolls.
*   Example: `[2004] ALERT: Leakage current detected. Clock speed locked at 3.8GHz.`

---

## 🛠️ 2. Technical Architecture
*   **Framework:** Astro 4.x (Islands Architecture).
*   **Animations:** Framer Motion (React).
*   **Styling:** TailwindCSS + Custom CSS `clip-path` for non-standard geometry.
*   **Hydration:** `client:visible` for all artifacts and era-specific modules.
*   **Build:** Optimized for a standalone folder (`dist/`) that can be opened locally.

---

## ⚡ 3. Key Interactive Components
1.  **WaveguideNav.astro:** A neon-lit vertical progress bar that tracks the 6 chapters.
2.  **ArtifactStage.jsx:** A React component that renders the 3D-like, draggable hardware artifacts.
3.  **LeakageConsole.jsx:** An interactive slider that triggers the "Thermal Stress" state across the page.
4.  **XRayHUD.jsx:** A toggleable glassmorphic overlay for raw technical math ($P = I^2 R$, PUE, etc.).

---

## 🧪 4. Verification Plan
*   **6-Era Check:** Ensure each section has its unique artifact and shape.
*   **Transition Smoothness:** Verify `framer-motion` layout animations between eras.
*   **Build Integrity:** Confirm `npm run build` produces a portable `dist/` folder.
*   **Geometry Review:** Confirm no "Stupid Shapes" (standard squares/circles) are used for modules.
