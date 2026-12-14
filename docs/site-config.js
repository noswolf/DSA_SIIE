// ===================================================================
// Site settings. TAs edit this file, then push.
//
// requireId: true  = students type their 8-digit ID first (the ID page).
//            false = no ID page. Everyone uses one shared "guest" profile.
//                    Use this for a demo; set true again before real classes.
// openModules: how many modules students can open. Before each class,
//            change the number (1 -> 2 -> 3 -> 4) and push.
// modules:     the order students walk through. Do not change it during
//            the semester unless you also tell the students.
//
// Step kinds:
//   lessons  Flowchart Lab lessons (ids from flowchart-web/index.html)
//   flow     Lab Flowchart: draw problems in the Sandbox, checked with
//            the test cases of labNN (problems = which ones)
//   guides   Python guide pages (guide-web): read, run the examples, do the small exercises
//   python   Python Lab: write labNN_p1.py ... (one file per problem) and run the tests in the browser
// ===================================================================
// Lesson titles for the menu on pages that do not hold the lessons (Python Lab).
// Keep in sync with LESSONS in flowchart-web/index.html (that page uses its own titles).
window.SITE_LESSON_TITLES = {
  "lesson-1": "What is a flowchart?", "lesson-2": "Variables and operators", "lesson-mod": "The remainder operator %", "lesson-3": "Decisions: if / else",
  "lesson-4": "Functions: input → output", "lesson-5": "Loops: while", "lesson-for": "Loops: for", "lesson-6": "From problem to flowchart",
};
// Titles of the Python guide pages (guide-web/index.html). Keep in sync with PAGES in that file.
window.SITE_GUIDE_TITLES = {
  "py-strings": "Strings", "py-lists": "Lists", "py-tuples": "Tuples", "py-dicts": "Dictionaries", "py-functions": "More about functions",
};
window.SITE_CONFIG = {
  requireId: false,
  openModules: 2, // published copy: only Modules 1-2 (Labs 01-02)
  modules: [
    {
      n: 1, title: "if / else",
      steps: [
        { kind: "lessons", lessons: ["lesson-1", "lesson-2", "lesson-mod", "lesson-3", "lesson-4"] },
        { kind: "flow", lab: "lab01", problems: [1, 2] },
        { kind: "python", lab: "lab01" },
      ],
    },
    {
      n: 2, title: "Loops",
      steps: [
        { kind: "lessons", lessons: ["lesson-5", "lesson-for", "lesson-6"] },
        { kind: "flow", lab: "lab02", problems: [1, 2] },
        { kind: "guides", pages: ["py-strings", "py-lists", "py-tuples", "py-dicts", "py-functions"] },
        { kind: "python", lab: "lab02" },
      ],
    },
  ],
};
