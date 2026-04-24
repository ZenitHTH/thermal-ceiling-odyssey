# The Photonic Pivot 💡

## from real human to command ai to create this project

I want to try building something with AI, but without reading code from the AI, to test the capabilities, intelligence, strengths, and weaknesses of each, namely Gemini and Claude.

**Tactile Archive // Audit 402**

An interactive, visual essay exploring the history and future of computer thermal management—from the blistering heat of early vacuum tubes to the silent, zero-heat promise of photonic circuits. 

Check out the live repository at: [https://github.com/ZenitHTH/thermal-ceiling-odyssey](https://github.com/ZenitHTH/thermal-ceiling-odyssey)

---

## 📖 About the Project

*The Photonic Pivot* is an educational web experience that breaks down the evolution of computing through the lens of thermodynamics. As processors scaled in power, the "Thermal Ceiling" forced the industry to constantly invent new ways to dissipate heat. 

This project features a unique **"Papercut Artifact"** visual style, using layered 3D depth and smooth React animations to bring abstract engineering concepts to life.

### The 8 Eras of Cooling Explored:
1. **The Vacuum Furnace** (1945-1955) - ENIAC and room-sized heat.
2. **The Transistor Spark** (1955-1965) - Wire-wrap backplanes.
3. **The Pattern of Integration** (1965-1975) - Printed circuit boards (PCBs).
4. **The Silent Revolution** (1975-1990) - Passive cooling for early home PCs (e.g., 8088 chips).
5. **The Scaling Storm** (1990-2005) - The introduction of active fan cooling.
6. **The Industrial Limit** (2005-2015) - Massive single-tower copper heatpipes.
7. **The Liquid Era** (2015-Present) - Industrial liquid cooling loops and water tanks.
8. **The Photonic Rebirth** (Future) - Replacing electrons with light for zero thermal transport.

---

## ✨ Key Features

*   **Tactile "Papercraft" UI:** Built using stacked, offset div layers and shadows to simulate physical paper dioramas.
*   **Framer Motion Animations:** Smooth, data-driven particle flows demonstrating how heat travels through a liquid cooling loop.
*   **JSON-Driven Multi-Language Support (i18n):** Easily translatable interface. Currently supports **English** and **Thai**. Translations are fetched dynamically from `public/translations.json`, meaning no code compilation is required to update text!
*   **Responsive & Snappy:** Designed as a full-screen, snap-scrolling experience.

---

## 🛠️ Tech Stack

*   **Framework:** [Astro](https://astro.build/) (Static Site Generation)
*   **UI Components:** React 18
*   **Styling:** Tailwind CSS
*   **Animation:** Framer Motion
*   **Icons/SVGs:** Custom hardline orthogonal SVG routing.

---

## 🚀 Running Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com/ZenitHTH/thermal-ceiling-odyssey.git
   cd thermal-ceiling-odyssey
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   The site will be available at `http://localhost:4321`.

4. **Build for production:**
   ```bash
   npm run build
   ```

---

## 🌐 Editing Translations

The text for the presentation is entirely decoupled from the UI code. 

To edit existing text or add a new language:
1. Open `public/translations.json`.
2. Edit the strings inside the `"en"` or `"th"` objects.
3. To add a new language, copy an existing language block, rename the key (e.g., `"es"` or `"ja"`), and translate the values.
4. Save the file. The changes will reflect immediately upon a page refresh without needing to rebuild the site!

---

*“The evolution of computing has reached its final electronic chapter. The Light Circuit is not just an improvement; it is a necessity for the survival of the digital age.”*
