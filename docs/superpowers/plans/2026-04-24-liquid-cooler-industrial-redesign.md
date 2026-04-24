# LiquidCooler Industrial Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redesign the `LiquidCooler` component into a symmetrical "Industrial Enthusiast" build with hardline tubing and clear thermal flow.

**Architecture:** A tri-pillar grid system (Left Source, Center Work, Right Return) with a full-width header radiator. Tubing follows 90-degree orthogonal paths for an industrial aesthetic.

**Tech Stack:** React, Framer Motion, Tailwind CSS, Lucide (or existing PaperLayer components).

---

### Task 1: Setup Constants and Component Baseline

**Files:**
- Modify: `git/thermal_ceiling/src/components/LiquidCooler.jsx`

- [ ] **Step 1: Define layout constants**

```javascript
// Add these at the top of the LiquidCooler function
const WIDTH = 576;
const HEIGHT = 384;
const CENTER_X = WIDTH / 2;    // 288
const LEFT_X = CENTER_X - 192; // 96
const RIGHT_X = CENTER_X + 192;// 480
const TOP_Y = 40;
```

- [ ] **Step 2: Update the main container and chassis frame**

```jsx
export default function LiquidCooler() {
  const WIDTH = 576;
  const HEIGHT = 384;
  const CENTER_X = WIDTH / 2;
  const LEFT_X = CENTER_X - 192;
  const RIGHT_X = CENTER_X + 192;
  const TOP_Y = 40;

  return (
    <div className="relative w-[576px] h-[384px] scale-90 md:scale-100 group">
      {/* 0. PC Chassis Frame */}
      <div className="absolute inset-0 border-4 border-flat-midnight/20 bg-flat-midnight/5 rounded-[2rem] shadow-inner z-0" />
      
      {/* Rest of tasks will fill this in */}
    </div>
  );
}
```

- [ ] **Step 3: Commit baseline**

```bash
git add git/thermal_ceiling/src/components/LiquidCooler.jsx
git commit -m "refactor(cooler): setup layout constants and chassis baseline"
```

---

### Task 2: Implement the Three Pillars (Left, Center, Right)

**Files:**
- Modify: `git/thermal_ceiling/src/components/LiquidCooler.jsx`

- [ ] **Step 1: Implement Left Pillar (Reservoir + Pump)**

```jsx
      {/* 1. Left Pillar: Source Column (Tank + Pump) */}
      <div className="absolute z-20" style={{ left: LEFT_X - 40, top: 100, width: 80, height: 240 }}>
        {/* Main Reservoir (Top) */}
        <div className="absolute top-0 w-full h-[140px]">
          <PaperLayer color="#7f8c8d" offset={10} className="rounded-xl shadow-2xl" />
          <div className="absolute inset-2 bg-flat-midnight/90 rounded-lg border-2 border-white/10 overflow-hidden">
            <motion.div
              animate={{ height: ["40%", "60%", "40%"] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="absolute bottom-0 w-full bg-flat-peter-river/20"
            />
          </div>
        </div>
        
        {/* Industrial Pump (Bottom) */}
        <div className="absolute bottom-0 w-full h-[80px]">
          <PaperLayer color="#2c3e50" offset={6} className="rounded-lg shadow-xl" />
          <div className="absolute inset-2 flex items-center justify-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
              className="border-t-2 border-flat-peter-river rounded-full shadow-[0_0_10px_rgba(52,152,219,0.3)]"
              style={{ width: 40, height: 40 }}
            />
          </div>
        </div>
      </div>
```

- [ ] **Step 2: Implement Center Pillar (CPU Water Block)**

