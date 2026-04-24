# Design Spec: Industrial Symmetry Redesign (LiquidCooler)

**Date:** 2026-04-24
**Topic:** Redesigning the `LiquidCooler` component for better industrial aesthetics and student-friendly visual flow.

## 1. Goal
To transform the existing incremental layout into a "Professional Enthusiast Build" that features perfect symmetry, clean hardline tubing, and intuitive color-coded thermal flow.

## 2. Architecture & Layout
The system is organized into a **Tri-Pillar Grid** within a 576x384 coordinate space.

| Pillar | Position (X) | Components |
| :--- | :--- | :--- |
| **Left (Source)** | 96px | Main Reservoir (Top) & Industrial Pump (Bottom) |
| **Center (Work)** | 288px | CPU Water Block |
| **Right (Return)** | 480px | Recycling Manifold (Balances visual weight) |
| **Header (Cooling)** | N/A | Full-width Dissipator Radiator at the top (y=40) |

## 3. The Hardline Loop (90° Orthogonal Routing)
The flow logic follows a clockwise industrial cycle with zero diagonal lines:
1.  **Supply:** `Reservoir` (Left Top) &rarr; `Pump` (Left Bottom) [Vertical Drop]
2.  **Pressure:** `Pump` (Left Bottom) &rarr; `CPU Block` (Center) [Horizontal Intake]
3.  **Transfer:** `CPU Block` (Center) &rarr; `Radiator` (Top Center) [Vertical Rise]
4.  **Cooling:** `Radiator` (Top Right) &rarr; `Recycling Manifold` (Right) [Vertical Drop]
5.  **Return:** `Recycling Manifold` (Right) &rarr; `Reservoir` (Left) [Top Bridge]

## 4. Visual Elements & Feedback
*   **Color-Coded Flow:**
    *   **Blue (#38bdf8):** Cold coolant from Tank to CPU.
    *   **Red (#f43f5e):** Hot thermal waste from CPU to Radiator.
    *   **Orange (#fbbf24):** Cooled return from Radiator to Manifold.
*   **Materials:** Components use the `PaperLayer` system for depth and shadow.
*   **Animations:**
    *   **Flow Particles:** `framer-motion` droplets following the exact 90° pipe paths.
    *   **System Pulse:** Subtle glow on the CPU block and "breathing" liquid in the reservoir.

## 5. Success Criteria
*   The layout is perfectly symmetrical around the central CPU block.
*   All tubing uses only horizontal and vertical paths (Hardline style).
*   The system is easily explained to students using the "Heat Taxi" analogy.
