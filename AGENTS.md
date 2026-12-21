# AGENTS.md — MyInspiraNotes English & Exam Prep Shared Agent Instructions

This file defines the project rules, modular architecture, design preferences, and workflow conventions for all AI coding tools working in this repository (e.g., Antigravity, Codex).

For recent history and current status, also read `project_notes.md`.

---

## 1. Project Goal & Scalable Modular Stack

**MyInspiraNotes (English & Exam Prep)** is a lightweight, zero-dependency HTML5 interactive presentation platform covering **6 Exam Preparation & Teacher English programs**:
- **TOEFL ITP** (`toefl-itp`): Listening Comprehension, Structure & Written Expression, Reading Comprehension
- **TOEFL iBT** (`toefl-ibt`): Reading, Listening, Speaking, Writing
- **IELTS** (`ielts`): IELTS Academic & IELTS General Training (Listening, Reading, Writing, Speaking)
- **SAT English** (`sat-english`): Digital SAT Reading & Writing (Craft & Structure, Information & Ideas, Standard English Conventions, Expression of Ideas)
- **SAT Maths** (`sat-maths`): Digital SAT Math (Algebra, Advanced Math, Problem-Solving & Data Analysis, Geometry & Trigonometry)
- **English for Teachers** (`english-for-teachers`): Classroom English & EMI, Professional Development

Stack:
- **Frontend App Shell:** Plain HTML5 (`index.html`), CSS3 (`styles.css`), and vanilla JavaScript (`app.js`), plus synchronized catalog files `data/site-data.json` & `data/site-data.js`.
- **Modular Lesson Packages (`lessons/`):** Self-contained, lazy-loaded folders so `index.html` and `app.js` never bloat as hundreds of lessons are added.
- **Standalone Authoring Kit (`lesson-starter-template/`):** Copy-anywhere starter folder with `preview.html`, `lesson.json`, `slides.html`, and `lesson.js`.
- **Portable Host Security Pack (`deploy-host-template/`):** Host-agnostic PHP + `.htaccess` teacher login gate and `/lessons/` download blocker (plus `_headers` for edge hosts).
- **Local CMS & Dev Server (offline only, `.gitignore`d):** `cms.html`, `cms.css`, `cms.js`, `server.py`, `start_cms.bat`.
- **No build step / no npm:** Do not introduce bundlers, Node frameworks, or external runtime CDN dependencies unless explicitly requested.

---

## 2. How to Add New Lessons (CRITICAL RULE FOR ALL AGENTS)

**Do NOT add new lessons inline into `index.html` or `app.js`.** Every lesson MUST be created as a **Modular Lesson Package**:

### Folder Convention
`lessons/<board>/<qualification>/<module-slug>/<topic-slug>/<lesson-slug>/`

Valid `<board>` IDs and `<qualification>` IDs:
- `toefl-itp` → `listening`, `structure`, `reading`
- `toefl-ibt` → `reading`, `listening`, `speaking`, `writing`
- `ielts` → `academic`, `general`
- `sat-english` → `reading-writing`
- `sat-maths` → `math-domains`
- `english-for-teachers` → `classroom`, `professional`

Each package contains:
- `lesson.json` — Metadata (`id`, `board`, `qualification`, `subject`, `topic`, `smartObjective`, `indicators`, `slides` with `quizBank`, `classifierChoices`, `classifierItems`, `flashcards`).
- `slides.html` — `<section class="slide" data-index="0" data-title="...">...</section>` markup. Reference lesson media relatively via `assets/filename.ext`.
- `lesson.js` *(optional)* — Custom interactive widget/simulator registered via `window.MYIN_ENGINE.registerLessonModule('<lesson-id>', { mount, unmount })`.
- `lesson.css` *(optional)* — Scoped custom CSS (`"hasCss": true` in `lesson.json`).
- `assets/` *(optional)* — Images, audio clips (`.mp3`/`.wav`), or diagrams for this lesson.

Register a lightweight catalog stub in `data/site-data.json`, sync `data/site-data.js`, and run `python scripts/validate_catalog.py`.

### Declarative Practice Widgets Available Automatically in `slides.html`
- **Step-by-step SVG walkthrough:** `<div class="figure-controls" data-step-bar="my-stage">` + `<g class="svg-step-node" data-stage-group="my-stage" data-step="1">` + `<ul class="step-list" data-bullet-list="my-stage">`.
- **Drag & Tap-to-Place Sorter:** `<div id="srtHost" data-myin-sorter="<slide-id>" data-score-target="srtScore"></div>`
- **1-Question-Per-View Exam MCQ:** `<div class="info-card highlight-magenta practice-card" data-myin-mcq="<slide-id>"></div>`
- **Flashcards:** `<div id="fcHost" data-myin-flashcards="<slide-id>" data-mastery-target="fcMastery"></div>`
- **Reset Practice Button:** `<button type="button" class="ctrl-btn" data-myin-reset="<slide-id>">&#8635; Reset Practice</button>`

---

## 3. Design Preferences & Responsiveness

- **Color Palette (anchored on `#20719c`):**
  - Primary Brand Blue: `#20719c` (hover `#195c80`, dark `#0c354d`, light `#e6f2f8`)
  - Magenta Accent: `#b8296b` (soft `#fce8f2`)
  - Green Accent: `#248a62` (soft `#e2f5ed`)
  - Light Yellow Highlight: `#fff5bf` (border `#dfb228`, soft `#fffbeb`)
  - Canvas: `#ffffff` / subtle `#f4f8fb`
- **Typography:** `Open Sans` (`--app-font` in `styles.css`).
- **Responsive & Smartboard-Friendly:**
  - Desktop (`> 900px`): Fixed-left visual stage + independently scrollable right notes/controls panel. Compact (`<= 900px`): Single column with zero horizontal overflow.
  - Pair drag-and-drop with click/tap-to-place so tablets and smartboards work without a mouse.
  - Respect `window.MYIN_ENGINE.isAnimationsPaused()` in custom animation loops.

---

## 4. Coding, Validation & Git Conventions

- **Cache-busting:** Whenever `styles.css`, `app.js`, or `data/site-data.js` changes, bump the `?v=YYYYMMDDx` query parameter in `index.html`.
- **Data store sync:** Always keep `data/site-data.json` and `data/site-data.js` strictly in sync (`python scripts/validate_catalog.py` verifies this).
- **Offline / Private files (never force-add to Git):** `*.pdf`, `*.pptx`, `*.doc`, `*.docx`, `lesson-sources/`, `cms.html`, `cms.css`, `cms.js`, `server.py`, `start_cms.bat`, `auth-config.php`, `exports/`, `__pycache__/`.
- **Git & Multi-Tool Hygiene:** Run `git status` before and after edits, keep `project_notes.md` current, and never edit files with two AI tools simultaneously.
- **Always Push to GitHub:** After completing and validating changes (`python scripts/validate_catalog.py`), always stage, commit, and push updates to the `origin` GitHub repository on `main`.
