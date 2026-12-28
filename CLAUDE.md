# CLAUDE.md — Python warm-up lab website (DSA SIIE)

Rules for TAs and AI agents who edit the website in `docs/`. Paths in this file start from `docs/` unless written otherwise.

**Scope:** this file covers `docs/` and this `CLAUDE.md` only. `2026/`, `Tutorials/` and `README.md` belong to the course teacher: change them only when the person who gave you the task asks.

## Overview

- The website lives in `docs/` and GitHub Pages serves it from this folder.
- 5 modules: Python warm-up labs, OOP, then arrays, before the Searching / Sorting labs.
- This repo is public. **The answer keys are not here** (TAs keep them elsewhere). Commit only files students may see.
- Everything in `docs/` (web pages, `labNN.md`, starter files, tests) is in English: short sentences, simple words. English is not the first language of many students.
- **Ask the person who gave you the task before every commit and push.** The teacher and other TAs share this repo.

## Lab problem rules

1. Every problem is a **function**: it takes values as parameters and `return`s the answer. No `input()`, and `print` is never the answer.
2. Per lab: `labNN.md` (problems) · one starter file per problem `labNN_p1.py` … `labNN_p7.py` (lab03 problem 7 has no starter file) · one `test_labNN.py` that loads each problem on its own (no file = `NO FILE` · broken file = `could not load` for that problem only). Run `python test_labNN.py` or `python test_labNN.py 3` with plain Python 3, no pytest.
3. 7 problems per lab (lab01 has 6): problems 1–2 also have a flowchart (a `.json` saved from the website + the function · the TA checks by having the student open the .json and run it · PNG optional) · problems 3–6: function only · lab03 problems 7 and 9 = timeit + matplotlib graphs checked by the TA (`*(check: by TA)*` in the heading · no test, not counted) · lab03 has 9 problems: 4 is skipped, 5–6 are challenges, 8 = `in_all_three` · lab04 has 10 problems (1–8 counted, 9–10 optional), all pure OOP (no stack / queue / hash table / linked list: those are taught in later sessions of the main course) · lab05 has 8 problems (1–6 counted, 7–8 optional), all functions on arrays, with no flowchart. Every counted problem counts the same: the Python step is done when they all pass (skipped, optional and TA-checked problems are not counted).
4. Every problem has 2 hint levels in `<details>`: idea → flowchart outline in words. No pseudo-code or other hint that gives the answer away.
5. Use only what has been taught: lab01 = function + if/else + `%` (no loops needed) · lab02 = loops + str/list/tuple/dict · lab03 = counting steps + Big-O (problems 1–6 have no graph to hand in · problem 7 is a graph shown to the TA) · lab04 = a class in every problem, using only list / tuple / dict inside (no rules like "do not use len()" that make students learn something new) · lab05 = lists used as arrays, with nested loops: no growing by doubling and no timing (the course's Lab 4), no searching, no sorting (later sessions). Only lab01–02 have flowcharts, and the Flowchart Lab holds only numbers / strings / bools, so lab02 problems 1–2 must use numbers or strings.
6. The website says **Module**, not week: Module 1 = if/else (first morning) · Module 2 = loops + collections (first afternoon) · Module 3 = matplotlib + Big-O · Module 4 = Basic OOP · Module 5 = Arrays (guide pages + lab05). In code: `modules` / `openModules` / `step.module`.
7. `lab01/` is the model. Make every new lab look like lab01.

## Look and feel

- Every page has one clearest thing to do. 3 card levels: must do = **"Your turn"** (`.card.turn` · when done it shows "✓ Solved" in green) · try it (Example / Explore) = `.card.plain` · read more = `<details class="more">`, folded.
- **4 box colours, one meaning each:** blue `--t-*` = must do / next step / current page · purple `--e-*` = example / how to use · amber `--w-*` = Watch out (`<div class="watch">`, 1–2 lines, never inside a paragraph) · green `--d-*` = done. Red is only for wrong answers / errors. Boxes have a white background and a 2px coloured border, no `border-left` stripe. Grey must stay visible against the page.
- The theme is in the Theme part of the CSS in `site.js` (it overrides colours on every page): page `#f8fafc` · white cards with a soft shadow and round corners · page heading white→light blue · code and output boxes white with a thin border · main button blue `#1d4ed8` · Next button green `#1f8a4c`.
- Fonts: IBM Plex Sans Thai Looped + IBM Plex Mono. Text in flowchart blocks uses Consolas, because the code measures block width with that font.
- Page heading: a 1–2 sentence lede + `goals: [...]` + progress bar. Examples use `steps: [...]` (short numbered steps) instead of long paragraphs.
- Sidebar 260px on every page. `scrollbar-gutter:stable` on `.side` and `html` stops content from jumping.
- Every code box gets syntax colours automatically (`Site.hlPy`). Add `data-nohl` to a `<pre>` that is not Python.
- **Reuse before you draw.** Before you add a button, an icon, a control bar or a box, look for one that is already on the website and use the same one. If it lives inside one page, move it to `site.js` and call it from both pages. Do not copy it and do not make a new look. Make a new one only when nothing fits.
- Shared parts in `site.js`: `Site.goals` · `Site.progress` / `Site.setProgress` · `Site.foldNav` · `Site.howTo` (how-to box: open the first time, folded after) · `Site.errorTip` (the 💡 line under an error). · `Site.runBar` / `Site.paintRunBar` / `Site.RUN_ICON` (Back · Run · Step · Reset · Speed) · `Site.download` (save a file).
- Look options in `site-config.js`: `sideCurrentModuleOnly` (left menu shows only this page's module · `false` = every module, folded) · `goalsStyle` (`"text"` / `"boxes"` / `"off"`) · `projectorMode` (`false` for now · the code stays in `Site.projector` but is not finished).
- You may change the look, but keep the taught content, the problems and the tests as they are.

## Main site: Roadmap and pages

- `index.html` = type the 8-digit student ID → Roadmap → Results page (`#results`). The ID is kept in `sessionStorage` because lab-room computers are shared. The "Not you?" button signs out. The ID is shown big in the left menu (and next to the Menu button when the menu is hidden), so TAs can read it when they check work. The footer of `index.html` names the people who made the site.
- `site-config.js`: the step order of each module · `requireId: true` · **`openModules`** = TAs unlock modules by changing this number and pushing before class (there is no unlock button on the site). Inside open modules students move freely; they cannot skip to a locked module. `endOfDayModules` = modules whose last page has the "Clear my work on this computer" button.
- The current values are in `site-config.js`. Module 5 (Arrays) is locked until its class: then set `openModules: 5` and `thisWeek: [5]`.
- Step kinds in a module: `lessons` (ids match `LESSONS` in `flowchart-web/index.html` + titles in `SITE_LESSON_TITLES`) · `flow` · `guides` (titles in `SITE_GUIDE_TITLES` match `PAGES` in `guide-web/index.html`) · `python`.
- The "I'm a teacher" button = the `teacher` profile, every module open (`Site.isTeacher()`). A module that is still locked for students shows "Students cannot open this yet" (`Site.lockedNote`).
- Pages load `site-config.js`, `lab-data.js` and `site.js` with `?v=YYYYMMDDx`. After you change any of them, change `?v=` in all four pages (`index.html`, `flowchart-web/`, `lab-web/`, `guide-web/`). GitHub Pages lets browsers cache files for 10 minutes, and a new page with an old `site.js` breaks.
- Progress is kept in `localStorage`, per student ID (`site:<id>:` · `fclab:<id>:` · the key list is at the top of `site.js`). There is no server. The real result is when the TA walks around and checks.
- **`lab-data.js` is built, never edit it by hand:** edit `labNN/labNN.md`, `labNN_pN.py` or `test_labNN.py`, then run `python tools/build_lab_data.py` in `docs/`. Under each `## Problem N` in `labNN.md` put `<!-- stars: 2.5 -->` (0–5, halves allowed) or the build fails. Labs have no due dates. Problems that measure speed (lab03 problems 5–6) add `· speed` at the end of the stars line. A problem students no longer need: end its heading with `*(skip: not needed)*`. It stays on the site, greyed out and not clickable, and is not counted (`Site.skipped`). An optional problem: end its heading with `*(optional)*` (purple label "Optional") or `*(challenge: optional)*` (label "Challenge"). It stays open and testable, and is not counted (`Site.challenge`). Put optional problems last. A problem with no test (`*(check: by TA)*`) keeps its place in `PROBLEMS` of `test_labNN.py` as `None`, so the numbers after it still match. Never renumber problems: saved work is stored by problem number, so a new problem gets the next free number. (One exception, 28 Dec 2026: lab04 problem 7 was removed, 10 became 7 and 11 became 10. `moveLab04` in `site.js` moves the saved work of each student once.) Lab Flowchart shows its problems as 1, 2, 3 … in list order (`Site.flowNo`).
- Problem figures: `labNN/fig_*.svg`. In `labNN.md` write `<img src="fig_x.svg" alt="..." width="300">`. The build embeds the SVG into `lab-data.js`. Colours use a `<style>` inside the file + dark mode. Start class names with a prefix unique to the figure (`fgq-` …), because embedded styles apply to the whole page.

## Flowchart Lab (`flowchart-web/index.html`)

- **One HTML file that opens from `file://` and works fully offline.** The only outside link is Google Fonts (offline it falls back to Segoe UI / Consolas). Add no other outside links.
- 8 lessons + Sandbox. Order in `LESSONS`: `lesson-1` Print · `lesson-2` variables · `lesson-mod` `%` · `lesson-3` if/else · `lesson-4` function · `lesson-5` while · `lesson-for` for · `lesson-6` problem to flowchart. Lesson numbers come from the order in the Roadmap (`Site.lessonNum`).
- Lessons order their cards PRIMM-style: predict before build. Script mode (`SC([...])`) for lessons 1–3 checks what is printed. Lesson 4 and later use functions.
- Flowcharts are structured: blocks stack vertically and are inserted with the + button on an arrow, so they always convert to Python exactly. The For block (`FOR(target, iter, body)`) takes `range(…)` with 1–3 values, or a string.
- Python is always shown in lessons and folded in the Sandbox, because students must practise converting on their own. `#sandbox/new/<fn>/<p1,p2>` opens the Sandbox with an empty flowchart for that function.
- Run buttons look like a video player, icons only (name in the tooltip + `aria-label`): Back · Run/Pause · Step + a separate Reset · "Check my flowchart" green with ✓ · "Start over" red with a bin icon, asks first (`askConfirm` · Cancel is the default).
- Every page is 860px wide (`--page-w`). The chart frame grows with the chart, no scrollbar. The Variables table is always visible.
- Lab Flowchart: `#lab/labNN` = problem list · `#lab/labNN/pN` = problem page, styled like the Python Lab problem page · problem sheet on the left, chart on the right + the "Checklist: before you hand in" box (correct def name → all tests pass → Save .json). Two columns at ≥ 1100px.
- A problem is done when the chart runs and gives the right answer for every test value from `test_labNN.py` (the chart's shape is not checked) + Save .json. The .json stores the owner's student ID. Opening an unusable .json shows a popup with "OK, I understand".

## Python guide (`guide-web/index.html`)

- An interactive guide for practice, not a place to check lab work.
- Module 1: `py-setup` (install Python · IDLE · watch out for `.py.txt`) · Module 2: `py-strings` `py-lists` `py-tuples` `py-dicts` `py-functions` · Module 3: `py-plots` `py-steps` `py-bigo` `py-timeit` · Module 4: `py-classes` `py-classattr` `py-methods` `py-strrepr` `py-objlists` `py-inherit` `py-abc` · Module 5: `py-array` `py-arrayops` `py-dynarray` (Lab 04 on this website is OOP only. Lab 05 is practice on moving items in an array. Students also do the course's Lab 4 notebook, so the array pages and Lab 05 have no `append()` code, no measured times and no "grow by a fixed size" result; the idea of amortized O(1) is taught here). No pages on stack · queue · hash table · linked list · binary search: they belong to later sessions.
- Blocks on a page: `text` · `explore` · `run` · `try` (checked with `checks: [[call, expected]]` · several statements separated by `; `, the last one is the checked value) · `quiz`.
- `run` with `steps: true` (every Run box of Module 4 and the OOP Sandbox) shows the step view, with the same buttons as the flowcharts (`Site.runBar`). The code runs once with `sys.settrace` (`_tr_start` / `_tr_end` in the worker), every line is recorded, and `stepView` walks through the record: each class is a factory with a dashed mold inside (the places `__init__` fills, from `_tr_mold`), the values of the call take those places, and the box comes out solid with its name on it. One short text per step (`story`). Objects are followed with weak references, so a box leaves the picture only when Python really drops it. At most 300 steps are shown; the code still runs to the end.
- Step view layout: the code on top, then the picture and the output side by side. The OOP Sandbox passes `frame` to `codeBox` and has the shape of a lab page, but 50/50: a `.sheet` with the picture on the left, numbered `.lstep` boxes (code, output) on the right. `.sheet`, `.box` and `.lstep` are shared in `site.js`. On phones everything is one column with the picture first. No code or picture box scrolls inside: each box is as tall as its content, and the run buttons stay at the top of the window. When a method returns text joined with `+`, the step view shows each piece and then the whole text (`_tr_returns`, `_tr_join`). It only reads names and values in the box, so student code never runs twice.
- `#py-sandbox` is the OOP Sandbox, the partner of the Flowchart Sandbox: students write their own classes and watch them in the step view. Save .py / Open .py / New use the same toolbar (`.sb-tools`) and `Site.download`. Not a step, open in every module. The code is kept in the browser. The left menu links it under the Flowchart Sandbox (`site.js` `sideNav` and the menu in `flowchart-web`).
- Runs on Pyodide in a worker (5-second timeout · `input()` does not work) and needs the internet. matplotlib loads on first import in 10–20 seconds, not counted in the time limit.

## Python Lab (`lab-web/index.html`)

- Students read the problem, upload `labNN_pN.py` for that problem, and the site runs the same `test_labNN.py` in the browser (Pyodide). Needs the internet and a web server, not `file://`.
- Edit `lab-web/index.html` directly. Problem data comes from `lab-data.js`.
- Uploading runs that problem's tests at once. Files are not blocked by name: any text file runs, and a yellow note (`uploadNotes()`) appears if the function / class name, the number of parameters, or the file name looks wrong (`.py.txt` · another problem's file).
- Test results give the case count `PASS (13/13 cases)` / `FAIL (8/13 cases pass)` + a `cases: ..xx..x` line. `parseOutput()` reads this format, so keep it when you edit `test_labNN.py`.
- Problem page has two columns: problem on the left · 400px on the right = "How this page works" + steps ① Get the starter file ② Upload ③ Run. Pick a problem from the chip bar (All problems · 1 · 2 …).
- Starter files hold only the function + docstring: no `pass`, no other code.
- The "Draw it first?" box links to the Sandbox. It shows when the lab has a Flowchart, for problem 3 and up, and when test values are numbers / strings.
- The "Run all tests" button and the in-page code editor are hidden (`#runall` `hidden` · `SHOW_EDITOR = false`).
- lab04: a case in `test_lab04.py` = `(class args, [(method, args, expected)])` · args `None` = read an attribute · `ANY` = value not checked · `New("Book", "Dune", 1965)` = an object made from the student's own class (as the case's class args, or inside method args) · `name="b"` keeps it so a step `"b.available"` can look at it again · `STR("6/8")` = must return an object (not a string) that prints as this · steps `CANNOT` = the class must be abstract. Lab 04 uses `.py` files only: `NO_NOTEBOOK` in `build_lab_data.py` hides the Colab notebook, and `lab04.ipynb` is not linked from the website.

## Check after editing

- Open locally: `python -m http.server` in `docs/`, then go to `http://localhost:8000/`.
- At 1280px and 375px: a correct answer gets full marks · an empty starter file gets NOT DONE · a syntax error · `while True` shows TIMEOUT and the page does not freeze · `input()` shows a warning · the Results page matches the results · locked modules show the lock page · no console errors · no horizontal scroll on mobile.
- Problem pages contain neither "due" nor "undefined".
- `git status` shows no answer-key files.
