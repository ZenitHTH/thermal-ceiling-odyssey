# The Photonic Pivot: A 6-Era Timeline Implementation Plan (Astro + Framer Motion)

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a component-based 6-era interactive scrollytelling experience using Astro, React, and Framer Motion.

**Architecture:** Astro for high-performance static delivery, with "Islands" for interactive artifacts and scrollytelling logic. Framer Motion for physics-based animations.

**Tech Stack:** Astro 4.x, React, Framer Motion, TailwindCSS, Lucide React (for UI icons).

---

### Task 1: Astro Project Scaffolding

**Files:**
- Create: `package.json`
- Create: `astro.config.mjs`
- Create: `src/pages/index.astro`
- Create: `src/layouts/Layout.astro`

- [ ] **Step 1: Initialize the Astro project and install dependencies.**

```bash
# Since we are in a limited environment, we'll write the package.json directly
```

- [ ] **Step 2: Create `package.json`.**

```json
{
  "name": "thermal-ceiling-odyssey",
  "type": "module",
  "version": "1.0.0",
  "scripts": {
    "dev": "astro dev",
    "start": "astro dev",
    "build": "astro build",
    "preview": "astro preview"
  },
  "dependencies": {
    "astro": "^4.0.0",
    "@astrojs/react": "^3.0.0",
    "@astrojs/tailwind": "^5.0.0",
    "react": "^18.0.0",
    "react-dom": "^18.0.0",
    "framer-motion": "^11.0.0",
    "tailwindcss": "^3.0.0",
    "lucide-react": "^0.300.0",
    "clsx": "^2.0.0",
    "tailwind-merge": "^2.0.0"
  }
}
```

- [ ] **Step 3: Create `astro.config.mjs` with React and Tailwind integration.**

```javascript
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  integrations: [react(), tailwind()],
});
```

- [ ] **Step 4: Create a basic `src/layouts/Layout.astro`.**

```astro
---
interface Props {
	title: string;
}
const { title } = Astro.props;
---
<!doctype html>
<html lang="en">
	<head>
		<meta charset="UTF-8" />
		<meta name="description" content="A Timeline Odyssey of the Thermal Ceiling" />
		<meta name="viewport" content="width=device-width" />
		<title>{title}</title>
	</head>
	<body class="bg-[#fdf6e3] text-[#5c4b37] overflow-x-hidden selection:bg-accent/30">
		<slot />
	</body>
</html>
```

- [ ] **Step 5: Commit.**

```bash
git add package.json astro.config.mjs src/
git commit -m "chore: scaffold Astro project with React and Tailwind"
```

---

### Task 2: Core Components - Waveguide Navigation & Narrative HUD

**Files:**
- Create: `src/components/WaveguideNav.jsx`
- Create: `src/components/NarrativeOS.jsx`

- [ ] **Step 1: Implement the vertical Waveguide Navigation with Framer Motion.**

```jsx
import { motion, useScroll, useTransform } from "framer-motion";

export default function WaveguideNav() {
  const { scrollYProgress } = useScroll();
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
```

- [ ] **Step 2: Implement the Narrative OS HUD overlay.**

```jsx
import { useState, useEffect } from "react";

export default function NarrativeOS() {
  const [logs, setLogs] = useState(["[1945] INITIALIZING ANALOG AUDIT..."]);

  return (
    <div className="fixed bottom-4 left-4 font-mono text-xs opacity-50 z-50 pointer-events-none">
      {logs.map((log, i) => (
        <div key={i}>{log}</div>
      ))}
    </div>
  );
}
```

- [ ] **Step 3: Commit.**

```bash
git commit -am "feat: add Waveguide Navigation and Narrative OS components"
```

---

### Task 3: Era Architecture & Non-Square Modules

**Files:**
- Create: `src/components/EraSection.astro`
- Create: `src/components/ArtifactStage.jsx`

- [ ] **Step 1: Create the generic EraSection component.**

