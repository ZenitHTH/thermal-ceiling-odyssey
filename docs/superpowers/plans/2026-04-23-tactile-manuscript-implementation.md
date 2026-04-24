# Tactile Manuscript Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redesign the visual and technical architecture to a "Papercut" aesthetic using Flat UI Palette v2 and Eye Protect color schemes.

**Architecture:** Transition from glassmorphism to tactile layered cardstock using solid colors and hard shadows. Use SVG-based layering for artifacts and a "Marginalia" style for the HUD.

**Tech Stack:** Astro, Tailwind CSS, React, Framer Motion, Lucide React.

---

### Task 1: Theme & Tailwind Setup

**Files:**
- Modify: `tailwind.config.mjs`
- Modify: `src/layouts/Layout.astro`

- [ ] **Step 1: Add Flat UI v2 colors and Hard Shadow to Tailwind config**

```javascript
// tailwind.config.mjs
export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	theme: {
		extend: {
			colors: {
				'eye-protect': '#fdf6e3',
				'flat-peter-river': '#3498db',
				'flat-belize-hole': '#2980b9',
				'flat-emerald': '#2ecc71',
				'flat-nephritis': '#27ae60',
				'flat-sunflower': '#f1c40f',
				'flat-orange': '#f39c12',
				'flat-alizarin': '#e74c3c',
				'flat-pomegranate': '#c0392b',
				'flat-midnight': '#2c3e50',
				'flat-asbestos': '#7f8c8d',
			},
			boxShadow: {
				'papercut': '4px 4px 0px rgba(0, 0, 0, 0.1)',
				'papercut-hover': '6px 6px 0px rgba(0, 0, 0, 0.15)',
			}
		},
	},
	plugins: [],
};
```

- [ ] **Step 2: Update Layout for Eye Protect background and Paper Grain**

```astro
---
// src/layouts/Layout.astro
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
		<link rel="preconnect" href="https://fonts.googleapis.com">
		<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
		<link href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,200..800;1,6..72,200..800&family=Inter:wght@300;400;600&display=swap" rel="stylesheet">
		<title>{title}</title>
	</head>
	<body class="bg-eye-protect text-flat-midnight overflow-x-hidden selection:bg-flat-peter-river/20 font-sans">
		<div class="fixed inset-0 pointer-events-none opacity-[0.03] z-[100] bg-[url('https://www.transparenttextures.com/patterns/felt.png')]"></div>
		<slot />
	</body>
</html>
```

- [ ] **Step 3: Commit Theme Setup**

```bash
git add tailwind.config.mjs src/layouts/Layout.astro
git commit -m "style: implement eye-protect theme and paper grain foundation"
```

---

### Task 2: PaperCard Component

**Files:**
- Create: `src/components/PaperCard.astro`

- [ ] **Step 1: Create PaperCard.astro**

```astro
---
// src/components/PaperCard.astro
interface Props {
  id: string;
  title: string;
  era: string;
  accentColor: string;
}
const { id, title, era, accentColor } = Astro.props;
---
<section id={id} class="min-h-screen flex items-center justify-center p-8 snap-start">
  <div class={`relative bg-white border border-black/5 p-12 shadow-papercut max-w-3xl w-full border-l-[12px]`} style={`border-left-color: ${accentColor}`}>
    <div class="absolute -top-4 right-8 bg-white border border-black/5 px-4 py-1 shadow-papercut rotate-2 text-[10px] font-bold tracking-widest text-flat-asbestos uppercase">
      {era}
    </div>
    <h2 class="text-4xl font-serif mb-6 text-flat-midnight">{title}</h2>
    <div class="flex flex-col md:flex-row gap-8 items-start">
      <div class="flex-1 text-lg leading-relaxed font-light opacity-90">
        <slot />
      </div>
      <div class="w-full md:w-64 h-64 shrink-0">
        <slot name="artifact" />
      </div>
    </div>
  </div>
</section>
```

- [ ] **Step 2: Commit PaperCard Component**

```bash
git add src/components/PaperCard.astro
git commit -m "feat: add PaperCard component for tactical era sections"
```

---

### Task 3: PapercutArtifact Component

**Files:**
- Create: `src/components/PapercutArtifact.jsx`

- [ ] **Step 1: Implement Layered SVG Artifact**

```jsx
// src/components/PapercutArtifact.jsx
import { motion } from "framer-motion";

export default function PapercutArtifact({ color = "#3498db", children }) {
  return (
    <motion.div 
      drag 
      dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
      whileHover={{ scale: 1.02 }}
      className="cursor-grab active:cursor-grabbing w-full h-full flex items-center justify-center relative group"
    >
      {/* Background shadow layer */}
      <div className="absolute inset-0 bg-black/5 rounded-lg blur-sm scale-95 group-active:scale-90 transition-transform" />
      
      {/* The actual layered content */}
      <div className="relative z-10 w-full h-full flex items-center justify-center">
        {children}
      </div>
    </motion.div>
  );
}

export function PaperLayer({ color, offset = 4, rotate = 0, className = "" }) {
  return (
    <div 
      className={`absolute inset-0 shadow-papercut transition-transform ${className}`}
      style={{ 
        backgroundColor: color,
        transform: `translate(${offset}px, ${offset}px) rotate(${rotate}deg)`,
        zIndex: -offset
      }}
    />
  );
}
```

- [ ] **Step 2: Commit PapercutArtifact**

```bash
git add src/components/PapercutArtifact.jsx
git commit -m "feat: implement PapercutArtifact with cardstock layering"
```

---

### Task 4: MarginaliaHud Component

**Files:**
- Create: `src/components/MarginaliaHud.jsx`