```jsx
      {/* 2. Center Pillar: Work Column (CPU Block) */}
      <div className="absolute z-20" style={{ left: CENTER_X - 64, top: 220, width: 128, height: 96 }}>
        <PaperLayer color="#2c3e50" offset={8} className="rounded-lg shadow-2xl" />
        <div className="absolute inset-0 border border-white/10 rounded-lg flex flex-col items-center justify-center overflow-hidden">
          <div className="absolute bottom-0 w-full h-1/2 bg-flat-alizarin/10 animate-pulse" />
          <span className="text-[6px] font-mono text-white/30 z-10 tracking-[0.2em] uppercase font-bold">THERMAL_CORE</span>
        </div>
      </div>
```

- [ ] **Step 3: Implement Right Pillar (Recycling Manifold)**

```jsx
      {/* 3. Right Pillar: Return Column (Manifold) */}
      <div className="absolute z-20" style={{ left: RIGHT_X - 40, top: 100, width: 80, height: 240 }}>
        <PaperLayer color="#7f8c8d" offset={10} className="rounded-xl shadow-2xl opacity-60" />
        <div className="absolute inset-2 bg-flat-midnight/90 rounded-lg border-2 border-white/10 overflow-hidden">
          <motion.div
            animate={{ opacity: [0.1, 0.3, 0.1] }}
            transition={{ repeat: Infinity, duration: 4 }}
            className="absolute inset-0 bg-flat-orange/10"
          />
        </div>
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 text-[6px] font-mono text-flat-asbestos uppercase tracking-[0.4em] whitespace-nowrap">
          Return_Manifold
        </div>
      </div>
```

- [ ] **Step 4: Commit pillars**

```bash
git add git/thermal_ceiling/src/components/LiquidCooler.jsx
git commit -m "feat(cooler): implement tri-pillar grid system"
```

---

### Task 3: Implement Header and Fittings

**Files:**
- Modify: `git/thermal_ceiling/src/components/LiquidCooler.jsx`

- [ ] **Step 1: Implement Top Radiator**

```jsx
      {/* 4. Header: Dissipator Radiator */}
      <div className="absolute z-20" style={{ left: 40, top: 20, width: 496, height: 48 }}>
        <PaperLayer color="#2c3e50" offset={8} className="rounded-md shadow-2xl" />
        <div className="absolute inset-2 flex justify-around px-8">
          {[...Array(40)].map((_, i) => (
            <div key={i} className="h-full bg-black/40 rounded-full" style={{ width: 4 }} />
          ))}
        </div>
      </div>
```

- [ ] **Step 2: Add precision fittings (Couplings)**

```jsx
      {/* 5. Precision Fittings (Couplings) */}
      <Coupling x={LEFT_X} y={240} />   {/* Tank Out */}
      <Coupling x={LEFT_X} y={260} />   {/* Pump In */}
      <Coupling x={LEFT_X + 40} y={300} />  {/* Pump Out */}
      <Coupling x={CENTER_X - 64} y={300} /> {/* CPU In */}
      <Coupling x={CENTER_X} y={220} />      {/* CPU Out */}
      <Coupling x={CENTER_X} y={68} />       {/* Rad In */}
      <Coupling x={RIGHT_X} y={68} />        {/* Rad Out */}
      <Coupling x={RIGHT_X} y={100} />       {/* Manifold In */}
      <Coupling x={RIGHT_X - 40} y={120} />  {/* Manifold Out */}
      <Coupling x={LEFT_X + 40} y={120} />   {/* Tank Return */}
```

- [ ] **Step 3: Commit header and fittings**

```bash
git add git/thermal_ceiling/src/components/LiquidCooler.jsx
git commit -m "feat(cooler): add top radiator and precision fittings"
```

---

### Task 4: Implement Hardline Tubing (SVG Paths)

**Files:**
- Modify: `git/thermal_ceiling/src/components/LiquidCooler.jsx`

- [ ] **Step 1: Add the industrial loop SVG**

