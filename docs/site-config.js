// ===================================================================
// Site settings. TAs edit this file, then push.
//
// requireId: true  = students type their 8-digit ID first (the ID page).
//            false = no ID page. Everyone uses one shared "guest" profile.
//                    Use this for a demo only. Teachers use the "I'm a teacher" button on the ID page
//                    (no ID, modules open up to teacherUpTo), so students can type their ID as normal.
// show (one per module, in the list below): choose what students see. Change the word, then push.
//            "open"   = students can open it.
//            "locked" = grey on the Roadmap, with a lock. Students cannot open it.
//            "hidden" = students do not see it at all.
//            Every module is separate: you can open Module 7 and keep Module 6 locked or hidden.
//            Teacher mode shows every module, and opens them up to teacherUpTo (below).
// thisWeek:  the modules of the next class. The Roadmap draws one "This week" box around them.
//            Change it together with show: [1, 2] for day 1, [4] for the OOP class, [5] for the class on arrays. [] = no box.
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
  "py-linsearch": "Linear search", "py-binsearch": "Binary search", "py-searchsteps": "How many steps?",
  "py-hashing": "What is hashing?", "py-probing": "Collisions and linear probing", "py-chaining": "Chaining", "py-dictset": "dict and set",
  "py-swap": "Compare and swap", "py-bubble": "Bubble sort", "py-selection": "Selection sort", "py-insertion": "Insertion sort", "py-recursion": "A function that calls itself", "py-merge": "Merge sort", "py-whichsort": "Which one is faster?",
  "py-getset": "Getters and setters", "py-nodes": "Nodes and arrows", "py-walk": "Walk through a list", "py-llinsert": "Insert a node", "py-lldelete": "Delete a node", "py-arrayorlist": "Array or linked list?", "py-doubly": "Two arrows, or a circle",
  "py-stack": "What is a stack?", "py-stacklist": "A stack in Python", "py-stackuse": "When a stack helps",
  "py-queue": "What is a queue?", "py-ring": "A queue in a ring", "py-queueuse": "A queue in Python",
  "py-treewords": "The words for trees", "py-treenodes": "A tree in Python", "py-traverse": "Visit every node", "py-levels": "Level by level",
  "py-bst": "A tree with an order", "py-bstinsert": "Insert", "py-bstdelete": "Delete", "py-bstspeed": "How fast is it?",
  "py-graph": "What is a graph?", "py-bfs": "Breadth-first search (BFS)", "py-dfs": "Depth-first search (DFS)", "py-dijkstra": "Dijkstra: the shortest way",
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
  // (Modules 1-2 are taught on one day, Modules 4 to 14 each end another day).
  endOfDayModules: [2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14],
  // Teacher mode can open Modules 1 to this number. The later ones are grey, with a lock. 14 = every module.
  teacherUpTo: 5,
  thisWeek: [4], // one "This week" box on the Roadmap around these modules
  modules: [
    {
      n: 1, title: "if / else", show: "open",
      steps: [
        { kind: "lessons", lessons: ["lesson-1", "lesson-2", "lesson-mod", "lesson-3", "lesson-4"] },
        { kind: "flow", lab: "lab01", problems: [1, 2] },
        { kind: "guides", pages: ["py-setup"] }, // install Python, open / save / upload a .py file
        { kind: "python", lab: "lab01" },
      ],
    },
    {
      n: 2, title: "Loops", show: "open",
      steps: [
        { kind: "lessons", lessons: ["lesson-5", "lesson-for", "lesson-6"] },
        { kind: "flow", lab: "lab02", problems: [1, 2, 7] }, // 2 is skipped (see lab02.md)
        { kind: "guides", pages: ["py-strings", "py-lists", "py-tuples", "py-dicts", "py-functions"] },
        { kind: "python", lab: "lab02" },
      ],
    },
    {
      n: 3, title: "matplotlib + Big-O", show: "open",
      steps: [
        { kind: "guides", pages: ["py-plots", "py-steps", "py-bigo", "py-timeit"] },
        // Lab 03 is not used this year. To show it again, add back: { kind: "python", lab: "lab03" },
      ],
    },
    {
      n: 4, title: "Basic OOP", show: "open",
      flowSandbox: false, // no "Flowchart Sandbox" link in the menu of this module
      steps: [
        { kind: "guides", pages: ["py-classes", "py-classattr", "py-methods", "py-strrepr", "py-objlists", "py-inherit", "py-abc"] },
        { kind: "python", lab: "lab04" },
      ],
    },
    {
      n: 5, title: "Arrays", show: "hidden", // Lab 05 is practice. Students also do the course's Lab 4 notebook (linked on the last guide page)
      flowSandbox: false,
      steps: [
        { kind: "guides", pages: ["py-array", "py-arrayops", "py-dynarray"] },
        { kind: "python", lab: "lab05" },
      ],
    },
    {
      n: 6, title: "Binary Search", show: "hidden", // Lab 06 is practice. Students also do the course's Lab 5 notebook (linked on the last guide page)
      flowSandbox: false,
      steps: [
        { kind: "guides", pages: ["py-linsearch", "py-binsearch", "py-searchsteps"] },
        { kind: "python", lab: "lab06" },
      ],
    },
    {
      n: 7, title: "Hash Tables", show: "hidden", // Lab 07 is practice. Students also do the second half of the course's Lab 5 notebook (linked on the last guide page)
      flowSandbox: false,
      steps: [
        { kind: "guides", pages: ["py-hashing", "py-probing", "py-chaining", "py-dictset"] },
        { kind: "python", lab: "lab07" },
      ],
    },
    {
      n: 8, title: "Sorting", show: "hidden", // Lab 08 is practice. Students also do the course's Lab 6 notebook (linked on the last guide page)
      flowSandbox: false,
      steps: [
        { kind: "guides", pages: ["py-swap", "py-bubble", "py-selection", "py-insertion", "py-recursion", "py-merge", "py-whichsort"] },
        { kind: "python", lab: "lab08" },
      ],
    },
    {
      n: 9, title: "Linked Lists", show: "hidden", // Lab 09 is practice. Students also do the course's Lab 7 notebook (linked on the last guide page)
      flowSandbox: false,
      steps: [
        { kind: "guides", pages: ["py-getset", "py-nodes", "py-walk", "py-llinsert", "py-lldelete", "py-arrayorlist", "py-doubly"] },
        { kind: "python", lab: "lab09" },
      ],
    },
    {
      n: 10, title: "Stacks", show: "hidden", // Lab 10 is practice. Students also do the course's Lab 8 notebook, parts 8-1 to 8-4 (linked on the last guide page)
      flowSandbox: false,
      steps: [
        { kind: "guides", pages: ["py-stack", "py-stacklist", "py-stackuse"] },
        { kind: "python", lab: "lab10" },
      ],
    },
    {
      n: 11, title: "Queues", show: "hidden", // Lab 11 is practice. Students also do the course's Lab 8 notebook, parts 8-5 to 8-7 (linked on the last guide page)
      flowSandbox: false,
      steps: [
        { kind: "guides", pages: ["py-queue", "py-ring", "py-queueuse"] },
        { kind: "python", lab: "lab11" },
      ],
    },
    {
      n: 12, title: "Trees", show: "hidden", // Lab 12 is practice. Students also do the course's Lab 9 notebook (linked on the last guide page)
      flowSandbox: false,
      steps: [
        { kind: "guides", pages: ["py-treewords", "py-treenodes", "py-traverse", "py-levels"] },
        { kind: "python", lab: "lab12" },
      ],
    },
    {
      n: 13, title: "Binary Search Trees", show: "hidden", // Lab 13 is practice. Students also do the course's Lab 10 notebook (linked on the last guide page)
      flowSandbox: false,
      steps: [
        { kind: "guides", pages: ["py-bst", "py-bstinsert", "py-bstdelete", "py-bstspeed"] },
        { kind: "python", lab: "lab13" },
      ],
    },
    {
      n: 14, title: "Graphs", show: "hidden", // Lab 14 is practice. Students also do the course's Lab 11 notebook (linked on the last guide page)
      flowSandbox: false,
      steps: [
        { kind: "guides", pages: ["py-graph", "py-bfs", "py-dfs", "py-dijkstra"] },
        { kind: "python", lab: "lab14" },
      ],
    },
  ],
};