- [ ] **Step 1: Implement Typewriter/Annotation HUD**

```jsx
// src/components/MarginaliaHud.jsx
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState, useRef, useEffect } from "react";

const LOGS = [
  { threshold: 0.13, message: "ANALOG_FOUNDATIONS: PHYSICAL_LOGIC_OBSERVED" },
  { threshold: 0.26, message: "SCALING_LIMIT: DENNARD_SCALING_BREAKDOWN" },
  { threshold: 0.39, message: "DARK_SILICON: POWER_DENSITY_STALL" },
  { threshold: 0.52, message: "LIQUID_ERA: TDP_EXCEEDS_AIR_CAPACITY" },
  { threshold: 0.65, message: "ATOMIC_LIMIT: QUANTUM_TUNNELING_DETECTED" },
  { threshold: 0.78, message: "PHOTONIC_PIVOT: ZERO_THERMAL_TRANSPORT" },
];

export default function MarginaliaHud() {
  const { scrollYProgress } = useScroll();
  const [activeLogs, setActiveLogs] = useState(["[INITIALIZE_ARCHIVE_AUDIT]"]);
  const scrollRef = useRef(null);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const newLogs = LOGS.filter(log => latest > log.threshold).map(log => log.message);
    const allLogs = ["[INITIALIZE_ARCHIVE_AUDIT]", ...newLogs];
    if (allLogs.length !== activeLogs.length) setActiveLogs(allLogs);
  });

  return (
    <div className="fixed top-8 left-8 z-50 w-64 pointer-events-none select-none font-mono">
      <div className="bg-white border border-black/10 p-4 shadow-papercut rotate-[-1deg] relative">
        <div className="text-[10px] text-flat-asbestos mb-3 border-b border-black/5 pb-1 flex justify-between">
          <span>FIELD_NOTES_V2.0</span>
          <span>●</span>
        </div>
        <div className="space-y-2 max-h-48 overflow-hidden">
          {activeLogs.map((log, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: -5 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-[9px] text-flat-midnight leading-tight"
            >
              {`> ${log}`}
            </motion.div>
          ))}
        </div>
        {/* Progress Tape */}
        <div className="mt-4 h-1 bg-black/5 relative">
          <motion.div 
            style={{ scaleX: scrollYProgress }} 
            className="absolute inset-0 bg-flat-peter-river origin-left"
          />
        </div>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Commit MarginaliaHud**

```bash
git add src/components/MarginaliaHud.jsx
git commit -m "feat: replace tech-hud with Marginalia marginal notes"
```

---

### Task 5: Main Page Migration

**Files:**
- Modify: `src/pages/index.astro`

- [ ] **Step 1: Rewrite index.astro with PaperCard and Flat UI colors**

```astro
---
// src/pages/index.astro
import Layout from '../layouts/Layout.astro';
import PaperCard from '../components/PaperCard.astro';
import PapercutArtifact, { PaperLayer } from '../components/PapercutArtifact.jsx';
import MarginaliaHud from '../components/MarginaliaHud.jsx';
---

<Layout title="The Photonic Pivot">
  <MarginaliaHud client:load />

  <main class="relative h-screen overflow-y-auto snap-y snap-mandatory scroll-smooth">
    <section class="h-screen flex flex-col items-center justify-center snap-start px-8 text-center">
      <h1 class="text-7xl font-serif text-flat-midnight mb-4">The Photonic Pivot</h1>
      <p class="text-flat-asbestos font-mono text-sm tracking-[0.3em] uppercase">Tactile Archive // Audit 402</p>
      <div class="mt-12 animate-bounce opacity-20">↓</div>
    </section>

    <!-- Era 1 -->
    <PaperCard id="analog" title="1. Analog Foundations" era="Archive_01" accentColor="#f39c12">
      Computing was macroscopic. Vacuum tubes generated heat, but were spaced for reliability. Logic was a physical landscape.
      <PapercutArtifact slot="artifact" client:load>
        <div class="relative w-24 h-48">
            <PaperLayer color="#f39c12" offset={8} rotate={2} className="rounded-t-full" />
            <PaperLayer color="#e67e22" offset={4} rotate={-1} className="rounded-t-full" />
            <div class="absolute inset-0 bg-[#f1c40f]/20 border-2 border-[#f39c12] rounded-t-full" />
        </div>
      </PapercutArtifact>
    </PaperCard>

    <!-- Era 6 -->
    <PaperCard id="photonic" title="6. The Light Circuit" era="Archive_06" accentColor="#3498db">
      The transition from Electrons to Photonic-Carriers. Near-zero heat, speed-of-light logic, and infinite bandwidth.
      <PapercutArtifact slot="artifact" client:load>
        <div class="relative w-40 h-40">
            <PaperLayer color="#3498db" offset={8} rotate={45} />
            <PaperLayer color="#5dade2" offset={4} rotate={45} />
            <div class="absolute inset-4 bg-white border border-flat-peter-river rotate-45" />
        </div>
      </PapercutArtifact>
    </PaperCard>

    <footer class="min-h-[40vh] flex items-center justify-center p-12 bg-white/50 border-t border-black/5 snap-start">
      <div class="max-w-2xl text-center">
        <h2 class="text-3xl font-serif text-flat-midnight mb-6">End of Archive</h2>
        <p class="text-lg font-light italic opacity-60">
          The "Light Circuit" is not just an improvement; it is the final necessity for the survival of the digital age.
        </p>
      </div>
    </footer>
  </main>
</Layout>
```

- [ ] **Step 2: Final Commit and Cleanup**

```bash
git add src/pages/index.astro
git commit -m "feat: complete tactile manuscript migration"
```
