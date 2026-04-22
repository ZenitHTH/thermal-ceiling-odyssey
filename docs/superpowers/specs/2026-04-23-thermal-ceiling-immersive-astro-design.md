# 📑 Spec: The Photonic Pivot (Immersive Astro + Framer Motion)

**Date:** 2026-04-23  
**Status:** Draft  
**Topic:** Interactive Educational Media (Astro + Framer Motion)  
**Goal:** Build a cinematic, 6-era scrollytelling experience with "Hardware Ghost" parallax backgrounds and relative-path portability.

---

## 🎨 1. Visual & Artistic Design (The Immersive Layers)
The UI uses a **3-Layer Depth System** to visualize the history of heat.

### 1.1 Layer Depth (Z-Axis)
*   **Layer 1 (The Schematic Grid):** Deep background with moving technical blueprints (SVG) that move at `0.2x` scroll speed.
*   **Layer 2 (The Hardware Ghost):** Semi-transparent, fixed hardware artifacts (Vacuum Tubes, Die Maps) that rotate or glow based on scroll position (`useScroll`).
*   **Layer 3 (The Narrative Glass):** Non-square content modules (Torn Paper, PCB, Shards, Prisms) floating with `backdrop-filter: blur(20px)`.

### 1.2 Era-Specific "Ghosts" & Themes
| Era | Narrative Theme | Background Artifact (Ghost) |
| :--- | :--- | :--- |
| **1. Analog** | Macroscopic Heat | Rotating 3D-styled **Vacuum Tube**. |
| **2. Scaling** | The 90nm Leakage Wall | **Pentium 4 Prescott Die** (Glows red on scroll). |
| **3. Parallel** | Dark Silicon | **Multi-Core Grid** (Segments pulse/dim). |
| **4. Brute Force** | Liquid Cooling Crisis | **NVIDIA H100** with "Water Flow" particles. |
| **5. Atomic** | Quantum Tunneling | **GAAFET Atom Map** (Animated "electron leaks"). |
| **6. Photonic** | Light Circuits | **Optical CPO Prism** (Splitting light rays). |

---

## 🛠️ 2. Technical Architecture (The Stack)
*   **Framework:** Astro 4.x (Static Site Generator).
*   **Animation Engine:** Framer Motion (for `useScroll` and `useTransform` logic).
*   **Styling:** TailwindCSS + Custom CSS `clip-path` for non-standard geometry.
*   **Portability Fix:** 
    *   Set `build.format: 'file'` in `astro.config.mjs`.
    *   Set `base: './'` to force relative asset resolution.
    *   Include a post-build `sed` script to ensure `index.html` uses `./_astro/` paths.

---

## ⚡ 3. Key Interactive Components
1.  **ParallaxCanvas.jsx:** A React component that manages the fixed "Hardware Ghost" background and its scroll-linked animations.
2.  **GlassModule.astro:** A component for the floating content containers with era-specific shapes and high blur.
3.  **WaveguideHud.jsx:** A fixed sidebar that prints "Hardware Logs" and tracks chapter progress.

---

## 🧪 4. Verification Plan
*   **Path Integrity:** Verify that opening `dist/index.html` directly from a folder loads all CSS and images.
*   **Parallax Test:** Ensure background artifacts move at distinct speeds from the foreground.
*   **6-Era Continuity:** Check that the background color gradient shifts smoothly across all chapters.
*   **Geometry Review:** Confirm modules maintain non-standard "Artifact" shapes (no squares/circles).
