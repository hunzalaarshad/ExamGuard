# ExamGuard - Real-Time Anti-Cheating Exam Monitor

**ExamGuard** is a lightweight, single-file online exam proctoring interface that detects suspicious behavior and calculates a live **cheating risk score** — built using only **HTML + CSS + JavaScript** (no backend, no frameworks).

Created specifically for **DSL Developer Super League (Aptech)** — Task #4: Speed Programming (Anti-Cheating Exam Interface).

### 🎯 Main Features

- **Behavior Detection**:
  - Tab switching / visibility change
  - Window blur / focus loss
  - Idle time (>60 seconds no activity)
  - Paste / copy-paste detection
  - Abnormal typing speed bursts

- **Dynamic Risk Scoring**:
  - 1st tab switch → +5  
  - 2nd → +10  
  - 3rd+ → +20  
  - Paste → +25  
  - Idle 60s+ → +10  
  - Typing burst → +15  
  - Auto decay: -2 points every 30 seconds (minimum 0)

- **Risk Levels**:
  - 0–20 → **Safe** (green)  
  - 21–40 → **Warning** (orange)  
  - 41–70 → **Suspicious** (red)  
  - 71+ → **High Risk** (purple)

- **User Interface**:
  - Centered modern layout
  - 60-minute countdown timer
  - Live risk score display
  - Activity log (last 10 events with timestamps)
  - Clean, readable, professional design

### 🚀 Live Demo

You can see the project running live here:

🔗 **https://hunzalaarshad.github.io/ExamGuard/**

Feel free to open it in your browser and test different suspicious behaviors (tab switching, pasting, staying idle, typing very fast, etc.).

### 🛠️ Technologies Used

- HTML5
- CSS3 (custom properties, gradients, shadows, modern layout)
- Vanilla JavaScript (event listeners, state management, timers)

### ⚡ How to Run Locally

1. Just download or clone the repository
2. Open `index.html` in any modern browser

No installation, no server needed.

### 📝 DSL Submission Notes

- Fully satisfies all Task #4 requirements
- Logic cleanly separated (event tracking, scoring, UI rendering)
- No external libraries or dependencies
- Structured code with constants, helpers, and clear state management
- Designed & developed during speed programming round

**Developer:** Muhammad Hunzala  Arshad
**Competition:** Developer Super League (DSL) – Aptech Metro Stare Gate
**Location:** Karachi, Pakistan  
**Date:** February 2026

---