```jsx
      {/* 6. Hardline Industrial Loop (SVG) */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-10" viewBox={`0 0 ${WIDTH} ${HEIGHT}`}>
        {/* Supply: Tank -> Pump */}
        <path d={`M ${LEFT_X} 240 L ${LEFT_X} 260`} fill="none" stroke="#2980b9" strokeWidth="8" opacity="0.3" />

        {/* Pressure: Pump -> CPU */}
        <path d={`M ${LEFT_X + 40} 300 L ${CENTER_X - 64} 300`} fill="none" stroke="#2980b9" strokeWidth="8" opacity="0.3" />

        {/* Heat: CPU -> Rad */}
        <path d={`M ${CENTER_X} 220 L ${CENTER_X} 68`} fill="none" stroke="#e74c3c" strokeWidth="8" opacity="0.3" />

        {/* Cooling: Rad -> Manifold */}
        <path d={`M ${RIGHT_X} 68 L ${RIGHT_X} 100`} fill="none" stroke="#e67e22" strokeWidth="8" opacity="0.3" />

        {/* Return: Manifold -> Tank */}
        <path d={`M ${RIGHT_X - 40} 120 L ${LEFT_X + 40} 120`} fill="none" stroke="#f39c12" strokeWidth="8" opacity="0.3" />
      </svg>
```

- [ ] **Step 2: Commit tubing**

```bash
git add git/thermal_ceiling/src/components/LiquidCooler.jsx
git commit -m "feat(cooler): implement hardline orthogonal tubing"
```

---

### Task 5: Dynamic Particle Flow

**Files:**
- Modify: `git/thermal_ceiling/src/components/LiquidCooler.jsx`

- [ ] **Step 1: Add animated flow particles**

```jsx
      {/* 7. Dynamic Thermal Particles */}
      <div className="absolute inset-0 pointer-events-none z-10">
        {/* Cold Flow (Pump -> CPU) */}
        <motion.div
          animate={{ 
            x: [LEFT_X + 40, CENTER_X - 64], 
            y: [300, 300],
            opacity: [0, 1, 0] 
          }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
          className="absolute bg-flat-peter-river rounded-full blur-[1px]"
          style={{ width: 12, height: 12, left: -6, top: -6 }}
        />
        
        {/* Hot Flow (CPU -> Radiator) */}
        <motion.div
          animate={{ 
            x: [CENTER_X, CENTER_X], 
            y: [220, 68],
            opacity: [0, 1, 0] 
          }}
          transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
          className="absolute bg-flat-alizarin rounded-full blur-[1px]"
          style={{ width: 12, height: 12, left: -6, top: -6 }}
        />

        {/* Return Flow (Manifold -> Tank) */}
        <motion.div
          animate={{ 
            x: [RIGHT_X - 40, LEFT_X + 40], 
            y: [120, 120],
            opacity: [0, 1, 0] 
          }}
          transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
          className="absolute bg-flat-orange rounded-full blur-[1px]"
          style={{ width: 12, height: 12, left: -6, top: -6 }}
        />
      </div>
```

- [ ] **Step 2: Commit particles**

```bash
git add git/thermal_ceiling/src/components/LiquidCooler.jsx
git commit -m "feat(cooler): add dynamic thermal particle animations"
```

---

### Task 6: Status UI and Finishing Touches

**Files:**
- Modify: `git/thermal_ceiling/src/components/LiquidCooler.jsx`

- [ ] **Step 1: Add status panel and system labels**

```jsx
      {/* 8. Industrial Branding & Status */}
      <div className="absolute bottom-6 left-8 font-mono text-[7px] text-flat-midnight opacity-40 uppercase tracking-[0.5em] flex flex-col gap-1">
        <span>System_Type:</span>
        <span>SYMMETRICAL_INDUSTRIAL_LOOP_v08</span>
        <span>Status: OPTIMIZED</span>
      </div>
```

- [ ] **Step 2: Final cleanup of old code**

Remove all remaining code from the old layout (sections 1-6 in the original file).

- [ ] **Step 3: Final commit**

```bash
git add git/thermal_ceiling/src/components/LiquidCooler.jsx
git commit -m "style(cooler): add status UI and finalize industrial redesign"
```
