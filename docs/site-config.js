// ===================================================================
// Site settings. TAs edit this file, then push.
//
// requireId: true  = students type their 8-digit ID first (the ID page).
//            false = no ID page. Everyone uses one shared "guest" profile.
//                    Use this for a demo only. Teachers use the "I'm a teacher" button on the ID page
//                    (no ID, every module open), so students can type their ID as normal.
// openModules: how many modules students can open. Before each class,
//            change the number (1 -> 2 -> 3 -> 4 -> 5) and push.
// thisWeek:  the modules of the next class. The Roadmap draws one "This week" box around them.
//            Change it together with openModules: [1, 2] for day 1, [4] for the OOP class, [5] for the class on arrays. [] = no box.
// showResults: false = no Results button or links (the page still opens at index.html#results).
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
  "py-setup": "Set up Python", "py-strings": "Strings", "py-lists": "Lists", "py-tuples": "Tuples", "py-dicts": "Dictionaries", "py-functions": "More about functions",
  "py-plots": "Drawing graphs with matplotlib", "py-steps": "Counting steps", "py-bigo": "Big-O", "py-timeit": "Measuring time with timeit",
  "py-classes": "Classes and objects", "py-classattr": "Class attributes", "py-methods": "Methods", "py-strrepr": "__str__ and __repr__",
  "py-objlists": "Objects that hold a list", "py-inherit": "Inheritance (short)", "py-abc": "Abstract base classes",
  "py-array": "What is an array?", "py-arrayops": "Insert and remove", "py-dynarray": "How append grows",

};
window.SITE_CONFIG = {
  // Projector mode (the "Projector mode" button in the menu). false = hidden for now; the code is kept. Set true to bring it back.
  projectorMode: false,
  // The Results button and links (index.html#results). false = hidden for now; the page still opens from its URL.
  showResults: false,
  // Left menu: true = show only the module of this page (less to read). false = the old look: every module in the menu, the others folded.
  sideCurrentModuleOnly: true,
  // The "You will: 1 2 3" row under each page title. "text" = one quiet line (not like buttons) · "boxes" = the old three white cards · "off" = hide it.
  goalsStyle: "text",
  requireId: true,
  // Modules that end a class day. On the last page of these modules the student sees "Clear my work on this computer"
  // (Modules 1-2 are taught on one day, Module 4 and Module 5 each end another day).
  endOfDayModules: [2, 4, 5],
  openModules: 4, // Modules 1-4 (Labs 01-04). Module 5 (Arrays) opens before its class: change to 5, and thisWeek to [5]
  thisWeek: [4], // one "This week" box on the Roadmap around these modules
  modules: [
    {
      n: 1, title: "if / else",
      steps: [
        { kind: "lessons", lessons: ["lesson-1", "lesson-2", "lesson-mod", "lesson-3", "lesson-4"] },
        { kind: "flow", lab: "lab01", problems: [1, 2] },
        { kind: "guides", pages: ["py-setup"] }, // install Python, open / save / upload a .py file
        { kind: "python", lab: "lab01" },
      ],
    },
    {
      n: 2, title: "Loops",
      steps: [
        { kind: "lessons", lessons: ["lesson-5", "lesson-for", "lesson-6"] },
        { kind: "flow", lab: "lab02", problems: [1, 2, 7] }, // 2 is skipped (see lab02.md)
        { kind: "guides", pages: ["py-strings", "py-lists", "py-tuples", "py-dicts", "py-functions"] },
        { kind: "python", lab: "lab02" },
      ],
    },
    {
      n: 3, title: "matplotlib + Big-O",
      steps: [
        { kind: "guides", pages: ["py-plots", "py-steps", "py-bigo", "py-timeit"] },
        // Lab 03 is not used this year. To show it again, add back: { kind: "python", lab: "lab03" },
      ],
    },
    {
      n: 4, title: "Basic OOP",
      flowSandbox: false, // no "Flowchart Sandbox" link in the menu of this module
      steps: [
        { kind: "guides", pages: ["py-classes", "py-classattr", "py-methods", "py-strrepr", "py-objlists", "py-inherit", "py-abc"] },
        { kind: "python", lab: "lab04" },
      ],
    },
    {
      n: 5, title: "Arrays", // Lab 05 is practice. Students also do the course's Lab 4 notebook (linked on the last guide page)
      flowSandbox: false,
      steps: [
        { kind: "guides", pages: ["py-array", "py-arrayops", "py-dynarray"] },
        { kind: "python", lab: "lab05" },
      ],
    },
  ],
};
