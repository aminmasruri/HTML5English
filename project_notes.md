# MyInspiraNotes English & Exam Prep — Project Notes & Handoff Summary

**Project Location:** `C:\Users\aminm\OneDrive\MyProjects\HTML5English`

---

## Current handoff

- 2026-12-21 · Antigravity · **Idle**
- Added modular lesson **Testing Point 1: Subjects & Verbs** (`lessons/toefl-itp/structure/sentence-structure/core-clauses/toefl-itp-tp1-subjects-and-verbs/`) from `lesson-sources/1_subjectverb.doc` (7 slides: 4 valid subject structures, prepositional phrase & appositive traps, complete verbs vs. present/past participles, one-clause rule, custom Exercise 1 Subject/Verb Spotter Lab, Exercise 2 clause-completeness sorter + flashcards, and 12-question TOEFL ITP Structure & Written Expression exam drill). Synced `data/site-data.json` ↔ `data/site-data.js`, bumped `?v=20261221b` in `index.html`, and passed `python scripts/validate_catalog.py`.
- Bootstrapped the standalone **MyInspiraNotes English & Exam Prep** repository from the `HTML5Presentation` modular v2 shell.
- Configured all **6 Exam Preparation & Teacher English programs** across `index.html`, `app.js` (`STORAGE_KEY = 'myin_english_cms_data_v1'`), `data/site-data.json`, `data/site-data.js`, `cms.html`, `cms.js`, and `server.py`:
  1. **TOEFL ITP** (Listening Comprehension, Structure & Written Expression, Reading Comprehension)
  2. **TOEFL iBT** (Reading, Listening, Speaking, Writing)
  3. **IELTS** (IELTS Academic, IELTS General Training)
  4. **SAT English** (Digital SAT Reading & Writing: Craft & Structure, Information & Ideas, Standard English Conventions, Expression of Ideas)
  5. **SAT Maths** (Digital SAT Math: Algebra, Advanced Math, Problem-Solving & Data Analysis, Geometry & Trigonometry)
  6. **English for Teachers** (Classroom English & EMI, Professional Development)
- Added `scripts/validate_catalog.py` to validate catalog sync (`site-data.json` ↔ `site-data.js`) and modular package integrity.
- Built 1 flagship starter lesson: **Subject–Verb Agreement Traps** (`lessons/toefl-itp/structure/sentence-structure/core-clauses/toefl-itp-subject-verb-agreement/`).
- Initialized Git repository on `main` and verified in headless Chrome (`1366×820` and `360px`). No blockers. Await the next request.

---

## Daily Workflow

1. **Start Local Server & CMS Studio:**
   ```bat
   :: Double-click start_cms.bat, or run:
   python server.py
   ```
   - Presentation: `http://localhost:8080/index.html`
   - CMS Studio: `http://localhost:8080/cms.html`

2. **Validate Catalog Before Committing:**
   ```bat
   python scripts/validate_catalog.py
   ```

3. **Export SCORM 1.2 for Moodle:**
   ```bat
   python scripts/export_scorm.py --lesson toefl-itp-subject-verb-agreement
   ```
