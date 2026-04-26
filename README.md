<div align="center">
  <img src="https://raw.githubusercontent.com/lucide-icons/lucide/main/icons/keyboard.svg" alt="Pro Typing Logo" width="80" height="80">
  <h1>Pro Typing Tester</h1>
  <p>A lightning-fast, Monkeytype-inspired typing evaluation engine built with React and Vite.</p>

  <p>
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E" alt="Vite" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white" alt="Python" />
</p>
</div>

<hr />

## 🌟 Overview

**Pro Typing Tester** is a high-performance, minimalist web application designed to help users test and improve their typing speed and accuracy. Heavily inspired by the sleek flat design of *Monkeytype*, it strips away unnecessary visual clutter to provide a distraction-free, latency-free typing environment.

It features real-time performance analytics, dynamic visual charts, persistent cross-session leaderboards, and multiple game modes to challenge every type of typist.

---

## 🚀 Features

* ⌨️ **Zero-Latency Typing Engine:** Built using React `useRef` to bypass the standard DOM re-rendering cycle, ensuring rapid keystrokes never cause visual lag or dropped inputs.
* 📊 **Deep Analytics:** Tracks Words Per Minute (WPM), Accuracy (%), and automatically calculates your most commonly mistyped character pairs.
* 📈 **Interactive Visualizations:** Post-test analytics are plotted on a responsive time-series chart powered by `recharts`.
* 🏆 **Local Leaderboard:** A secure, sanitized local storage integration maintains your top 10 historical scores across all sessions.
* 🔊 **Audio Feedback:** Real-time auditory cues via the Web Audio API provide instant confirmation for keystrokes and errors.

---

## 🎮 Game Modes

Pro Typing comes pre-configured with three distinct testing environments:

1. **⏱️ Time Mode:** A classic 60-second sprint. Maximize your WPM before the clock runs out.
2. **📝 Word Mode:** A 50-word endurance test. The timer runs continuously until the last character is typed.
3. **⚡ Sudden Death:** Absolute precision required. The test terminates immediately upon your very first mistake.

---

## 🛠️ Architecture & Tech Stack

This project was meticulously refactored from a monolithic prototype into a scalable, production-ready React architecture:

* **Frontend Framework:** `React 18` + `Vite` for lightning-fast HMR and optimized production bundling.
* **Component Styling:** Pure Vanilla CSS utilizing a customized CSS Variable token system (targeting exact hex codes like `#323437`, `#e2b714`) to perfectly replicate a flat, modern aesthetic.
* **Data Visualization:** `Recharts` for SVGs and dynamic WPM consistency line charts.
* **Icons:** `lucide-react` for crisp, scalable vector UI elements.
* **Typography:** Built strictly around `JetBrains Mono` for maximum readability and authentic terminal-styling.

### Project Structure

```text
src/
├── components/          # Modular, reusable UI elements
│    ├── TextDisplay.jsx # Native DOM caret scrolling logic
│    ├── TypingBox.jsx   # Game boundary orchestrator
│    ├── Graph.jsx       # Recharts configuration
│    └── Leaderboard.jsx # Data table rendering
├── hooks/
│    └── useTypingEngine.js # Core game loop and state tracking
├── pages/               # Top-level route views
│    ├── Home.jsx        
│    ├── Test.jsx        
│    ├── Result.jsx      
│    └── LeaderboardPage.jsx
└── utils/               # Pure functions and logic separation
     ├── analytics.js    # Data parsing and algorithm logic
     ├── calculateStats.js # Math utilities for WPM/Accuracy
     ├── storage.js      # LocalStorage sanitization wrappers
     └── audio.js        # HTML5 Web Audio API controller
```

---

## 💻 Getting Started

### Prerequisites
Make sure you have Node.js (v16+) installed.

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Ronxak/Pro-Typing.git
   cd Pro-Typing
   ```

2. **Navigate to the frontend environment:**
   ```bash
   # You can run it via the root proxy package.json, or step directly inside:
   cd frontend
   ```

3. **Install Dependencies:**
   ```bash
   npm install
   ```

4. **Start the Development Server:**
   ```bash
   npm run dev
   ```
   *Your app will be available locally at `http://localhost:5173/`*

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! 
Feel free to check the [issues page](https://github.com/Ronxak/Pro-Typing/issues). If you want to contribute, please fork the repository and use a feature branch.

## 📝 License

This project is open-source and available under the [MIT License](LICENSE).
