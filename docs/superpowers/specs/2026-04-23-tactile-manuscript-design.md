# Design Spec: Tactile Manuscript Redesign (The Photonic Pivot)

**Date:** 2026-04-23
**Status:** Draft
**Topic:** Redesigning the visual and technical architecture to a "Papercut" aesthetic using Flat UI Palette v2 and Eye Protect color schemes.

## 1. Vision & Goals
Transform the current "Digital/Neon" aesthetic into a tactile, physical manuscript experience that feels like an interactive archive.

- **Primary Aesthetic:** "Papercut" (layered cardstock, hard shadows, zero blur).
- **Background:** "Eye Protect Paper" (Solarized Light / Cream).
- **Color Palette:** Flat UI Palette v2 (Peter River, Emerald, Sunflower, Alizarin, etc.).
- **Typography:** High-contrast Serif headers (Book style) and clean Sans-serif body text.

## 2. Visual Architecture

### 2.1 The "Greenpaper" Canvas
- **Base Color:** `#fdf6e3` (Eye Protect / Solarized Light).
- **Texture:** A subtle noise/grain overlay (`opacity: 0.1`) to simulate physical paper stock.
- **Scroll Behavior:** Smooth vertical snapping, but with 2D transitions rather than parallax depth.

### 2.2 Papercut Modules (The "Eras")
- **Component:** `PaperCard.astro` (replacing `GlassModule.astro`).
- **Styling:**
    - `background: white` or solid Flat UI v2 colors.
    - `border: 1px solid rgba(0,0,0,0.05)`.
    - `box-shadow: 4px 4px 0px rgba(0,0,0,0.1)` (Hard, offset shadow to simulate cardstock height).
    - `clip-path`: Keep the geometric shapes from the original design, but render them as sharp paper edges.

### 2.3 Papercut Artifacts
- **Component:** `PapercutArtifact.jsx`.
- **Logic:** SVG-based shapes layered with slight offsets.
    - *Layer 1 (Base):* Darker shade of the Flat UI color.
    - *Layer 2 (Middle):* Primary Flat UI color.
    - *Layer 3 (Top):* Lighter tint of the color.
- **Interaction:** Maintain the "drag to inspect" logic, but use "cardboard" physics (snappier, less momentum).

### 2.4 Marginalia HUD
- **Component:** `MarginaliaHud.jsx` (replacing `WaveguideHud.jsx`).
- **Visuals:** Look like "Technical Inserts" or slips of paper stapled to the margins.
- **Content:** The "System Logs" will look like typewriter-style annotations or handwritten notes in the margins.

## 3. Technical Changes

### 3.1 Styling System
- **Tailwind Config:** Add custom colors for **Flat UI Palette v2** and the **Eye Protect** background.
- **Shadows:** Define a "papercut" utility class for the 4px hard shadow.
- **Utilities:** Remove all `backdrop-blur`, `glow`, and `glassmorphism` classes.

### 3.2 Component Migration
- **src/components/PaperCard.astro**: The new container for eras.
- **src/components/PapercutArtifact.jsx**: Framer Motion based layered SVG component.
- **src/layouts/Layout.astro**: Update global styles for the grain texture and font-family imports (Newsreader/Playfair).

## 4. Success Criteria
1. The site background is `#fdf6e3` with a visible paper texture.
2. All modules have sharp 4px shadows and no blurs.
3. Typography feels like a high-quality physical book.
4. The HUD feels like marginal notes rather than a digital overlay.
