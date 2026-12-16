# 🐍 iO Tech Center — Interactive Python Explorer Academy

A complete, zero-backend, static Python learning web application designed for elementary and middle school beginners (ages 9–14). Runs **real Python 3 directly in the browser** via [Pyodide](https://pyodide.org/)—ready to deploy straight to **GitHub Pages** with zero server setup.

## ✨ Highlights
- **30-Lesson, 5-Stage Curriculum** with smooth cognitive progression (Foundations → Loops & Turtle Art → Functions, Lists & Dictionaries → 2D Grids, `try/except`, File I/O & Kingdom RPG → OOP, Tkinter GUIs & Sorting Capstone).
- **4 Progressive Micro-Steps per Lesson**:
  1. **Learn (Concept Bite)** — kid-friendly analogies & syntax highlights
  2. **Explore (Guided Example)** — pre-loaded runnable Python code with experiment ideas
  3. **Practice (Coding Challenge)** — automated output/variable/function verification + progressive hints
  4. **Boss Quiz** — checkpoint questions to earn XP & unlock the next lesson
- **In-Browser Python 3 IDE**:
  - CodeMirror syntax-highlighted dark editor (`Ctrl/Cmd + Enter` to run)
  - Non-blocking **inline Terminal `input()` prompt** + Stop button + infinite-loop guard
  - **Live HTML5 Canvas Turtle Graphics** renderer for Lesson 9
  - **Interactive Tkinter Desktop GUI Live Simulator** (+ Copy for VSCode) for Lessons 27–29
  - **Animated Bubble Sort & Selection Sort Visualizer** for Lesson 30
  - In-memory virtual filesystem for File I/O lessons (`with open(...)`)
- **Gamification & Classroom Tools**:
  - XP points, Coder Ranks, Daily Streak, confetti celebrations, and `localStorage` persistence
  - **Teacher / Demo Mode** toggle in the header to unlock all 30 lessons and example solutions freely
  - **Export / Import Progress JSON** so students can switch lab computers seamlessly

---

## 🚀 Run Locally

Because the app uses ES6 JavaScript modules (`type="module"`), serve it with any static HTTP server (do not open via `file://`):

```bash
cd /Users/steven/Projects/io-tech-python-lab
python3 -m http.server 8000
```

Then open **http://localhost:8000** in Chrome, Edge, Firefox, or Safari.

> **Note:** On first load, Pyodide (~10 MB) and CodeMirror load from jsDelivr / cdnjs CDNs, so an internet connection is required.

---

## 🌐 Deploy to GitHub Pages (Zero Backend)

1. Initialize a Git repository and push to GitHub:
   ```bash
   cd /Users/steven/Projects/io-tech-python-lab
   git init
   git add .
   git commit -m "Initial commit: iO Tech Center Interactive Python Academy"
   git branch -M main
   git remote add origin https://github.com/<your-username>/io-tech-python-lab.git
   git push -u origin main
   ```
2. On GitHub, go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **Deploy from a branch**.
4. Choose branch **`main`** and folder **`/ (root)`**, then click **Save**.
5. Within 1–2 minutes, your live Python Academy will be available at:
   `https://<your-username>.github.io/io-tech-python-lab/`

---

## 📁 Project Structure

```text
io-tech-python-lab/
├── index.html              # App shell, header, split workspace & visual panels
├── css/
│   └── style.css           # Kid-friendly light EdTech UI + dark IDE theme
├── js/
│   ├── app.js              # Main UI controller, stepper, quiz, sorting visualizer
│   ├── editor.js           # CodeMirror 5 wrapper + textarea fallback
│   ├── pyodide-runner.js   # Pyodide engine, async input() AST transform & auto-grader
│   ├── turtle-shim.js      # Python turtle shim + HTML5 Canvas animated renderer
│   ├── tkinter-preview.js  # Python tkinter shim + clickable browser GUI preview
│   └── storage.js          # localStorage state, XP/rank/streak & JSON export/import
├── data/
│   ├── curriculum.js       # 5-stage metadata & 30-lesson aggregator
│   ├── stage1.js           # Lessons 1–6  (Foundations & Decision Logic)
│   ├── stage2.js           # Lessons 7–12 (Loops, Turtle Art, Strings, Random, Project #1)
│   ├── stage3.js           # Lessons 13–18 (Functions, Lists, Hangman, Dicts, Store Manager)
│   ├── stage4.js           # Lessons 19–24 (2D Grids, try/except, Files, Kingdom Parts 1-2)
│   └── stage5.js           # Lessons 25–30 (OOP, Tkinter GUI, Project #5, Sorting Capstone)
└── README.md
```
