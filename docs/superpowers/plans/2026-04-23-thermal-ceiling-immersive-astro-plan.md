# The Photonic Pivot: Immersive 6-Era Implementation Plan (Astro + Framer Motion)

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a cinematic 6-era scrollytelling experience with "Hardware Ghost" parallax backgrounds and relative-path portability.

**Architecture:** Astro for static delivery, with "Parallax Canvas" background layer and floating "Glass Modules" for content.

**Tech Stack:** Astro 4.x, React, Framer Motion, TailwindCSS.

---

### Task 1: Immersive Project Configuration (Portability Fix)

**Files:**
- Modify: `astro.config.mjs`
- Modify: `package.json`

- [ ] **Step 1: Update `astro.config.mjs` for relative paths and `file` format.**

```javascript
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  // ESSENTIAL: Set base to empty or ./ for relative paths
  base: './',
  build: {
    format: 'file' // Prevents folder/index.html nesting
  },
  integrations: [react(), tailwind()],
});
```

- [ ] **Step 2: Add post-build portability script to `package.json`.**

```json
{
  "scripts": {
    "build": "astro build && npm run postbuild",
    "postbuild": "sed -i 's|=\"/_astro/|=\"./_astro/|g' dist/*.html"
  }
}
```

- [ ] **Step 3: Commit.**

```bash
git commit -am "chore: configure Astro for immersive relative-path portability"
```

---

### Task 2: The Parallax Canvas (Background Layer)

**Files:**
- Create: `src/components/ParallaxCanvas.jsx`
- Modify: `src/layouts/Layout.astro`

- [ ] **Step 1: Implement the scroll-linked "Hardware Ghost" background.**

```jsx
import { motion, useScroll, useTransform } from "framer-motion";

const ERA_ASSETS = [
  { id: 'analog', color: '#fdf6e3', label: 'Vacuum Tube' },
  { id: 'scaling', color: '#003366', label: 'Prescott Die' },
  // ... rest of 6 eras
];

export default function ParallaxCanvas() {
  const { scrollYProgress } = useScroll();
  
  // Example: Map scroll to background color shift
  const bgColor = useTransform(scrollYProgress, [0, 1], ["#fdf6e3", "#050510"]);
  const tubeRotate = useTransform(scrollYProgress, [0, 0.2], [0, 45]);

  return (
    <motion.div style={{ backgroundColor: bgColor }} className="fixed inset-0 -z-10 overflow-hidden">
      {/* Schematic Layer */}
      <div className="absolute inset-0 opacity-5 pointer-events-none bg-[url('/grid.svg')] animate-pulse" />
      
      {/* Ghost Artifact Layer */}
      <motion.div style={{ rotate: tubeRotate }} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-10">
         {/* Artifact SVG Placeholder */}
         <div className="w-[80vw] h-[80vw] border-2 border-dashed border-current rounded-full" />
      </motion.div>
    </motion.div>
  );
}
```

- [ ] **Step 2: Commit.**

```bash
git commit -am "feat: implement ParallaxCanvas background layer"
```

---

### Task 3: GlassModule Architecture (Foreground Layer)

**Files:**
- Create: `src/components/GlassModule.astro`
- Modify: `src/pages/index.astro`

- [ ] **Step 1: Create the floating GlassModule with era-specific shapes.**

```astro
---
interface Props {
  shape: string;
}
const { shape } = Astro.props;
---
<div class="glass-module min-h-screen flex items-center justify-center snap-start">
  <div 
    class="bg-white/5 backdrop-blur-2xl border border-white/10 p-12 max-w-xl shadow-2xl"
    style={`clip-path: ${shape}`}
  >
    <slot />
  </div>
</div>
```

- [ ] **Step 2: Update `index.astro` with the 6-Era scrollytelling content.**

- [ ] **Step 3: Commit.**

```bash
git commit -am "feat: implement GlassModule architecture and content"
```

---

### Task 4: Waveguide HUD (Information Layer)

**Files:**
- Create: `src/components/WaveguideHud.jsx`

- [ ] **Step 1: Implement the "Hardware Scan" HUD overlay.**
- [ ] **Step 2: Add auto-scrolling log entries based on scroll depth.**
- [ ] **Step 3: Commit.**

---

### Task 5: Final Portability Verification

- [ ] **Step 1: Run `npm run build`.**
- [ ] **Step 2: Open `dist/index.html` via double-click.**
- [ ] **Step 3: Confirm all CSS/JS assets are relative and loading.**
- [ ] **Step 4: Commit.**