```astro
---
interface Props {
  id: string;
  era: string;
  title: string;
  clipPath: string;
  themeClass: string;
}
const { id, era, title, clipPath, themeClass } = Astro.props;
---
<section id={id} data-era={era} class={`era-section min-h-screen flex items-center justify-center p-12 relative ${themeClass}`}>
  <div class="module max-w-2xl p-12 bg-white/10 backdrop-blur-md relative z-10" style={`clip-path: ${clipPath}`}>
    <slot />
  </div>
  <div class="artifact-container absolute right-12 top-1/2 -translate-y-1/2 w-96 h-96">
    <slot name="artifact" />
  </div>
</section>
```

- [ ] **Step 2: Implement the ArtifactStage for draggable 3D artifacts.**

```jsx
import { motion } from "framer-motion";

export default function ArtifactStage({ children }) {
  return (
    <motion.div 
      drag 
      dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
      whileHover={{ scale: 1.1 }}
      className="cursor-grab active:cursor-grabbing w-full h-full flex items-center justify-center"
    >
      {children}
    </motion.div>
  );
}
```

- [ ] **Step 3: Commit.**

```bash
git commit -am "feat: implement EraSection and ArtifactStage architecture"
```

---

### Task 4: Era 1 & 2 - Analog & Scaling

**Files:**
- Modify: `src/pages/index.astro`

- [ ] **Step 1: Implement Era 1 (Analog) and Era 2 (Scaling) content.**

```astro
<!-- src/pages/index.astro -->
<Layout title="The Photonic Pivot">
  <EraSection 
    id="era-1" 
    era="analog" 
    title="The Analog Roots"
    clipPath="polygon(2% 0%, 98% 2%, 100% 95%, 95% 100%, 5% 98%, 0% 95%)"
    themeClass="bg-[#fdf6e3]"
  >
    <h1 class="text-4xl font-serif mb-6">1. The Analog Roots</h1>
    <p>Computing was macroscopic. Vacuum tubes generated heat, but were spaced for reliability.</p>
    <ArtifactStage client:visible slot="artifact">
      <div class="w-32 h-64 bg-orange-200/20 rounded-t-full border-4 border-orange-500/50 relative glow">
        <div class="absolute bottom-4 left-1/2 -translate-x-1/2 w-4 h-24 bg-orange-600 blur-sm animate-pulse" />
      </div>
    </ArtifactStage>
  </EraSection>

  <EraSection 
    id="era-2" 
    era="scaling" 
    title="Moore's Law"
    clipPath="polygon(10% 0, 90% 0, 100% 10%, 100% 90%, 90% 100%, 10% 100%, 0 90%, 0 10%)"
    themeClass="bg-[#003366] text-blue-100"
  >
    <h1 class="text-4xl font-mono mb-6">2. Scaling Goldilocks</h1>
    <p>Dennard Scaling broke at 90nm. Transistors began to leak electricity.</p>
  </EraSection>
</Layout>
```

- [ ] **Step 2: Commit.**

```bash
git commit -am "feat: implement Era 1 and Era 2 sections"
```

---

### Task 5: Era 3, 4 & 5 - Parallel, Brute Force & Atomic

- [ ] **Step 1: Implement Era 3 (Multi-Core), Era 4 (Liquid Cooling), and Era 5 (Atomic Limit).**
- [ ] **Step 2: Add specific artifacts (NVIDIA H100 with cold plate logic, GAAFET schematic).**
- [ ] **Step 3: Commit.**

---

### Task 6: Era 6 - The Photonic Future

- [ ] **Step 1: Implement Era 6 (Silicon Photonics) with high-end glassmorphism and prism artifacts.**
- [ ] **Step 2: Implement the conclusion from the original report.**
- [ ] **Step 3: Commit.**

---

### Task 7: Final Build & Verification

- [ ] **Step 1: Run the build command.**
Run: `npm run build`
- [ ] **Step 2: Verify the `dist/` folder.**
- [ ] **Step 3: Test all scrollytelling transitions.**
- [ ] **Step 4: Final Commit.**
```bash
git commit -am "chore: finalize 6-era odyssey build"
```
