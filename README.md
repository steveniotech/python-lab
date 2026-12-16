# 🐍 io Tech Center — Interactive Python Explorer Academy

A complete, zero-backend, static Python learning web application designed for elementary and middle school beginners (ages 9–14). Runs **real Python 3 directly in the browser** via [Pyodide](https://pyodide.org/) with **Supabase Cloud Sync**, **Student Login Codes**, and an **Instructor Progress Dashboard**—ready to deploy straight to **GitHub Pages**.

## ✨ Highlights
- **30-Lesson, 5-Stage Curriculum** with smooth cognitive progression (Foundations → Loops & Turtle Art → Functions, Lists & Dictionaries → 2D Grids, `try/except`, File I/O & Kingdom RPG → OOP, Tkinter GUIs & Sorting Capstone).
- **4 Progressive Micro-Steps per Lesson**:
  1. **Learn (Concept Bite)** — kid-friendly analogies & syntax highlights
  2. **Explore (Guided Example)** — pre-loaded runnable Python code with experiment ideas
  3. **Practice (Coding Challenge)** — automated output/variable/function verification + progressive hints
  4. **Boss Quiz** — checkpoint questions to earn XP & unlock the next lesson
- **Zero-Friction Student Login Codes & Supabase Cloud Sync**:
  - Students enter a simple class code (e.g., `IO-1001`)—no email or password required—to hydrate and auto-sync completed lessons, XP, and saved Python code across lab computers (`public.students` & `public.student_progress`).
  - **Guest Mode (Local Only)** and automatic `localStorage` fallback work seamlessly offline.
- **Instructor Mode & 📊 Class Progress Dashboard**:
  - Logging in with a teacher code (e.g., `TEACHER-IO`) automatically enables **Teacher / Demo Mode** (free jump to all 30 lessons + solutions) and reveals **📊 Class Progress & Summary**.
  - **Tab 1 — Student Roster & Progress Overview**: View every student's completed lessons (`X/30`), current stage, XP, and last active time; expand any student for a **1-Click Parent Progress Summary** (copyable English report) and inspect/load their saved Python code directly into the IDE.
  - **Tab 2 — Generate New Student Codes**: Enroll new students, auto-generate unique `IO-XXXX` codes, insert directly into Supabase, and copy login details in one click.
- **In-Browser Python 3 IDE**:
  - CodeMirror syntax-highlighted dark editor (`Ctrl/Cmd + Enter` to run)
  - Non-blocking **inline Terminal `input()` prompt** + Stop button + infinite-loop guard
  - **Live HTML5 Canvas Turtle Graphics** renderer (Lesson 9)
  - **Interactive Tkinter Desktop GUI Live Simulator** + Copy for VSCode (Lessons 27–29)
  - **Animated Bubble Sort & Selection Sort Visualizer** (Lesson 30)

---

## 🚀 Run Locally

Because the app uses ES6 JavaScript modules (`type="module"`), serve it with any static HTTP server (do not open via `file://`):

```bash
cd /Users/steven/Projects/io-tech-python-lab
python3 -m http.server 8000
```

Then open **http://localhost:8000** in Chrome, Edge, Firefox, or Safari.

> **Supabase Credentials:** Configured at the top of `js/supabase-client.js` (`SUPABASE_URL` & `SUPABASE_ANON_KEY`).

---

## 🌐 Deploy to GitHub Pages (Zero Backend)

1. Initialize a Git repository and push to GitHub:
   ```bash
   cd /Users/steven/Projects/io-tech-python-lab
   git init
   git add .
   git commit -m "Initial commit: io Tech Center Interactive Python Academy"
   git branch -M main
   git remote add origin https://github.com/<your-username>/io-tech-python-lab.git
   git push -u origin main
   ```
2. On GitHub, go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **Deploy from a branch**.
4. Choose branch **`main`** and folder **`/ (root)`**, then click **Save**.
5. Your live Python Academy will be available at:
   `https://<your-username>.github.io/io-tech-python-lab/`

---

## 📁 Project Structure

```text
io-tech-python-lab/
├── index.html                # App shell, header, split workspace, Login & Teacher modals
├── css/
│   └── style.css             # Kid-friendly light EdTech UI, dark IDE & modal themes
├── js/
│   ├── app.js                # Main UI controller, login flow, debounced cloud sync
│   ├── supabase-client.js    # Supabase JS v2 client, auth lookup, upsert & roster queries
│   ├── teacher-dashboard.js  # Teacher roster, 1-click parent summary, code inspector & generator
│   ├── editor.js             # CodeMirror 5 wrapper + textarea fallback
│   ├── pyodide-runner.js     # Pyodide engine, async input() AST transform & auto-grader
│   ├── turtle-shim.js        # Python turtle shim + HTML5 Canvas animated renderer
│   ├── tkinter-preview.js    # Python tkinter shim + clickable browser GUI preview
│   └── storage.js            # localStorage state, cloud hydration, XP/rank & JSON export/import
├── data/
│   ├── curriculum.js         # 5-stage metadata & 30-lesson aggregator
│   ├── stage1.js             # Lessons 1–6  (Foundations & Decision Logic)
│   ├── stage2.js             # Lessons 7–12 (Loops, Turtle Art, Strings, Random, Project #1)
│   ├── stage3.js             # Lessons 13–18 (Functions, Lists, Hangman, Dicts, Store Manager)
│   ├── stage4.js             # Lessons 19–24 (2D Grids, try/except, Files, Kingdom Parts 1-2)
│   └── stage5.js             # Lessons 25–30 (OOP, Tkinter GUI, Project #5, Sorting Capstone)
└── README.md
```
