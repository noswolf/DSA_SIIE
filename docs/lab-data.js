// Built by tools/build_lab_data.py from lab*/ - do not edit by hand.
window.LAB_DATA = {
 "labs": {
  "lab01": {
   "id": "lab01",
   "title": "Lab 01 — Functions and if / else",
   "intro": "<p><b>Goal:<\/b> turn a problem into a flowchart, then turn the flowchart into a Python function.<\/p>\n<p>You will <b>not<\/b> use <code>input()<\/code> in this lab. Each problem is a <b>function<\/b>. It gets its values from its <b>parameters<\/b> and gives the answer back with <b><code>return<\/code><\/b>. A test file calls your functions and checks the answers.<\/p>\n<blockquote><p>New to flowcharts? Read lessons 1–5 in the <b>Flowchart Lab<\/b> website first (<code>flowchart-web/index.html<\/code>). Lesson 8 shows what to do when you are stuck.<\/p><\/blockquote>\n<h2>How to work<\/h2>\n<ol><li>Read the problem. Write down the <b>inputs<\/b> (parameters) and the <b>output<\/b> (what you return).<\/li><li>Work out 2–3 examples by hand.<\/li><li>Draw the flowchart in the <b>Sandbox<\/b> of the Flowchart Lab website. Run it with the examples.<\/li><li>Translate the flowchart into Python, one block at a time. Each problem has its own file: <code>lab01_p1.py<\/code> for problem 1, <code>lab01_p2.py<\/code> for problem 2, and so on.<\/li><li><p>Run the tests. <b>On the website:<\/b> open <b>Lab 01 · Python<\/b> on the Roadmap, open a problem, upload your file and press <b>Run problem N<\/b>. <b>On your computer:<\/b> put your files in the same folder as <code>test_lab01.py<\/code>, then run:<\/p>\n<pre><code>python test_lab01.py        # all problems you have files for\npython test_lab01.py 2      # only problem 2<\/code><\/pre><\/li><li>Read every <code>FAIL<\/code> line. It shows the call, the expected answer and your answer. Fix and run again.<\/li><\/ol>\n<h3>Rules<\/h3>\n<ul><li>No <code>input()<\/code>. No <code>print()<\/code> for the answer — use <code>return<\/code>.<\/li><li>No loops (<code>for<\/code>, <code>while<\/code>). <code>if<\/code> / <code>elif<\/code> / <code>else<\/code> is enough for every problem here.<\/li><li>Do not edit <code>test_lab01.py<\/code>.<\/li><\/ul>\n<h3>What to submit<\/h3>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Problem<\/th><th>Submit<\/th><\/tr><\/thead><tbody><tr><td>1, 2<\/td><td>Your flowchart as a <b><code>.json<\/code> file<\/b> (<b>Save .json<\/b> on the website) <b>and<\/b> <code>lab01_p1.py<\/code>, <code>lab01_p2.py<\/code>. Your TA will ask you to open the <code>.json<\/code> and run it live. A PNG picture is optional.<\/td><\/tr><tr><td>3, 4, 5, 6<\/td><td><code>lab01_p3.py<\/code>, <code>lab01_p4.py<\/code>, <code>lab01_p5.py<\/code>, <code>lab01_p6.py<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<p>The website names the files <code>p1_&lt;studentID&gt;.json<\/code> and <code>p2_&lt;studentID&gt;.json<\/code>.<\/p>",
   "problems": [
    {
     "num": 1,
     "title": "Letter Grade",
     "when": "",
     "stars": 1.0,
     "speed": false,
     "ta": false,
     "fn": "grade",
     "params": [
      "score"
     ],
     "html": "<p>Your teacher gives a score from 0 to 100. Turn it into a letter grade.<\/p>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Score<\/th><th>Grade<\/th><\/tr><\/thead><tbody><tr><td>80 – 100<\/td><td><code>\"A\"<\/code><\/td><\/tr><tr><td>75 – less than 80<\/td><td><code>\"B+\"<\/code><\/td><\/tr><tr><td>70 – less than 75<\/td><td><code>\"B\"<\/code><\/td><\/tr><tr><td>65 – less than 70<\/td><td><code>\"C+\"<\/code><\/td><\/tr><tr><td>60 – less than 65<\/td><td><code>\"C\"<\/code><\/td><\/tr><tr><td>55 – less than 60<\/td><td><code>\"D+\"<\/code><\/td><\/tr><tr><td>50 – less than 55<\/td><td><code>\"D\"<\/code><\/td><\/tr><tr><td>less than 50<\/td><td><code>\"F\"<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<p>A score below 0 or above 100 is a mistake. Return <code>\"ERR\"<\/code>.<\/p>\n<pre><code class=\"lang-python\">def grade(score):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>grade(85)<\/code><\/td><td><code>\"A\"<\/code><\/td><\/tr><tr><td><code>grade(79.5)<\/code><\/td><td><code>\"B+\"<\/code><\/td><\/tr><tr><td><code>grade(50)<\/code><\/td><td><code>\"D\"<\/code><\/td><\/tr><tr><td><code>grade(120)<\/code><\/td><td><code>\"ERR\"<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<p><b>Note:<\/b> the score can be a decimal number such as <code>79.5<\/code>.<\/p>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>You only need to ask \"is the score at least ...?\" from the top grade down. The first \"yes\" is the answer.<\/p>\n<\/details>\n<details><summary>Hint 2 — the flowchart<\/summary>\n<p>First check whether the score is outside 0–100. Then ask about the grades from the top grade down. The first True answer gives the grade, and the last False is the lowest grade.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "100"
       ],
       "expect": "'A'"
      },
      {
       "args": [
        "80"
       ],
       "expect": "'A'"
      },
      {
       "args": [
        "79.5"
       ],
       "expect": "'B+'"
      },
      {
       "args": [
        "75"
       ],
       "expect": "'B+'"
      },
      {
       "args": [
        "74"
       ],
       "expect": "'B'"
      },
      {
       "args": [
        "65"
       ],
       "expect": "'C+'"
      },
      {
       "args": [
        "60"
       ],
       "expect": "'C'"
      },
      {
       "args": [
        "55"
       ],
       "expect": "'D+'"
      },
      {
       "args": [
        "50"
       ],
       "expect": "'D'"
      },
      {
       "args": [
        "49.9"
       ],
       "expect": "'F'"
      },
      {
       "args": [
        "0"
       ],
       "expect": "'F'"
      },
      {
       "args": [
        "-1"
       ],
       "expect": "'ERR'"
      },
      {
       "args": [
        "101"
       ],
       "expect": "'ERR'"
      }
     ]
    },
    {
     "num": 2,
     "title": "Quadrant",
     "when": "",
     "stars": 1.5,
     "speed": false,
     "ta": false,
     "fn": "quadrant",
     "params": [
      "x",
      "y"
     ],
     "html": "<p>A point <code>(x, y)<\/code> is on a graph. Tell where it is.<\/p>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Where<\/th><th>Return<\/th><\/tr><\/thead><tbody><tr><td>x &gt; 0 and y &gt; 0<\/td><td><code>\"Q1\"<\/code><\/td><\/tr><tr><td>x &lt; 0 and y &gt; 0<\/td><td><code>\"Q2\"<\/code><\/td><\/tr><tr><td>x &lt; 0 and y &lt; 0<\/td><td><code>\"Q3\"<\/code><\/td><\/tr><tr><td>x &gt; 0 and y &lt; 0<\/td><td><code>\"Q4\"<\/code><\/td><\/tr><tr><td>on the x-axis (y is 0), not the origin<\/td><td><code>\"X\"<\/code><\/td><\/tr><tr><td>on the y-axis (x is 0), not the origin<\/td><td><code>\"Y\"<\/code><\/td><\/tr><tr><td>the origin (0, 0)<\/td><td><code>\"O\"<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<div class=\"figs\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 320\" width=\"420\" role=\"img\" aria-label=\"A graph with the x-axis and the y-axis. Top right is Q1, top left is Q2, bottom left is Q3, bottom right is Q4. The point (3, 4) is in Q1. The point (-3, -4) is in Q3. The point (5, 0) is on the x-axis. The point (0, 3) is on the y-axis. The point (0, 0) is the origin.\"> <style> .fgq-t{font-family:\"IBM Plex Sans\",\"Segoe UI\",Arial,sans-serif;fill:#0f172a} .fgq-m{font-family:\"IBM Plex Mono\",Consolas,monospace;font-size:12.5px;fill:#334155} .fgq-q{font-size:20px;font-weight:700;fill:#1d4ed8} .fgq-grid{stroke:#e2e8f0;stroke-width:1} .fgq-ax{stroke:#334155;stroke-width:2;fill:none} .fgq-axf{fill:#334155} .fgq-a{fill:#eff6ff}.fgq-b{fill:#f5f3ff} .fgq-pt{fill:#7c3aed;stroke:#fff;stroke-width:2} .fgq-o{fill:#dc6803;stroke:#fff;stroke-width:2} @media (prefers-color-scheme: dark){ .fgq-t{fill:#e2e8f0}.fgq-m{fill:#cbd5e1}.fgq-q{fill:#93c5fd} .fgq-grid{stroke:#283041}.fgq-ax{stroke:#cbd5e1}.fgq-axf{fill:#cbd5e1} .fgq-a{fill:#16213a}.fgq-b{fill:#1f1a35} .fgq-pt{fill:#c084fc;stroke:#0f1115}.fgq-o{fill:#f59e0b;stroke:#0f1115} } <\/style> <rect class=\"fgq-a\" x=\"210\" y=\"33\" width=\"154\" height=\"132\"/> <rect class=\"fgq-b\" x=\"56\" y=\"33\" width=\"154\" height=\"132\"/> <rect class=\"fgq-a\" x=\"56\" y=\"165\" width=\"154\" height=\"132\"/> <rect class=\"fgq-b\" x=\"210\" y=\"165\" width=\"154\" height=\"132\"/> <g class=\"fgq-grid\"> <path d=\"M56 33V297M78 33V297M100 33V297M122 33V297M144 33V297M166 33V297M188 33V297M232 33V297M254 33V297M276 33V297M298 33V297M320 33V297M342 33V297M364 33V297\"/> <path d=\"M56 33H364M56 55H364M56 77H364M56 99H364M56 121H364M56 143H364M56 187H364M56 209H364M56 231H364M56 253H364M56 275H364M56 297H364\"/> <\/g> <path class=\"fgq-ax\" d=\"M40 165H382M210 310V20\"/> <path class=\"fgq-axf\" d=\"M392 165l-11-5v10zM210 10l-5 11h10z\"/> <text class=\"fgq-t\" x=\"398\" y=\"186\" font-size=\"15\" font-style=\"italic\">x<\/text> <text class=\"fgq-t\" x=\"220\" y=\"20\" font-size=\"15\" font-style=\"italic\">y<\/text> <text class=\"fgq-t fgq-q\" x=\"356\" y=\"50\" text-anchor=\"end\">Q1<\/text> <text class=\"fgq-m\" x=\"356\" y=\"66\" text-anchor=\"end\">x &gt; 0, y &gt; 0<\/text> <text class=\"fgq-t fgq-q\" x=\"64\" y=\"50\">Q2<\/text> <text class=\"fgq-m\" x=\"64\" y=\"66\">x &lt; 0, y &gt; 0<\/text> <text class=\"fgq-t fgq-q\" x=\"68\" y=\"268\">Q3<\/text> <text class=\"fgq-m\" x=\"68\" y=\"286\">x &lt; 0, y &lt; 0<\/text> <text class=\"fgq-t fgq-q\" x=\"352\" y=\"268\" text-anchor=\"end\">Q4<\/text> <text class=\"fgq-m\" x=\"352\" y=\"286\" text-anchor=\"end\">x &gt; 0, y &lt; 0<\/text> <circle class=\"fgq-pt\" cx=\"276\" cy=\"77\" r=\"6\"/> <text class=\"fgq-m\" x=\"284\" y=\"104\">(3, 4) → Q1<\/text> <circle class=\"fgq-pt\" cx=\"144\" cy=\"253\" r=\"6\"/> <text class=\"fgq-m\" x=\"136\" y=\"238\" text-anchor=\"end\">(−3, −4) → Q3<\/text> <circle class=\"fgq-o\" cx=\"320\" cy=\"165\" r=\"6\"/> <text class=\"fgq-m\" x=\"320\" y=\"152\" text-anchor=\"middle\">(5, 0) → X<\/text> <circle class=\"fgq-o\" cx=\"210\" cy=\"99\" r=\"6\"/> <text class=\"fgq-m\" x=\"200\" y=\"103\" text-anchor=\"end\">(0, 3) → Y<\/text> <circle class=\"fgq-o\" cx=\"210\" cy=\"165\" r=\"6\"/> <text class=\"fgq-m\" x=\"202\" y=\"186\" text-anchor=\"end\">(0, 0) → O<\/text> <\/svg><\/div>\n<pre><code class=\"lang-python\">def quadrant(x, y):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>quadrant(3, 4)<\/code><\/td><td><code>\"Q1\"<\/code><\/td><\/tr><tr><td><code>quadrant(-3, -4)<\/code><\/td><td><code>\"Q3\"<\/code><\/td><\/tr><tr><td><code>quadrant(5, 0)<\/code><\/td><td><code>\"X\"<\/code><\/td><\/tr><tr><td><code>quadrant(0, 0)<\/code><\/td><td><code>\"O\"<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>The special points (on an axis or at the origin) are easy to forget. Check them <b>first<\/b>, then the four quadrants.<\/p>\n<\/details>\n<details><summary>Hint 2 — the flowchart<\/summary>\n<p>Check the special places (the origin and the two axes) before the quadrants. Think about <code>(0, 0)<\/code>: it is on both axes, so which check must come first?<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "3",
        "4"
       ],
       "expect": "'Q1'"
      },
      {
       "args": [
        "-3",
        "4"
       ],
       "expect": "'Q2'"
      },
      {
       "args": [
        "-3",
        "-4"
       ],
       "expect": "'Q3'"
      },
      {
       "args": [
        "3",
        "-4"
       ],
       "expect": "'Q4'"
      },
      {
       "args": [
        "5",
        "0"
       ],
       "expect": "'X'"
      },
      {
       "args": [
        "-5",
        "0"
       ],
       "expect": "'X'"
      },
      {
       "args": [
        "0",
        "7"
       ],
       "expect": "'Y'"
      },
      {
       "args": [
        "0",
        "0"
       ],
       "expect": "'O'"
      },
      {
       "args": [
        "0.5",
        "-0.5"
       ],
       "expect": "'Q4'"
      }
     ]
    },
    {
     "num": 3,
     "title": "Point in Circle",
     "when": "",
     "stars": 2.0,
     "speed": false,
     "ta": false,
     "fn": "in_circle",
     "params": [
      "x",
      "y",
      "cx",
      "cy",
      "r"
     ],
     "html": "<p>A circle has its center at <code>(cx, cy)<\/code> and radius <code>r<\/code>. Is the point <code>(x, y)<\/code> inside the circle or on its edge?<\/p>\n<pre><code class=\"lang-python\">def in_circle(x, y, cx, cy, r):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>in_circle(3, 4, 0, 0, 5)<\/code><\/td><td><code>True<\/code> (on the edge)<\/td><\/tr><tr><td><code>in_circle(1, 1, 0, 0, 1)<\/code><\/td><td><code>False<\/code><\/td><\/tr><tr><td><code>in_circle(5, 5, 4, 4, 2)<\/code><\/td><td><code>True<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<div class=\"figs\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 310\" width=\"300\" role=\"img\" aria-label=\"in_circle(3, 4, 0, 0, 5) is True. The circle has center (0, 0) and radius 5. The point (3, 4) is on the edge: dx is 3, dy is 4, and the distance is 5.\"> <style> .fgc-t{font-family:\"IBM Plex Mono\",Consolas,monospace;font-size:12.5px;fill:#334155} .fgc-h{font-family:\"IBM Plex Mono\",Consolas,monospace;font-size:13.5px;font-weight:600;fill:#0f172a} .fgc-ok{fill:#1f8a4c;font-weight:700} .fgc-c{fill:#eff6ff;stroke:#1d4ed8;stroke-width:2} .fgc-d{stroke:#64748b;stroke-width:1.6;stroke-dasharray:5 4;fill:none} .fgc-r{stroke:#7c3aed;stroke-width:2.4} .fgc-pt{fill:#7c3aed;stroke:#fff;stroke-width:2}.fgc-ce{fill:#1d4ed8} @media (prefers-color-scheme: dark){ .fgc-t{fill:#cbd5e1}.fgc-h{fill:#e2e8f0}.fgc-ok{fill:#5ccb8b} .fgc-c{fill:#16213a;stroke:#60a5fa}.fgc-d{stroke:#94a3b8} .fgc-r{stroke:#c084fc}.fgc-pt{fill:#c084fc;stroke:#0f1115}.fgc-ce{fill:#60a5fa} } <\/style> <text class=\"fgc-h\" x=\"10\" y=\"20\">in_circle(3, 4, 0, 0, 5)<\/text> <text class=\"fgc-t\" x=\"10\" y=\"40\">→ <tspan class=\"fgc-ok\">True<\/tspan> (on the edge)<\/text> <circle class=\"fgc-c\" cx=\"120\" cy=\"170\" r=\"110\"/> <path class=\"fgc-d\" d=\"M120 170H186V82\"/> <line class=\"fgc-r\" x1=\"120\" y1=\"170\" x2=\"186\" y2=\"82\"/> <circle class=\"fgc-ce\" cx=\"120\" cy=\"170\" r=\"4\"/> <circle class=\"fgc-pt\" cx=\"186\" cy=\"82\" r=\"6\"/> <text class=\"fgc-t\" x=\"120\" y=\"190\" text-anchor=\"middle\">(0, 0)<\/text> <text class=\"fgc-t\" x=\"196\" y=\"78\">(3, 4)<\/text> <text class=\"fgc-t\" x=\"153\" y=\"164\" text-anchor=\"middle\">dx = 3<\/text> <text class=\"fgc-t\" x=\"230\" y=\"136\">dy = 4<\/text> <text class=\"fgc-t\" x=\"146\" y=\"118\" text-anchor=\"end\">distance 5<\/text> <text class=\"fgc-t\" x=\"10\" y=\"302\">3×3 + 4×4 = 25 &lt;= 5×5 → True<\/text> <\/svg><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 310\" width=\"300\" role=\"img\" aria-label=\"in_circle(1, 1, 0, 0, 1) is False. The circle has center (0, 0) and radius 1. The point (1, 1) is outside: dx is 1, dy is 1, and the distance is about 1.41, more than the radius 1.\"> <style> .fgc-t{font-family:\"IBM Plex Mono\",Consolas,monospace;font-size:12.5px;fill:#334155} .fgc-h{font-family:\"IBM Plex Mono\",Consolas,monospace;font-size:13.5px;font-weight:600;fill:#0f172a} .fgc-no{fill:#c2410c;font-weight:700} .fgc-c{fill:#eff6ff;stroke:#1d4ed8;stroke-width:2} .fgc-d{stroke:#64748b;stroke-width:1.6;stroke-dasharray:5 4;fill:none} .fgc-r{stroke:#7c3aed;stroke-width:2.4} .fgc-rr{stroke:#1d4ed8;stroke-width:2} .fgc-pt{fill:#7c3aed;stroke:#fff;stroke-width:2}.fgc-ce{fill:#1d4ed8} @media (prefers-color-scheme: dark){ .fgc-t{fill:#cbd5e1}.fgc-h{fill:#e2e8f0}.fgc-no{fill:#fb923c} .fgc-c{fill:#16213a;stroke:#60a5fa}.fgc-d{stroke:#94a3b8}.fgc-rr{stroke:#60a5fa} .fgc-r{stroke:#c084fc}.fgc-pt{fill:#c084fc;stroke:#0f1115}.fgc-ce{fill:#60a5fa} } <\/style> <text class=\"fgc-h\" x=\"10\" y=\"20\">in_circle(1, 1, 0, 0, 1)<\/text> <text class=\"fgc-t\" x=\"10\" y=\"40\">→ <tspan class=\"fgc-no\">False<\/tspan> (outside)<\/text> <circle class=\"fgc-c\" cx=\"120\" cy=\"180\" r=\"80\"/> <line class=\"fgc-rr\" x1=\"120\" y1=\"180\" x2=\"120\" y2=\"260\"/> <text class=\"fgc-t\" x=\"128\" y=\"232\">r = 1<\/text> <path class=\"fgc-d\" d=\"M120 180H200V100\"/> <line class=\"fgc-r\" x1=\"120\" y1=\"180\" x2=\"200\" y2=\"100\"/> <circle class=\"fgc-ce\" cx=\"120\" cy=\"180\" r=\"4\"/> <circle class=\"fgc-pt\" cx=\"200\" cy=\"100\" r=\"6\"/> <text class=\"fgc-t\" x=\"112\" y=\"176\" text-anchor=\"end\">(0, 0)<\/text> <text class=\"fgc-t\" x=\"210\" y=\"96\">(1, 1)<\/text> <text class=\"fgc-t\" x=\"160\" y=\"198\" text-anchor=\"middle\">dx = 1<\/text> <text class=\"fgc-t\" x=\"208\" y=\"146\">dy = 1<\/text> <text class=\"fgc-t\" x=\"152\" y=\"126\" text-anchor=\"end\">1.41<\/text> <text class=\"fgc-t\" x=\"10\" y=\"302\">1×1 + 1×1 = 2 &gt; 1×1 → False<\/text> <\/svg><\/div>\n<p><b>Note:<\/b> return the bool <code>True<\/code> / <code>False<\/code>, not the strings <code>\"True\"<\/code> / <code>\"False\"<\/code>.<\/p>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>The point is inside when its <b>distance<\/b> to the center is at most <code>r<\/code>. Distance = √((x − cx)² + (y − cy)²).<\/p>\n<\/details>\n<details><summary>Hint 2 — the flowchart<\/summary>\n<p>Work out how far the point is from the center, in x and in y. Then compare that distance with <code>r<\/code>. Tip: if you compare the squares, you do not need a square root.<\/p>\n<\/details>\n<details><summary>Hint 3 — shorter Python<\/summary>\n<p>A comparison already gives <code>True<\/code> or <code>False<\/code>. You can <code>return<\/code> it directly:<\/p>\n<pre><code>return &lt;your comparison&gt;<\/code><\/pre>\n<\/details>",
     "cases": [
      {
       "args": [
        "0",
        "0",
        "0",
        "0",
        "1"
       ],
       "expect": "True"
      },
      {
       "args": [
        "1",
        "0",
        "0",
        "0",
        "1"
       ],
       "expect": "True"
      },
      {
       "args": [
        "1",
        "1",
        "0",
        "0",
        "1"
       ],
       "expect": "False"
      },
      {
       "args": [
        "3",
        "4",
        "0",
        "0",
        "5"
       ],
       "expect": "True"
      },
      {
       "args": [
        "3",
        "4",
        "0",
        "0",
        "4.99"
       ],
       "expect": "False"
      },
      {
       "args": [
        "5",
        "5",
        "4",
        "4",
        "2"
       ],
       "expect": "True"
      },
      {
       "args": [
        "-2",
        "1",
        "1",
        "1",
        "3"
       ],
       "expect": "True"
      },
      {
       "args": [
        "10",
        "10",
        "0",
        "0",
        "14"
       ],
       "expect": "False"
      }
     ]
    },
    {
     "num": 4,
     "title": "Heron's Formula",
     "when": "",
     "stars": 2.5,
     "speed": false,
     "ta": false,
     "fn": "heron",
     "params": [
      "a",
      "b",
      "c"
     ],
     "html": "<p>You know the three sides <code>a<\/code>, <code>b<\/code>, <code>c<\/code> of a triangle. Heron's formula gives the area:<\/p>\n<pre><code>s = (a + b + c) / 2\narea = √( s × (s − a) × (s − b) × (s − c) )<\/code><\/pre>\n<p>Return the area <b>rounded to 2 decimal places<\/b>. If the three sides cannot make a triangle, return <code>-1<\/code>.<\/p>\n<p>Three sides make a triangle only when every side is more than 0 <b>and<\/b> any two sides added together are longer than the third side.<\/p>\n<pre><code class=\"lang-python\">def heron(a, b, c):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>heron(3, 4, 5)<\/code><\/td><td><code>6.0<\/code><\/td><\/tr><tr><td><code>heron(7, 8, 9)<\/code><\/td><td><code>26.83<\/code><\/td><\/tr><tr><td><code>heron(1, 2, 3)<\/code><\/td><td><code>-1<\/code> (1 + 2 is not longer than 3)<\/td><\/tr><\/tbody><\/table><\/div>\n<div class=\"figs\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 300\" width=\"300\" role=\"img\" aria-label=\"heron(3, 4, 5) returns 6.0. A triangle with sides a = 3, b = 4 and c = 5. s = (3 + 4 + 5) / 2 = 6. area = square root of (6 × 3 × 2 × 1) = square root of 36 = 6.0.\"> <style> .fgh-t{font-family:\"IBM Plex Mono\",Consolas,monospace;font-size:12.5px;fill:#334155} .fgh-h{font-family:\"IBM Plex Mono\",Consolas,monospace;font-size:13.5px;font-weight:600;fill:#0f172a} .fgh-ok{fill:#1f8a4c;font-weight:700} .fgh-s{font-family:\"IBM Plex Mono\",Consolas,monospace;font-size:14px;font-weight:700;fill:#1d4ed8} .fgh-tri{fill:#eff6ff;stroke:#1d4ed8;stroke-width:2.4;stroke-linejoin:round} .fgh-sq{fill:none;stroke:#64748b;stroke-width:1.4} .fgh-in{font-family:\"IBM Plex Sans\",\"Segoe UI\",Arial,sans-serif;font-size:14px;font-weight:600;fill:#7c3aed} @media (prefers-color-scheme: dark){ .fgh-t{fill:#cbd5e1}.fgh-h{fill:#e2e8f0}.fgh-ok{fill:#5ccb8b}.fgh-s{fill:#93c5fd} .fgh-tri{fill:#16213a;stroke:#60a5fa}.fgh-sq{stroke:#94a3b8}.fgh-in{fill:#c084fc} } <\/style> <text class=\"fgh-h\" x=\"10\" y=\"20\">heron(3, 4, 5)<\/text> <text class=\"fgh-t\" x=\"10\" y=\"40\">→ <tspan class=\"fgh-ok\">6.0<\/tspan><\/text> <path class=\"fgh-tri\" d=\"M60 70L60 190L220 190Z\"/> <path class=\"fgh-sq\" d=\"M60 176H74V190\"/> <text class=\"fgh-s\" x=\"52\" y=\"135\" text-anchor=\"end\">a = 3<\/text> <text class=\"fgh-s\" x=\"140\" y=\"210\" text-anchor=\"middle\">b = 4<\/text> <text class=\"fgh-s\" x=\"150\" y=\"120\">c = 5<\/text> <text class=\"fgh-in\" x=\"104\" y=\"164\" text-anchor=\"middle\">area?<\/text> <text class=\"fgh-t\" x=\"10\" y=\"240\">s = (3 + 4 + 5) / 2 = 6<\/text> <text class=\"fgh-t\" x=\"10\" y=\"262\">area = √(6 × 3 × 2 × 1)<\/text> <text class=\"fgh-t\" x=\"56\" y=\"284\">= √36 = 6.0<\/text> <\/svg><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 300\" width=\"300\" role=\"img\" aria-label=\"heron(1, 2, 3) returns -1. 1 + 2 is 3, not longer than 3. The two short sides lie flat on the long side, so there is no triangle.\"> <style> .fgh-t{font-family:\"IBM Plex Mono\",Consolas,monospace;font-size:12.5px;fill:#334155} .fgh-h{font-family:\"IBM Plex Mono\",Consolas,monospace;font-size:13.5px;font-weight:600;fill:#0f172a} .fgh-no{fill:#c2410c;font-weight:700} .fgh-s{font-family:\"IBM Plex Mono\",Consolas,monospace;font-size:14px;font-weight:700;fill:#1d4ed8} .fgh-p{font-family:\"IBM Plex Mono\",Consolas,monospace;font-size:14px;font-weight:700;fill:#7c3aed} .fgh-base{stroke:#1d4ed8;stroke-width:3;stroke-linecap:round} .fgh-sh{stroke:#7c3aed;stroke-width:3;stroke-linecap:round} .fgh-dot{fill:#7c3aed} .fgh-gh{fill:none;stroke:#94a3b8;stroke-width:1.4;stroke-dasharray:4 4} @media (prefers-color-scheme: dark){ .fgh-t{fill:#cbd5e1}.fgh-h{fill:#e2e8f0}.fgh-no{fill:#fb923c}.fgh-s{fill:#93c5fd}.fgh-p{fill:#c084fc} .fgh-base{stroke:#60a5fa}.fgh-sh{stroke:#c084fc}.fgh-dot{fill:#c084fc}.fgh-gh{stroke:#64748b} } <\/style> <text class=\"fgh-h\" x=\"10\" y=\"20\">heron(1, 2, 3)<\/text> <text class=\"fgh-t\" x=\"10\" y=\"40\">→ <tspan class=\"fgh-no\">-1<\/tspan> (not a triangle)<\/text> <path class=\"fgh-gh\" d=\"M110 150A70 70 0 0 0 40 80M110 150A140 140 0 0 1 142.8 60\"/> <line class=\"fgh-sh\" x1=\"40\" y1=\"150\" x2=\"108\" y2=\"150\"/> <line class=\"fgh-sh\" x1=\"112\" y1=\"150\" x2=\"250\" y2=\"150\"/> <circle class=\"fgh-dot\" cx=\"110\" cy=\"150\" r=\"4\"/> <line class=\"fgh-base\" x1=\"40\" y1=\"166\" x2=\"250\" y2=\"166\"/> <text class=\"fgh-p\" x=\"75\" y=\"140\" text-anchor=\"middle\">1<\/text> <text class=\"fgh-p\" x=\"180\" y=\"140\" text-anchor=\"middle\">2<\/text> <text class=\"fgh-s\" x=\"145\" y=\"188\" text-anchor=\"middle\">3<\/text> <text class=\"fgh-t\" x=\"10\" y=\"226\">1 + 2 = 3, not longer than 3.<\/text> <text class=\"fgh-t\" x=\"10\" y=\"248\">The two short sides lie flat<\/text> <text class=\"fgh-t\" x=\"10\" y=\"270\">on the long side: no corner<\/text> <text class=\"fgh-t\" x=\"10\" y=\"292\">at the top, no area.<\/text> <\/svg><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Check first, calculate after. If you calculate first, a bad triangle can give an error or a strange number.<\/p>\n<\/details>\n<details><summary>Hint 2 — the flowchart<\/summary>\n<p>Check first, calculate after. Can these three sides make a triangle? No side can be 0 or less, and any two sides together must be longer than the third. Only then work out <code>s<\/code> and the area, and round it.<\/p>\n<\/details>\n<details><summary>Hint 3 — Python tools<\/summary>\n<p>Square root without importing anything: <code>x ** 0.5<\/code>.<br>Rounding: <code>round(10.8253, 2)<\/code> gives <code>10.83<\/code>.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "3",
        "4",
        "5"
       ],
       "expect": "6.0"
      },
      {
       "args": [
        "5",
        "5",
        "5"
       ],
       "expect": "10.83"
      },
      {
       "args": [
        "7",
        "8",
        "9"
       ],
       "expect": "26.83"
      },
      {
       "args": [
        "2.5",
        "2.5",
        "4"
       ],
       "expect": "3.0"
      },
      {
       "args": [
        "1",
        "2",
        "3"
       ],
       "expect": "-1"
      },
      {
       "args": [
        "1",
        "1",
        "5"
       ],
       "expect": "-1"
      },
      {
       "args": [
        "0",
        "4",
        "5"
       ],
       "expect": "-1"
      },
      {
       "args": [
        "-3",
        "4",
        "5"
       ],
       "expect": "-1"
      }
     ]
    },
    {
     "num": 5,
     "title": "Which Century?",
     "when": "",
     "stars": 3.0,
     "speed": false,
     "ta": false,
     "fn": "century",
     "params": [
      "year",
      "era"
     ],
     "html": "<p>Return the century of a year as an <code>int<\/code>. The 21st century is the years 2001 to 2100 AD, so 2000 AD is still in the 20th century.<\/p>\n<p>The year can be in two eras:<\/p>\n<ul><li><code>\"AD\"<\/code> — Christian Era (ค.ศ.)<\/li><li><code>\"BE\"<\/code> — Buddhist Era (พ.ศ.). BE = AD + 543.<\/li><\/ul>\n<p>If <code>era<\/code> is not <code>\"AD\"<\/code> or <code>\"BE\"<\/code>, or the year is before 1 AD, return <code>-1<\/code>.<\/p>\n<pre><code class=\"lang-python\">def century(year, era):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>century(2024, \"AD\")<\/code><\/td><td><code>21<\/code><\/td><\/tr><tr><td><code>century(2000, \"AD\")<\/code><\/td><td><code>20<\/code><\/td><\/tr><tr><td><code>century(2567, \"BE\")<\/code><\/td><td><code>21<\/code> (2567 BE = 2024 AD)<\/td><\/tr><tr><td><code>century(2024, \"CE\")<\/code><\/td><td><code>-1<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Do it in two steps. Step 1: turn the year into AD. Step 2: work out the century of an AD year.<\/p>\n<\/details>\n<details><summary>Hint 2 — the flowchart<\/summary>\n<p>First turn the year into an AD year (a BE year is 543 years more than the same AD year). An unknown era, or a year before 1 AD, gives <code>-1<\/code>. Then work out the century.<\/p>\n<\/details>\n<details><summary>Hint 3 — the century<\/summary>\n<p>Try these by hand: 1 → 1, 100 → 1, 101 → 2, 2000 → 20, 2001 → 21.<br>Which operator turns 2000 into 20? Then look again at the years that end in 00, and at the years just after them.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "2024",
        "'AD'"
       ],
       "expect": "21"
      },
      {
       "args": [
        "2000",
        "'AD'"
       ],
       "expect": "20"
      },
      {
       "args": [
        "2001",
        "'AD'"
       ],
       "expect": "21"
      },
      {
       "args": [
        "1",
        "'AD'"
       ],
       "expect": "1"
      },
      {
       "args": [
        "100",
        "'AD'"
       ],
       "expect": "1"
      },
      {
       "args": [
        "101",
        "'AD'"
       ],
       "expect": "2"
      },
      {
       "args": [
        "2567",
        "'BE'"
       ],
       "expect": "21"
      },
      {
       "args": [
        "2543",
        "'BE'"
       ],
       "expect": "20"
      },
      {
       "args": [
        "543",
        "'BE'"
       ],
       "expect": "-1"
      },
      {
       "args": [
        "0",
        "'AD'"
       ],
       "expect": "-1"
      },
      {
       "args": [
        "2024",
        "'CE'"
       ],
       "expect": "-1"
      }
     ]
    },
    {
     "num": 6,
     "title": "Progressive Tax",
     "when": "",
     "stars": 3.5,
     "speed": false,
     "ta": false,
     "fn": "tax",
     "params": [
      "income"
     ],
     "html": "<p>Thailand uses a <b>progressive<\/b> income tax. The income is cut into steps, and each step has its own rate. Only the money <b>inside<\/b> a step is taxed at that step's rate.<\/p>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Yearly net income (baht)<\/th><th>Rate for this step<\/th><\/tr><\/thead><tbody><tr><td>0 – 150,000<\/td><td>0%<\/td><\/tr><tr><td>150,001 – 300,000<\/td><td>5%<\/td><\/tr><tr><td>300,001 – 500,000<\/td><td>10%<\/td><\/tr><tr><td>500,001 – 750,000<\/td><td>15%<\/td><\/tr><tr><td>750,001 – 1,000,000<\/td><td>20%<\/td><\/tr><tr><td>1,000,001 – 2,000,000<\/td><td>25%<\/td><\/tr><tr><td>2,000,001 – 5,000,000<\/td><td>30%<\/td><\/tr><tr><td>more than 5,000,000<\/td><td>35%<\/td><\/tr><\/tbody><\/table><\/div>\n<p><b>Example:<\/b> income 400,000<\/p>\n<ul><li>first 150,000 → 0<\/li><li>next 150,000 (150,001 – 300,000) → 5% = 7,500<\/li><li>last 100,000 (300,001 – 400,000) → 10% = 10,000<\/li><li>total = <b>17,500<\/b><\/li><\/ul>\n<p>Return the tax as an <code>int<\/code>, rounded down. <code>income<\/code> is a whole number, 0 or more.<\/p>\n<pre><code class=\"lang-python\">def tax(income):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>tax(100000)<\/code><\/td><td><code>0<\/code><\/td><\/tr><tr><td><code>tax(200000)<\/code><\/td><td><code>2500<\/code><\/td><\/tr><tr><td><code>tax(400000)<\/code><\/td><td><code>17500<\/code><\/td><\/tr><tr><td><code>tax(1500000)<\/code><\/td><td><code>240000<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>The tax for all the <b>full<\/b> steps below is always the same number. Work these numbers out by hand first:<br>tax at exactly 300,000 = ? · at 500,000 = ? · at 750,000 = ? · ...<\/p>\n<\/details>\n<details><summary>Hint 2 — the flowchart<\/summary>\n<p>Use a chain of diamonds from the lowest step up. In each step, the tax is the tax of all the full steps below it, plus the part of the income inside this step times the rate of this step.<\/p>\n<\/details>\n<details><summary>Hint 3 — keep it an int<\/summary>\n<p><code>(income - 300000) * 10 / 100<\/code> gives a float such as <code>10000.0<\/code>.<br><code>(income - 300000) * 10 // 100<\/code> gives the int <code>10000<\/code> and rounds down.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "0"
       ],
       "expect": "0"
      },
      {
       "args": [
        "150000"
       ],
       "expect": "0"
      },
      {
       "args": [
        "150001"
       ],
       "expect": "0"
      },
      {
       "args": [
        "200000"
       ],
       "expect": "2500"
      },
      {
       "args": [
        "300000"
       ],
       "expect": "7500"
      },
      {
       "args": [
        "400000"
       ],
       "expect": "17500"
      },
      {
       "args": [
        "500000"
       ],
       "expect": "27500"
      },
      {
       "args": [
        "750000"
       ],
       "expect": "65000"
      },
      {
       "args": [
        "1000000"
       ],
       "expect": "115000"
      },
      {
       "args": [
        "1500000"
       ],
       "expect": "240000"
      },
      {
       "args": [
        "2000000"
       ],
       "expect": "365000"
      },
      {
       "args": [
        "5000000"
       ],
       "expect": "1265000"
      },
      {
       "args": [
        "6000000"
       ],
       "expect": "1615000"
      }
     ]
    }
   ],
   "starters": {
    "1": "\"\"\"\nLab 01, Problem 1 - Letter Grade\n\nWrite the body of the function below. Save this file as lab01_p1.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n- Do NOT use loops (for / while) in this lab. if / elif / else is enough.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab01.py 1\n\"\"\"\n\n\ndef grade(score):\n    \"\"\"Return the letter grade for a score from 0 to 100.\n\n    80-100 -> \"A\", 75-79.99 -> \"B+\", 70 -> \"B\", 65 -> \"C+\",\n    60 -> \"C\", 55 -> \"D+\", 50 -> \"D\", below 50 -> \"F\".\n    A score below 0 or above 100 -> \"ERR\".\n    \"\"\"\n",
    "2": "\"\"\"\nLab 01, Problem 2 - Quadrant\n\nWrite the body of the function below. Save this file as lab01_p2.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n- Do NOT use loops (for / while) in this lab. if / elif / else is enough.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab01.py 2\n\"\"\"\n\n\ndef quadrant(x, y):\n    \"\"\"Return where the point (x, y) is.\n\n    \"Q1\", \"Q2\", \"Q3\", \"Q4\" for the four quadrants,\n    \"X\" if the point is on the x-axis (but not the origin),\n    \"Y\" if the point is on the y-axis (but not the origin),\n    \"O\" if the point is the origin (0, 0).\n    \"\"\"\n",
    "3": "\"\"\"\nLab 01, Problem 3 - Point in Circle\n\nWrite the body of the function below. Save this file as lab01_p3.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n- Do NOT use loops (for / while) in this lab. if / elif / else is enough.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab01.py 3\n\"\"\"\n\n\ndef in_circle(x, y, cx, cy, r):\n    \"\"\"Return True if the point (x, y) is inside the circle or on its edge.\n\n    The circle has its center at (cx, cy) and radius r.\n    Otherwise return False.\n    \"\"\"\n",
    "4": "\"\"\"\nLab 01, Problem 4 - Heron's Formula\n\nWrite the body of the function below. Save this file as lab01_p4.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n- Do NOT use loops (for / while) in this lab. if / elif / else is enough.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab01.py 4\n\"\"\"\n\n\ndef heron(a, b, c):\n    \"\"\"Return the area of a triangle with sides a, b, c, rounded to 2 decimals.\n\n    If the three sides cannot make a triangle, return -1.\n    \"\"\"\n",
    "5": "\"\"\"\nLab 01, Problem 5 - Which Century?\n\nWrite the body of the function below. Save this file as lab01_p5.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n- Do NOT use loops (for / while) in this lab. if / elif / else is enough.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab01.py 5\n\"\"\"\n\n\ndef century(year, era):\n    \"\"\"Return the century (an int) of the given year.\n\n    era is \"AD\" (Christian Era) or \"BE\" (Buddhist Era, BE = AD + 543).\n    If era is something else, or the year is before 1 AD, return -1.\n    \"\"\"\n",
    "6": "\"\"\"\nLab 01, Problem 6 - Progressive Tax\n\nWrite the body of the function below. Save this file as lab01_p6.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n- Do NOT use loops (for / while) in this lab. if / elif / else is enough.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab01.py 6\n\"\"\"\n\n\ndef tax(income):\n    \"\"\"Return the income tax (an int, rounded down) for a yearly net income.\n\n    See the tax table in lab01.md.\n    \"\"\"\n"
   },
   "test": "\"\"\"\nTests for Lab 01. Do not edit this file.\n\nEach problem has its own file: lab01_p1.py ... lab01_p6.py.\nKeep them in the same folder as this file.\n\nRun all problems:      python test_lab01.py\nRun one problem only:  python test_lab01.py 3\n\"\"\"\n\nimport importlib\nimport math\nimport sys\nimport traceback\n\n\n# (function name, list of (arguments, expected return value))\nPROBLEMS = [\n    (\"grade\", [\n        ((100,), \"A\"),\n        ((80,), \"A\"),\n        ((79.5,), \"B+\"),\n        ((75,), \"B+\"),\n        ((74,), \"B\"),\n        ((65,), \"C+\"),\n        ((60,), \"C\"),\n        ((55,), \"D+\"),\n        ((50,), \"D\"),\n        ((49.9,), \"F\"),\n        ((0,), \"F\"),\n        ((-1,), \"ERR\"),\n        ((101,), \"ERR\"),\n    ]),\n    (\"quadrant\", [\n        ((3, 4), \"Q1\"),\n        ((-3, 4), \"Q2\"),\n        ((-3, -4), \"Q3\"),\n        ((3, -4), \"Q4\"),\n        ((5, 0), \"X\"),\n        ((-5, 0), \"X\"),\n        ((0, 7), \"Y\"),\n        ((0, 0), \"O\"),\n        ((0.5, -0.5), \"Q4\"),\n    ]),\n    (\"in_circle\", [\n        ((0, 0, 0, 0, 1), True),\n        ((1, 0, 0, 0, 1), True),\n        ((1, 1, 0, 0, 1), False),\n        ((3, 4, 0, 0, 5), True),\n        ((3, 4, 0, 0, 4.99), False),\n        ((5, 5, 4, 4, 2), True),\n        ((-2, 1, 1, 1, 3), True),\n        ((10, 10, 0, 0, 14), False),\n    ]),\n    (\"heron\", [\n        ((3, 4, 5), 6.0),\n        ((5, 5, 5), 10.83),\n        ((7, 8, 9), 26.83),\n        ((2.5, 2.5, 4), 3.0),\n        ((1, 2, 3), -1),\n        ((1, 1, 5), -1),\n        ((0, 4, 5), -1),\n        ((-3, 4, 5), -1),\n    ]),\n    (\"century\", [\n        ((2024, \"AD\"), 21),\n        ((2000, \"AD\"), 20),\n        ((2001, \"AD\"), 21),\n        ((1, \"AD\"), 1),\n        ((100, \"AD\"), 1),\n        ((101, \"AD\"), 2),\n        ((2567, \"BE\"), 21),\n        ((2543, \"BE\"), 20),\n        ((543, \"BE\"), -1),\n        ((0, \"AD\"), -1),\n        ((2024, \"CE\"), -1),\n    ]),\n    (\"tax\", [\n        ((0,), 0),\n        ((150000,), 0),\n        ((150001,), 0),\n        ((200000,), 2500),\n        ((300000,), 7500),\n        ((400000,), 17500),\n        ((500000,), 27500),\n        ((750000,), 65000),\n        ((1000000,), 115000),\n        ((1500000,), 240000),\n        ((2000000,), 365000),\n        ((5000000,), 1265000),\n        ((6000000,), 1615000),\n    ]),\n]\n\n\ndef same(expected, got):\n    \"\"\"True if `got` is an acceptable answer for `expected`.\"\"\"\n    if isinstance(expected, bool):\n        return isinstance(got, bool) and got == expected\n    if isinstance(expected, str):\n        return isinstance(got, str) and got == expected\n    if isinstance(got, (bool, str)) or got is None:\n        return False\n    if isinstance(got, (int, float)):\n        return math.isclose(got, expected, rel_tol=1e-9, abs_tol=1e-9)\n    return False\n\n\ndef call_text(name, args):\n    return \"%s(%s)\" % (name, \", \".join(repr(a) for a in args))\n\n\ndef load(number):\n    \"\"\"Import lab01_pN.py. Returns (module, None), or (None, reason).\n\n    reason is None when the file does not exist (the student has not written it yet).\n    A problem with a broken file does not stop the other problems.\n    \"\"\"\n    module_name = \"lab01_p%d\" % number\n    sys.modules.pop(module_name, None)\n    try:\n        return importlib.import_module(module_name), None\n    except ModuleNotFoundError as error:\n        if error.name == module_name:\n            return None, None\n        return None, \"%s: %s\" % (type(error).__name__, error)\n    except Exception as error:  # a syntax error, or a crash while the file loads\n        line = \"\"\n        if not isinstance(error, SyntaxError):\n            frames = [f for f in traceback.extract_tb(error.__traceback__)\n                      if f.filename.endswith(module_name + \".py\")]\n            if frames:\n                line = \" (%s.py, line %d)\" % (module_name, frames[-1].lineno)\n        return None, \"%s: %s%s\" % (type(error).__name__, error, line)\n\n\ndef check(number, name, cases):\n    title = \"Problem %d: %s\" % (number, name)\n    module, problem = load(number)\n    if module is None and problem is None:\n        print(\"%-24s NO FILE  (lab01_p%d.py not found in this folder)\" % (title, number))\n        return False\n    if module is None:\n        print(\"%-24s FAIL     (could not load lab01_p%d.py)\" % (title, number))\n        print(\"    \" + problem)\n        return False\n    func = getattr(module, name, None)\n    if func is None:\n        print(\"%-24s MISSING  (no function named %s in lab01_p%d.py)\" % (title, name, number))\n        return False\n\n    failures = []\n    all_none = True\n    starts = []  # how many failures there were before each case (to know which cases failed)\n    for args, expected in cases:\n        starts.append(len(failures))\n        try:\n            got = func(*args)\n        except Exception as error:\n            all_none = False\n            failures.append(\"%s -> crashed: %s: %s\"\n                            % (call_text(name, args), type(error).__name__, error))\n            continue\n        if got is not None:\n            all_none = False\n        if not same(expected, got):\n            failures.append(\"%s -> expected %r, got %r\"\n                            % (call_text(name, args), expected, got))\n\n    starts.append(len(failures))\n    marks = \"\".join(\"x\" if starts[i + 1] > starts[i] else \".\" for i in range(len(cases)))\n    if all_none:\n        print(\"%-24s NOT DONE (returns None - did you forget `return`?)\" % title)\n        return False\n    if failures:\n        print(\"%-24s FAIL     (%d/%d cases pass)\"\n              % (title, len(cases) - len(failures), len(cases)))\n        print(\"    cases: %s  (. = pass, x = wrong)\" % marks)\n        for line in failures:\n            print(\"    \" + line)\n        return False\n    print(\"%-24s PASS     (%d/%d cases)\" % (title, len(cases), len(cases)))\n    return True\n\n\ndef main():\n    chosen = range(1, len(PROBLEMS) + 1)\n    if len(sys.argv) > 1:\n        try:\n            only = int(sys.argv[1])\n        except ValueError:\n            only = 0\n        if not 1 <= only <= len(PROBLEMS):\n            print(\"Usage: python test_lab01.py [problem number 1-%d]\" % len(PROBLEMS))\n            sys.exit(2)\n        chosen = [only]\n\n    score = 0\n    for number in chosen:\n        name, cases = PROBLEMS[number - 1]\n        if check(number, name, cases):\n            score += 1\n    print(\"-\" * 40)\n    print(\"Score: %d/%d\" % (score, len(chosen)))\n\n\nif __name__ == \"__main__\":\n    main()\n",
   "notebook": false
  },
  "lab02": {
   "id": "lab02",
   "title": "Lab 02 — Loops, strings, lists, tuples and dictionaries",
   "intro": "<p><b>Goal:<\/b> use loops to repeat work, and use Python's collections (str, list, tuple, dict) to keep many values.<\/p>\n<p>Like Lab 01, you will <b>not<\/b> use <code>input()<\/code>. Each problem is a <b>function<\/b>: it gets its values from its <b>parameters<\/b> and gives the answer back with <b><code>return<\/code><\/b>. A test file calls your functions and checks the answers.<\/p>\n<blockquote><p>Before this lab: Flowchart lessons 6–8 (while, for, from problem to flowchart) and the Python guide pages (strings, lists, tuples, dictionaries, more about functions).<\/p><\/blockquote>\n<h2>How to work<\/h2>\n<ol><li>Read the problem. Write down the <b>inputs<\/b> (parameters) and the <b>output<\/b> (what you return). Is the output a number, a string, a list, a tuple or a dictionary?<\/li><li>Work out 2–3 examples by hand. Write down every step you repeat: that is your loop.<\/li><li>Problems 1 and 7: draw the flowchart in the <b>Lab Flowchart<\/b> page first (problem 2 is not needed). Problems 3–6 use lists, dictionaries and tuples, which a flowchart cannot hold: plan the steps on paper first.<\/li><li>Write the Python. Each problem has its own file: <code>lab02_p1.py<\/code> for problem 1, <code>lab02_p2.py<\/code> for problem 2, and so on.<\/li><li><p>Run the tests. <b>On the website:<\/b> open <b>Lab 02 · Python<\/b> on the Roadmap, open a problem, upload your file and press <b>Run problem N<\/b>. <b>On your computer:<\/b> put your files in the same folder as <code>test_lab02.py<\/code>, then run:<\/p>\n<pre><code>python test_lab02.py        # all problems you have files for\npython test_lab02.py 2      # only problem 2<\/code><\/pre><\/li><li>Read every <code>FAIL<\/code> line. It shows the call, the expected answer and your answer. Fix and run again.<\/li><\/ol>\n<h3>Rules<\/h3>\n<ul><li>No <code>input()<\/code>. No <code>print()<\/code> for the answer — use <code>return<\/code>.<\/li><li>Loops (<code>for<\/code>, <code>while<\/code>) are allowed, and you need them.<\/li><li>Do not use a ready-made function that does the whole job for you (for example <code>bin()<\/code> in problem 2). The problem says which ones.<\/li><li>Do not edit <code>test_lab02.py<\/code>.<\/li><\/ul>\n<h3>What to submit<\/h3>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Problem<\/th><th>Submit<\/th><\/tr><\/thead><tbody><tr><td>1, 7<\/td><td>Your flowcharts as <b><code>.json<\/code> files<\/b> (<b>Save .json<\/b> on the website) <b>and<\/b> <code>lab02_p1.py<\/code>, <code>lab02_p7.py<\/code>. (Problem 2 is not needed.) Your TA will ask you to open the <code>.json<\/code> and run it live. A PNG picture is optional.<\/td><\/tr><tr><td>3, 4, 5, 6<\/td><td><code>lab02_p3.py<\/code>, <code>lab02_p4.py<\/code>, <code>lab02_p5.py<\/code>, <code>lab02_p6.py<\/code><\/td><\/tr><\/tbody><\/table><\/div>",
   "problems": [
    {
     "num": 1,
     "title": "Harshad Number",
     "when": "",
     "stars": 1.5,
     "speed": false,
     "ta": false,
     "fn": "is_harshad",
     "params": [
      "n"
     ],
     "html": "<p>A <b>Harshad number<\/b> can be divided by the sum of its own digits with nothing left over.<\/p>\n<ul><li><code>18<\/code>: the digits add up to 1 + 8 = 9, and 18 ÷ 9 = 2 with nothing left over. <b>Harshad.<\/b><\/li><li><code>19<\/code>: 1 + 9 = 10, and 19 ÷ 10 leaves 9. <b>Not Harshad.<\/b><\/li><\/ul>\n<p>Return <code>True<\/code> or <code>False<\/code>. <code>n<\/code> is a whole number, 1 or more.<\/p>\n<pre><code class=\"lang-python\">def is_harshad(n):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>is_harshad(18)<\/code><\/td><td><code>True<\/code><\/td><\/tr><tr><td><code>is_harshad(19)<\/code><\/td><td><code>False<\/code><\/td><\/tr><tr><td><code>is_harshad(1729)<\/code><\/td><td><code>True<\/code><\/td><\/tr><tr><td><code>is_harshad(11)<\/code><\/td><td><code>False<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Two steps. First find the digit sum with a loop. Then check the remainder with <code>%<\/code>.<br>Careful: the loop changes the number, so keep a copy of <code>n<\/code> for the last step.<\/p>\n<\/details>\n<details><summary>Hint 2 — the flowchart<\/summary>\n<p>Keep a copy of <code>n<\/code>, because you need it again at the end. Take the digits off one by one in a loop and add them up (the lessons showed which operators give and remove the last digit). Then check whether <code>n<\/code> can be divided by the total.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "18"
       ],
       "expect": "True"
      },
      {
       "args": [
        "19"
       ],
       "expect": "False"
      },
      {
       "args": [
        "21"
       ],
       "expect": "True"
      },
      {
       "args": [
        "1"
       ],
       "expect": "True"
      },
      {
       "args": [
        "10"
       ],
       "expect": "True"
      },
      {
       "args": [
        "11"
       ],
       "expect": "False"
      },
      {
       "args": [
        "99"
       ],
       "expect": "False"
      },
      {
       "args": [
        "100"
       ],
       "expect": "True"
      },
      {
       "args": [
        "1729"
       ],
       "expect": "True"
      },
      {
       "args": [
        "1730"
       ],
       "expect": "False"
      }
     ]
    },
    {
     "num": 2,
     "title": "To Binary",
     "when": "skip: not needed",
     "stars": 2.0,
     "speed": false,
     "ta": false,
     "fn": "to_binary",
     "params": [
      "n"
     ],
     "html": "<p><b>You do not need to do this problem.<\/b> It is not part of this lab any more. It stays here so you can try it for fun.<\/p>\n<p>Turn a whole number into its <b>binary<\/b> (base 2) digits, as a string. Do <b>not<\/b> use <code>bin()<\/code> or <code>format()<\/code>.<\/p>\n<p><b>What is binary?<\/b> We write numbers with 10 digits, 0 to 9. Binary uses only 2 digits: 0 and 1. Each place is worth <b>2 times<\/b> the place on its right: 1, 2, 4, 8, 16, …<\/p>\n<div class=\"figs\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 220\" width=\"300\" role=\"img\" aria-label=\"What 1101 means in binary. The places are worth 8, 4, 2 and 1. Each place is worth 2 times the place on its right. 1101 = 8 + 4 + 0 + 1 = 13.\"> <style> .fgb-h{font-family:\"IBM Plex Sans\",\"Segoe UI\",Arial,sans-serif;font-size:15px;font-weight:700;fill:#0f172a} .fgb-t{font-family:\"IBM Plex Mono\",Consolas,monospace;font-size:12.5px;fill:#334155} .fgb-pv{font-family:\"IBM Plex Mono\",Consolas,monospace;font-size:15px;font-weight:700;fill:#1d4ed8} .fgb-x{font-family:\"IBM Plex Mono\",Consolas,monospace;font-size:11px;fill:#64748b} .fgb-d{font-family:\"IBM Plex Mono\",Consolas,monospace;font-size:26px;font-weight:700;fill:#0f172a} .fgb-bx{fill:#eff6ff;stroke:#1d4ed8;stroke-width:2} .fgb-bz{fill:#f8fafc;stroke:#94a3b8;stroke-width:2} .fgb-sum{font-family:\"IBM Plex Mono\",Consolas,monospace;font-size:15px;font-weight:700;fill:#7c3aed} @media (prefers-color-scheme: dark){ .fgb-h{fill:#e2e8f0}.fgb-t{fill:#cbd5e1}.fgb-pv{fill:#93c5fd}.fgb-x{fill:#94a3b8}.fgb-d{fill:#e2e8f0} .fgb-bx{fill:#16213a;stroke:#60a5fa}.fgb-bz{fill:#151922;stroke:#64748b}.fgb-sum{fill:#c084fc} } <\/style> <text class=\"fgb-h\" x=\"10\" y=\"22\">What does 1101 mean?<\/text> <text class=\"fgb-t\" x=\"10\" y=\"52\">worth:<\/text> <text class=\"fgb-pv\" x=\"84\" y=\"76\" text-anchor=\"middle\">8<\/text> <text class=\"fgb-pv\" x=\"144\" y=\"76\" text-anchor=\"middle\">4<\/text> <text class=\"fgb-pv\" x=\"204\" y=\"76\" text-anchor=\"middle\">2<\/text> <text class=\"fgb-pv\" x=\"264\" y=\"76\" text-anchor=\"middle\">1<\/text> <text class=\"fgb-x\" x=\"114\" y=\"62\" text-anchor=\"middle\">×2<\/text> <text class=\"fgb-x\" x=\"174\" y=\"62\" text-anchor=\"middle\">×2<\/text> <text class=\"fgb-x\" x=\"234\" y=\"62\" text-anchor=\"middle\">×2<\/text> <rect class=\"fgb-bx\" x=\"60\" y=\"86\" width=\"48\" height=\"48\" rx=\"6\"/> <rect class=\"fgb-bx\" x=\"120\" y=\"86\" width=\"48\" height=\"48\" rx=\"6\"/> <rect class=\"fgb-bz\" x=\"180\" y=\"86\" width=\"48\" height=\"48\" rx=\"6\"/> <rect class=\"fgb-bx\" x=\"240\" y=\"86\" width=\"48\" height=\"48\" rx=\"6\"/> <text class=\"fgb-d\" x=\"84\" y=\"119\" text-anchor=\"middle\">1<\/text> <text class=\"fgb-d\" x=\"144\" y=\"119\" text-anchor=\"middle\">1<\/text> <text class=\"fgb-d\" x=\"204\" y=\"119\" text-anchor=\"middle\">0<\/text> <text class=\"fgb-d\" x=\"264\" y=\"119\" text-anchor=\"middle\">1<\/text> <text class=\"fgb-t\" x=\"84\" y=\"156\" text-anchor=\"middle\">8<\/text> <text class=\"fgb-t\" x=\"144\" y=\"156\" text-anchor=\"middle\">4<\/text> <text class=\"fgb-t\" x=\"204\" y=\"156\" text-anchor=\"middle\">0<\/text> <text class=\"fgb-t\" x=\"264\" y=\"156\" text-anchor=\"middle\">1<\/text> <text class=\"fgb-sum\" x=\"174\" y=\"186\" text-anchor=\"middle\">8 + 4 + 0 + 1 = 13<\/text> <text class=\"fgb-t\" x=\"174\" y=\"210\" text-anchor=\"middle\">So 13 in binary is \"1101\".<\/text> <\/svg><\/div>\n<p><b>How to turn a number into binary:<\/b> divide by 2 again and again, and keep each remainder. Stop when the number is 0. Then read the remainders <b>from the last one to the first one<\/b> (from the bottom up).<\/p>\n<div class=\"figs\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 236\" width=\"300\" role=\"img\" aria-label=\"How to turn 13 into binary. Divide by 2 again and again and keep the remainders. 13 // 2 = 6, remainder 1. 6 // 2 = 3, remainder 0. 3 // 2 = 1, remainder 1. 1 // 2 = 0, remainder 1. Stop when n is 0. Read the remainders from the bottom up: 1101.\"> <style> .fgd-h{font-family:\"IBM Plex Sans\",\"Segoe UI\",Arial,sans-serif;font-size:15px;font-weight:700;fill:#0f172a} .fgd-t{font-family:\"IBM Plex Mono\",Consolas,monospace;font-size:15px;fill:#0f172a} .fgd-k{font-family:\"IBM Plex Mono\",Consolas,monospace;font-size:12px;font-weight:600;fill:#64748b} .fgd-m{font-family:\"IBM Plex Mono\",Consolas,monospace;font-size:12.5px;fill:#334155} .fgd-r{font-family:\"IBM Plex Mono\",Consolas,monospace;font-size:17px;font-weight:700;fill:#7c3aed} .fgd-rb{fill:#f5f3ff;stroke:#7c3aed;stroke-width:1.6} .fgd-ar{stroke:#7c3aed;stroke-width:2.4;fill:none} .fgd-af{fill:#7c3aed} .fgd-ans{font-family:\"IBM Plex Mono\",Consolas,monospace;font-size:15px;font-weight:700;fill:#1d4ed8} .fgd-ln{stroke:#e2e8f0;stroke-width:1} @media (prefers-color-scheme: dark){ .fgd-h{fill:#e2e8f0}.fgd-t{fill:#e2e8f0}.fgd-k{fill:#94a3b8}.fgd-m{fill:#cbd5e1} .fgd-r{fill:#c084fc}.fgd-rb{fill:#1f1a35;stroke:#c084fc}.fgd-ar{stroke:#c084fc}.fgd-af{fill:#c084fc} .fgd-ans{fill:#93c5fd}.fgd-ln{stroke:#283041} } <\/style> <text class=\"fgd-h\" x=\"10\" y=\"22\">13 → binary<\/text> <text class=\"fgd-k\" x=\"48\" y=\"52\" text-anchor=\"end\">n<\/text> <text class=\"fgd-k\" x=\"140\" y=\"52\" text-anchor=\"end\">n // 2<\/text> <text class=\"fgd-k\" x=\"196\" y=\"52\" text-anchor=\"middle\">n % 2<\/text> <line class=\"fgd-ln\" x1=\"10\" y1=\"60\" x2=\"226\" y2=\"60\"/> <text class=\"fgd-t\" x=\"48\" y=\"84\" text-anchor=\"end\">13<\/text><text class=\"fgd-t\" x=\"62\" y=\"84\">÷ 2 =<\/text><text class=\"fgd-t\" x=\"140\" y=\"84\" text-anchor=\"end\">6<\/text> <rect class=\"fgd-rb\" x=\"181\" y=\"66\" width=\"30\" height=\"26\" rx=\"5\"/><text class=\"fgd-r\" x=\"196\" y=\"85\" text-anchor=\"middle\">1<\/text> <text class=\"fgd-t\" x=\"48\" y=\"116\" text-anchor=\"end\">6<\/text><text class=\"fgd-t\" x=\"62\" y=\"116\">÷ 2 =<\/text><text class=\"fgd-t\" x=\"140\" y=\"116\" text-anchor=\"end\">3<\/text> <rect class=\"fgd-rb\" x=\"181\" y=\"98\" width=\"30\" height=\"26\" rx=\"5\"/><text class=\"fgd-r\" x=\"196\" y=\"117\" text-anchor=\"middle\">0<\/text> <text class=\"fgd-t\" x=\"48\" y=\"148\" text-anchor=\"end\">3<\/text><text class=\"fgd-t\" x=\"62\" y=\"148\">÷ 2 =<\/text><text class=\"fgd-t\" x=\"140\" y=\"148\" text-anchor=\"end\">1<\/text> <rect class=\"fgd-rb\" x=\"181\" y=\"130\" width=\"30\" height=\"26\" rx=\"5\"/><text class=\"fgd-r\" x=\"196\" y=\"149\" text-anchor=\"middle\">1<\/text> <text class=\"fgd-t\" x=\"48\" y=\"180\" text-anchor=\"end\">1<\/text><text class=\"fgd-t\" x=\"62\" y=\"180\">÷ 2 =<\/text><text class=\"fgd-t\" x=\"140\" y=\"180\" text-anchor=\"end\">0<\/text> <rect class=\"fgd-rb\" x=\"181\" y=\"162\" width=\"30\" height=\"26\" rx=\"5\"/><text class=\"fgd-r\" x=\"196\" y=\"181\" text-anchor=\"middle\">1<\/text> <text class=\"fgd-m\" x=\"10\" y=\"206\">n is 0 now: stop.<\/text> <path class=\"fgd-ar\" d=\"M232 182V82\"/> <path class=\"fgd-af\" d=\"M232 70l-6 13h12z\"/> <text class=\"fgd-m\" x=\"244\" y=\"122\">read<\/text> <text class=\"fgd-m\" x=\"244\" y=\"138\">up<\/text> <text class=\"fgd-ans\" x=\"10\" y=\"228\">Read the remainders up: \"1101\"<\/text> <\/svg><\/div>\n<p><code>n<\/code> is 0 or more. <code>to_binary(0)<\/code> is <code>\"0\"<\/code>.<\/p>\n<pre><code class=\"lang-python\">def to_binary(n):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>to_binary(6)<\/code><\/td><td><code>\"110\"<\/code><\/td><\/tr><tr><td><code>to_binary(10)<\/code><\/td><td><code>\"1010\"<\/code><\/td><\/tr><tr><td><code>to_binary(1)<\/code><\/td><td><code>\"1\"<\/code><\/td><\/tr><tr><td><code>to_binary(0)<\/code><\/td><td><code>\"0\"<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Look at what <code>%<\/code> and <code>//<\/code> do to a binary number:<\/p>\n<ul><li><code>n % 2<\/code> is the <b>last<\/b> binary digit. 13 is <code>1101<\/code>, and <code>13 % 2<\/code> is <code>1<\/code>.<\/li><li><code>n // 2<\/code> <b>removes<\/b> the last digit. <code>13 // 2<\/code> is <code>6<\/code>, and 6 is <code>110<\/code>.<\/li><\/ul>\n<p>So: take the last digit, remove it, and do it again until <code>n<\/code> is 0. You get the digits from right to left, so put each new digit in <b>front<\/b> of the others: <code>bits = str(n % 2) + bits<\/code>.<\/p>\n<\/details>\n<details><summary>Hint 2 — the flowchart<\/summary>\n<p>Deal with 0 on its own. Then keep dividing by 2: each remainder is one bit. Think about which end of the string each new bit goes on.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "0"
       ],
       "expect": "'0'"
      },
      {
       "args": [
        "1"
       ],
       "expect": "'1'"
      },
      {
       "args": [
        "2"
       ],
       "expect": "'10'"
      },
      {
       "args": [
        "5"
       ],
       "expect": "'101'"
      },
      {
       "args": [
        "6"
       ],
       "expect": "'110'"
      },
      {
       "args": [
        "10"
       ],
       "expect": "'1010'"
      },
      {
       "args": [
        "255"
       ],
       "expect": "'11111111'"
      },
      {
       "args": [
        "1024"
       ],
       "expect": "'10000000000'"
      }
     ]
    },
    {
     "num": 3,
     "title": "FizzBuzz List",
     "when": "",
     "stars": 2.0,
     "speed": false,
     "ta": false,
     "fn": "fizzbuzz",
     "params": [
      "n"
     ],
     "html": "<p>Return a <b>list<\/b> of strings for the numbers 1, 2, …, n:<\/p>\n<ul><li>a number that can be divided by 3 <b>and<\/b> by 5 → <code>\"FizzBuzz\"<\/code><\/li><li>a number that can be divided by 3 → <code>\"Fizz\"<\/code><\/li><li>a number that can be divided by 5 → <code>\"Buzz\"<\/code><\/li><li>any other number → the number as a string, for example <code>\"7\"<\/code><\/li><\/ul>\n<p><code>n<\/code> is 0 or more. <code>fizzbuzz(0)<\/code> is the empty list <code>[]<\/code>.<\/p>\n<pre><code class=\"lang-python\">def fizzbuzz(n):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>fizzbuzz(5)<\/code><\/td><td><code>[\"1\", \"2\", \"Fizz\", \"4\", \"Buzz\"]<\/code><\/td><\/tr><tr><td><code>fizzbuzz(1)<\/code><\/td><td><code>[\"1\"]<\/code><\/td><\/tr><tr><td><code>fizzbuzz(0)<\/code><\/td><td><code>[]<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<p><code>fizzbuzz(15)<\/code> ends with <code>\"13\", \"14\", \"FizzBuzz\"<\/code>.<\/p>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Start with an empty list. Go over 1 to n. For each number, find the right string, and <code>append<\/code> it.<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>Start with an empty list and go over every number from 1 to n. Decide which string each number gets. Think about the order of your checks: 15 can also be divided by 3.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "0"
       ],
       "expect": "[]"
      },
      {
       "args": [
        "1"
       ],
       "expect": "['1']"
      },
      {
       "args": [
        "5"
       ],
       "expect": "['1', '2', 'Fizz', '4', 'Buzz']"
      },
      {
       "args": [
        "15"
       ],
       "expect": "['1', '2', 'Fizz', '4', 'Buzz', 'Fizz', '7', '8', 'Fizz', 'Buzz', '11', 'Fizz', '13', '14', 'FizzBuzz']"
      }
     ]
    },
    {
     "num": 4,
     "title": "Letter Count",
     "when": "",
     "stars": 2.5,
     "speed": false,
     "ta": false,
     "fn": "letter_count",
     "params": [
      "word"
     ],
     "html": "<p>Return a <b>dictionary<\/b>: each character of <code>word<\/code> is a key, and its value is how many times the character appears.<\/p>\n<pre><code class=\"lang-python\">def letter_count(word):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>letter_count(\"banana\")<\/code><\/td><td><code>{\"b\": 1, \"a\": 3, \"n\": 2}<\/code><\/td><\/tr><tr><td><code>letter_count(\"aaa\")<\/code><\/td><td><code>{\"a\": 3}<\/code><\/td><\/tr><tr><td><code>letter_count(\"\")<\/code><\/td><td><code>{}<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<p>The order of the keys does not matter: <code>{\"a\": 3, \"b\": 1, \"n\": 2}<\/code> is the same dictionary.<\/p>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Start with an empty dictionary. Go over the characters. If a character is already a key, add 1 to its value. If not, add it with the value 1.<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>Start with an empty dictionary and look at each character. Is it already a key? If yes, its count goes up by 1. If not, it starts at 1.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "'banana'"
       ],
       "expect": "{'b': 1, 'a': 3, 'n': 2}"
      },
      {
       "args": [
        "'aaa'"
       ],
       "expect": "{'a': 3}"
      },
      {
       "args": [
        "''"
       ],
       "expect": "{}"
      },
      {
       "args": [
        "'abc'"
       ],
       "expect": "{'a': 1, 'b': 1, 'c': 1}"
      },
      {
       "args": [
        "'hello world'"
       ],
       "expect": "{'h': 1, 'e': 1, 'l': 3, 'o': 2, ' ': 1, 'w': 1, 'r': 1, 'd': 1}"
      }
     ]
    },
    {
     "num": 5,
     "title": "Rotate a List",
     "when": "",
     "stars": 3.0,
     "speed": false,
     "ta": false,
     "fn": "rotate",
     "params": [
      "nums",
      "k"
     ],
     "html": "<p>Move every item of <code>nums<\/code> <b>k places to the right<\/b>. An item that falls off the end comes back at the start, like seats around a round table.<\/p>\n<p><code>rotate([1, 2, 3, 4, 5], 2)<\/code> is <code>[4, 5, 1, 2, 3]<\/code>.<\/p>\n<p>Return a <b>new<\/b> list and do not change <code>nums<\/code>. <code>k<\/code> is 0 or more, and it can be bigger than the length of the list. An empty list gives an empty list.<\/p>\n<pre><code class=\"lang-python\">def rotate(nums, k):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>rotate([1, 2, 3, 4, 5], 2)<\/code><\/td><td><code>[4, 5, 1, 2, 3]<\/code><\/td><\/tr><tr><td><code>rotate([1, 2, 3, 4, 5], 0)<\/code><\/td><td><code>[1, 2, 3, 4, 5]<\/code><\/td><\/tr><tr><td><code>rotate([1, 2, 3, 4, 5], 7)<\/code><\/td><td><code>[4, 5, 1, 2, 3]<\/code><\/td><\/tr><tr><td><code>rotate([], 3)<\/code><\/td><td><code>[]<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>The item at index <code>i<\/code> goes to index <code>(i + k) % n<\/code>, where <code>n<\/code> is the length. <code>%<\/code> makes the index wrap around to the start. This is the same idea as a <b>circular queue<\/b>.<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>Make a result list of the same length first. Each item moves k places to the right. Which operator brings a position that goes past the end back to the start? Watch out for an empty list.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "[1, 2, 3, 4, 5]",
        "2"
       ],
       "expect": "[4, 5, 1, 2, 3]"
      },
      {
       "args": [
        "[1, 2, 3, 4, 5]",
        "0"
       ],
       "expect": "[1, 2, 3, 4, 5]"
      },
      {
       "args": [
        "[1, 2, 3, 4, 5]",
        "5"
       ],
       "expect": "[1, 2, 3, 4, 5]"
      },
      {
       "args": [
        "[1, 2, 3, 4, 5]",
        "7"
       ],
       "expect": "[4, 5, 1, 2, 3]"
      },
      {
       "args": [
        "[1, 2, 3]",
        "1"
       ],
       "expect": "[3, 1, 2]"
      },
      {
       "args": [
        "[9]",
        "4"
       ],
       "expect": "[9]"
      },
      {
       "args": [
        "[]",
        "3"
       ],
       "expect": "[]"
      }
     ]
    },
    {
     "num": 6,
     "title": "Top Word",
     "when": "",
     "stars": 3.5,
     "speed": false,
     "ta": false,
     "fn": "top_word",
     "params": [
      "text"
     ],
     "html": "<p><code>text<\/code> has words in small letters, with one space between them. Return a <b>tuple<\/b> <code>(word, count)<\/code>: the word that appears the most, and how many times.<\/p>\n<p>If two words appear the same number of times, return the one that appears <b>first<\/b> in the text. <code>text<\/code> always has at least one word.<\/p>\n<pre><code class=\"lang-python\">def top_word(text):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>top_word(\"the cat and the hat\")<\/code><\/td><td><code>(\"the\", 2)<\/code><\/td><\/tr><tr><td><code>top_word(\"to be or not to be\")<\/code><\/td><td><code>(\"to\", 2)<\/code><\/td><\/tr><tr><td><code>top_word(\"hello\")<\/code><\/td><td><code>(\"hello\", 1)<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<p>In <code>\"to be or not to be\"<\/code>, both <code>\"to\"<\/code> and <code>\"be\"<\/code> appear 2 times. <code>\"to\"<\/code> comes first, so the answer is <code>(\"to\", 2)<\/code>.<\/p>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Two loops. The first loop counts every word in a dictionary (like problem 4, but with <code>text.split()<\/code>). The second loop finds the biggest count.<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>Use two loops. The first one counts every word. The second one finds the word with the biggest count. For a tie, think about the order you go through the words, and whether you should use <code>&gt;<\/code> or <code>&gt;=<\/code>.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "'the cat and the hat'"
       ],
       "expect": "('the', 2)"
      },
      {
       "args": [
        "'to be or not to be'"
       ],
       "expect": "('to', 2)"
      },
      {
       "args": [
        "'hello'"
       ],
       "expect": "('hello', 1)"
      },
      {
       "args": [
        "'a b c'"
       ],
       "expect": "('a', 1)"
      },
      {
       "args": [
        "'b a b a a'"
       ],
       "expect": "('a', 3)"
      },
      {
       "args": [
        "'x y y x'"
       ],
       "expect": "('x', 2)"
      }
     ]
    },
    {
     "num": 7,
     "title": "3 n + 1",
     "when": "",
     "stars": 2.0,
     "speed": false,
     "ta": false,
     "fn": "collatz_length",
     "params": [
      "n"
     ],
     "html": "<p>Start with a whole number <code>n<\/code>. Then do this again and again:<\/p>\n<ul><li>If <code>n<\/code> is <b>even<\/b>, divide it by 2: <code>n // 2<\/code>.<\/li><li>If <code>n<\/code> is <b>odd<\/b>, make it <code>3 * n + 1<\/code>.<\/li><li>Stop when <code>n<\/code> is <code>1<\/code>.<\/li><\/ul>\n<p>Return <b>how many numbers<\/b> are in the list, counting the first <code>n<\/code> and the last <code>1<\/code>.<\/p>\n<p>Example with 6:<\/p>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Step<\/th><th>n<\/th><th>even or odd?<\/th><th>next<\/th><\/tr><\/thead><tbody><tr><td>1<\/td><td>6<\/td><td>even<\/td><td>6 // 2 = 3<\/td><\/tr><tr><td>2<\/td><td>3<\/td><td>odd<\/td><td>3 * 3 + 1 = 10<\/td><\/tr><tr><td>3<\/td><td>10<\/td><td>even<\/td><td>5<\/td><\/tr><tr><td>4<\/td><td>5<\/td><td>odd<\/td><td>16<\/td><\/tr><tr><td>5<\/td><td>16<\/td><td>even<\/td><td>8<\/td><\/tr><tr><td>6<\/td><td>8<\/td><td>even<\/td><td>4<\/td><\/tr><tr><td>7<\/td><td>4<\/td><td>even<\/td><td>2<\/td><\/tr><tr><td>8<\/td><td>2<\/td><td>even<\/td><td>1<\/td><\/tr><tr><td>9<\/td><td>1<\/td><td>stop<\/td><td><\/td><\/tr><\/tbody><\/table><\/div>\n<p>The list is 6, 3, 10, 5, 16, 8, 4, 2, 1: that is <b>9<\/b> numbers. <code>n<\/code> is 1 or more.<\/p>\n<pre><code class=\"lang-python\">def collatz_length(n):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>collatz_length(6)<\/code><\/td><td><code>9<\/code><\/td><\/tr><tr><td><code>collatz_length(1)<\/code><\/td><td><code>1<\/code><\/td><\/tr><tr><td><code>collatz_length(16)<\/code><\/td><td><code>5<\/code><\/td><\/tr><tr><td><code>collatz_length(7)<\/code><\/td><td><code>17<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<div class=\"watch\">Count the first number too. The list for 1 is just <code>1<\/code>, so <code>collatz_length(1)<\/code> is 1.<\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Keep a counter. Start it at 1, for the first number. Each time you make a new number, add 1.<\/p>\n<p><code>n % 2 == 0<\/code> tells you that <code>n<\/code> is even.<\/p>\n<\/details>\n<details><summary>Hint 2 — the flowchart<\/summary>\n<p>Keep a counter that starts at 1 (n itself counts). Loop until n becomes 1. Each time, use the rule for an even or an odd number, then count one more.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "1"
       ],
       "expect": "1"
      },
      {
       "args": [
        "2"
       ],
       "expect": "2"
      },
      {
       "args": [
        "3"
       ],
       "expect": "8"
      },
      {
       "args": [
        "4"
       ],
       "expect": "3"
      },
      {
       "args": [
        "6"
       ],
       "expect": "9"
      },
      {
       "args": [
        "7"
       ],
       "expect": "17"
      },
      {
       "args": [
        "10"
       ],
       "expect": "7"
      },
      {
       "args": [
        "16"
       ],
       "expect": "5"
      },
      {
       "args": [
        "27"
       ],
       "expect": "112"
      },
      {
       "args": [
        "97"
       ],
       "expect": "119"
      }
     ]
    }
   ],
   "starters": {
    "1": "\"\"\"\nLab 02, Problem 1 - Harshad Number\n\nWrite the body of the function below. Save this file as lab02_p1.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab02.py 1\n\"\"\"\n\n\ndef is_harshad(n):\n    \"\"\"Return True if n can be divided by the sum of its digits, else False.\n\n    is_harshad(18) -> True   (1 + 8 = 9, and 18 % 9 == 0)\n    is_harshad(19) -> False\n    \"\"\"\n",
    "2": "\"\"\"\nLab 02, Problem 2 - To Binary\n\nWrite the body of the function below. Save this file as lab02_p2.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab02.py 2\n\"\"\"\n\n\ndef to_binary(n):\n    \"\"\"Return the binary digits of n (0 or more) as a string. Do not use bin().\n\n    to_binary(6) -> \"110\"\n    to_binary(0) -> \"0\"\n    \"\"\"\n",
    "3": "\"\"\"\nLab 02, Problem 3 - FizzBuzz List\n\nWrite the body of the function below. Save this file as lab02_p3.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab02.py 3\n\"\"\"\n\n\ndef fizzbuzz(n):\n    \"\"\"Return a list of strings for 1 .. n: \"Fizz\", \"Buzz\", \"FizzBuzz\" or the number.\n\n    fizzbuzz(5) -> [\"1\", \"2\", \"Fizz\", \"4\", \"Buzz\"]\n    \"\"\"\n",
    "4": "\"\"\"\nLab 02, Problem 4 - Letter Count\n\nWrite the body of the function below. Save this file as lab02_p4.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab02.py 4\n\"\"\"\n\n\ndef letter_count(word):\n    \"\"\"Return a dictionary: each character of word -> how many times it appears.\n\n    letter_count(\"banana\") -> {\"b\": 1, \"a\": 3, \"n\": 2}\n    \"\"\"\n",
    "5": "\"\"\"\nLab 02, Problem 5 - Rotate a List\n\nWrite the body of the function below. Save this file as lab02_p5.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab02.py 5\n\"\"\"\n\n\ndef rotate(nums, k):\n    \"\"\"Return a new list with every item moved k places to the right (wrapping around).\n\n    rotate([1, 2, 3, 4, 5], 2) -> [4, 5, 1, 2, 3]\n    Do not change nums.\n    \"\"\"\n",
    "6": "\"\"\"\nLab 02, Problem 6 - Top Word\n\nWrite the body of the function below. Save this file as lab02_p6.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab02.py 6\n\"\"\"\n\n\ndef top_word(text):\n    \"\"\"Return a tuple (word, count) for the word that appears the most.\n    On a tie, the word that appears first in text.\n\n    top_word(\"the cat and the hat\") -> (\"the\", 2)\n    \"\"\"\n",
    "7": "\"\"\"\nLab 02, Problem 7 - 3 n + 1\n\nWrite the body of the function below. Save this file as lab02_p7.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab02.py 7\n\"\"\"\n\n\ndef collatz_length(n):\n    \"\"\"Return how many numbers are in the 3n + 1 list that starts at n (n is 1 or more).\n\n    Even n -> n // 2, odd n -> 3 * n + 1, stop at 1. Count n and the last 1.\n    collatz_length(6) -> 9   (6 3 10 5 16 8 4 2 1)\n    collatz_length(1) -> 1\n    \"\"\"\n"
   },
   "test": "\"\"\"\nTests for Lab 02. Do not edit this file.\n\nEach problem has its own file: lab02_p1.py ... lab02_p6.py.\nKeep them in the same folder as this file.\n\nRun all problems:      python test_lab02.py\nRun one problem only:  python test_lab02.py 3\n\"\"\"\n\nimport copy\nimport importlib\nimport math\nimport sys\nimport traceback\n\n\n# (function name, list of (arguments, expected return value))\nPROBLEMS = [\n    (\"is_harshad\", [\n        ((18,), True),\n        ((19,), False),\n        ((21,), True),\n        ((1,), True),\n        ((10,), True),\n        ((11,), False),\n        ((99,), False),\n        ((100,), True),\n        ((1729,), True),\n        ((1730,), False),\n    ]),\n    (\"to_binary\", [\n        ((0,), \"0\"),\n        ((1,), \"1\"),\n        ((2,), \"10\"),\n        ((5,), \"101\"),\n        ((6,), \"110\"),\n        ((10,), \"1010\"),\n        ((255,), \"11111111\"),\n        ((1024,), \"10000000000\"),\n    ]),\n    (\"fizzbuzz\", [\n        ((0,), []),\n        ((1,), [\"1\"]),\n        ((5,), [\"1\", \"2\", \"Fizz\", \"4\", \"Buzz\"]),\n        ((15,), [\"1\", \"2\", \"Fizz\", \"4\", \"Buzz\", \"Fizz\", \"7\", \"8\", \"Fizz\", \"Buzz\",\n                 \"11\", \"Fizz\", \"13\", \"14\", \"FizzBuzz\"]),\n    ]),\n    (\"letter_count\", [\n        ((\"banana\",), {\"b\": 1, \"a\": 3, \"n\": 2}),\n        ((\"aaa\",), {\"a\": 3}),\n        ((\"\",), {}),\n        ((\"abc\",), {\"a\": 1, \"b\": 1, \"c\": 1}),\n        ((\"hello world\",), {\"h\": 1, \"e\": 1, \"l\": 3, \"o\": 2, \" \": 1, \"w\": 1, \"r\": 1, \"d\": 1}),\n    ]),\n    (\"rotate\", [\n        (([1, 2, 3, 4, 5], 2), [4, 5, 1, 2, 3]),\n        (([1, 2, 3, 4, 5], 0), [1, 2, 3, 4, 5]),\n        (([1, 2, 3, 4, 5], 5), [1, 2, 3, 4, 5]),\n        (([1, 2, 3, 4, 5], 7), [4, 5, 1, 2, 3]),\n        (([1, 2, 3], 1), [3, 1, 2]),\n        (([9], 4), [9]),\n        (([], 3), []),\n    ]),\n    (\"top_word\", [\n        ((\"the cat and the hat\",), (\"the\", 2)),\n        ((\"to be or not to be\",), (\"to\", 2)),\n        ((\"hello\",), (\"hello\", 1)),\n        ((\"a b c\",), (\"a\", 1)),\n        ((\"b a b a a\",), (\"a\", 3)),\n        ((\"x y y x\",), (\"x\", 2)),\n    ]),\n    (\"collatz_length\", [\n        ((1,), 1),\n        ((2,), 2),\n        ((3,), 8),\n        ((4,), 3),\n        ((6,), 9),\n        ((7,), 17),\n        ((10,), 7),\n        ((16,), 5),\n        ((27,), 112),\n        ((97,), 119),\n    ]),\n]\n\n\ndef same(expected, got):\n    \"\"\"True if `got` is an acceptable answer for `expected`.\"\"\"\n    if isinstance(expected, bool):\n        return isinstance(got, bool) and got == expected\n    if isinstance(expected, str):\n        return isinstance(got, str) and got == expected\n    if isinstance(expected, (list, tuple)):\n        return (type(got) is type(expected) and len(got) == len(expected)\n                and all(same(e, g) for e, g in zip(expected, got)))\n    if isinstance(expected, dict):\n        return (isinstance(got, dict) and set(got) == set(expected)\n                and all(same(expected[k], got[k]) for k in expected))\n    if isinstance(got, (bool, str, list, tuple, dict)) or got is None:\n        return False\n    if isinstance(got, (int, float)):\n        return math.isclose(got, expected, rel_tol=1e-9, abs_tol=1e-9)\n    return False\n\n\ndef call_text(name, args):\n    return \"%s(%s)\" % (name, \", \".join(repr(a) for a in args))\n\n\ndef load(number):\n    \"\"\"Import lab02_pN.py. Returns (module, None), or (None, reason).\n\n    reason is None when the file does not exist (the student has not written it yet).\n    A problem with a broken file does not stop the other problems.\n    \"\"\"\n    module_name = \"lab02_p%d\" % number\n    sys.modules.pop(module_name, None)\n    try:\n        return importlib.import_module(module_name), None\n    except ModuleNotFoundError as error:\n        if error.name == module_name:\n            return None, None\n        return None, \"%s: %s\" % (type(error).__name__, error)\n    except Exception as error:  # a syntax error, or a crash while the file loads\n        line = \"\"\n        if not isinstance(error, SyntaxError):\n            frames = [f for f in traceback.extract_tb(error.__traceback__)\n                      if f.filename.endswith(module_name + \".py\")]\n            if frames:\n                line = \" (%s.py, line %d)\" % (module_name, frames[-1].lineno)\n        return None, \"%s: %s%s\" % (type(error).__name__, error, line)\n\n\ndef check(number, name, cases):\n    title = \"Problem %d: %s\" % (number, name)\n    module, problem = load(number)\n    if module is None and problem is None:\n        print(\"%-24s NO FILE  (lab02_p%d.py not found in this folder)\" % (title, number))\n        return False\n    if module is None:\n        print(\"%-24s FAIL     (could not load lab02_p%d.py)\" % (title, number))\n        print(\"    \" + problem)\n        return False\n    func = getattr(module, name, None)\n    if func is None:\n        print(\"%-24s MISSING  (no function named %s in lab02_p%d.py)\" % (title, name, number))\n        return False\n\n    failures = []\n    all_none = True\n    starts = []  # how many failures there were before each case (to know which cases failed)\n    for args, expected in cases:\n        starts.append(len(failures))\n        try:\n            got = func(*copy.deepcopy(args))\n        except Exception as error:\n            all_none = False\n            failures.append(\"%s -> crashed: %s: %s\"\n                            % (call_text(name, args), type(error).__name__, error))\n            continue\n        if got is not None:\n            all_none = False\n        if not same(expected, got):\n            failures.append(\"%s -> expected %r, got %r\"\n                            % (call_text(name, args), expected, got))\n\n    starts.append(len(failures))\n    marks = \"\".join(\"x\" if starts[i + 1] > starts[i] else \".\" for i in range(len(cases)))\n    if all_none:\n        print(\"%-24s NOT DONE (returns None - did you forget `return`?)\" % title)\n        return False\n    if failures:\n        print(\"%-24s FAIL     (%d/%d cases pass)\"\n              % (title, len(cases) - len(failures), len(cases)))\n        print(\"    cases: %s  (. = pass, x = wrong)\" % marks)\n        for line in failures:\n            print(\"    \" + line)\n        return False\n    print(\"%-24s PASS     (%d/%d cases)\" % (title, len(cases), len(cases)))\n    return True\n\n\ndef main():\n    chosen = range(1, len(PROBLEMS) + 1)\n    if len(sys.argv) > 1:\n        try:\n            only = int(sys.argv[1])\n        except ValueError:\n            only = 0\n        if not 1 <= only <= len(PROBLEMS):\n            print(\"Usage: python test_lab02.py [problem number 1-%d]\" % len(PROBLEMS))\n            sys.exit(2)\n        chosen = [only]\n\n    score = 0\n    for number in chosen:\n        name, cases = PROBLEMS[number - 1]\n        if check(number, name, cases):\n            score += 1\n    print(\"-\" * 40)\n    print(\"Score: %d/%d\" % (score, len(chosen)))\n\n\nif __name__ == \"__main__\":\n    main()\n",
   "notebook": false
  },
  "lab03": {
   "id": "lab03",
   "title": "Lab 03 — Counting steps and Big-O",
   "intro": "<p><b>Goal:<\/b> count how much work a function does, and write code that stays fast when the input is big.<\/p>\n<p>Like the other labs, you will <b>not<\/b> use <code>input()<\/code>. Problems 1, 2, 3 and 8 are <b>functions<\/b>: each one gets its values from its <b>parameters<\/b> and gives the answer back with <b><code>return<\/code><\/b>. A test file calls your functions and checks the answers. Problems 7 and 9 are <b>graphs<\/b> in a notebook (<code>.ipynb<\/code>): you time code with <code>timeit<\/code>, look at how the time grows, and your TA checks your notebook.<\/p>\n<ul><li><b>Do in class:<\/b> problems 1, 2, 3, 7, 8 and 9.<\/li><li><b>Not needed:<\/b> problem 4 (it stays on the site, greyed out).<\/li><li><b>Challenges (optional):<\/b> problems 5 and 6. They need a set or a dictionary in a new way. Try them if you have time. They do not count.<\/li><\/ul>\n<blockquote><p>Before this lab: the Python guide pages of Module 3 (graphs with matplotlib, counting steps, Big-O, measuring time with <code>timeit<\/code>).<\/p><\/blockquote>\n<h2>How to work<\/h2>\n<p>Each problem has its own file: <code>lab03_p1.py<\/code> for problem 1, <code>lab03_p2.py<\/code> for problem 2, and so on. This is the same as Lab 01 and Lab 02.<\/p>\n<ol><li>Open a problem on the website and press <b>Download lab03_pN.py<\/b>. Open it in IDLE or VS Code.<\/li><li>Read it. Write down the <b>inputs<\/b> (parameters) and the <b>output<\/b> (what you return), and work out 2–3 examples by hand. For the \"steps\" problems, count the steps on paper too.<\/li><li>Write the Python. Keep the file name.<\/li><li><p>Run the tests. <b>On the website:<\/b> on the same problem page, press <b>Upload<\/b> and choose your file. The tests run by themselves. <b>On your computer:<\/b> put your files in the same folder as <code>test_lab03.py<\/code>, then run:<\/p>\n<pre><code>python test_lab03.py        # all problems you have files for\npython test_lab03.py 8      # only problem 8<\/code><\/pre><\/li><li>Read every <code>FAIL<\/code> line, fix your file, and upload it again.<\/li><\/ol>\n<p>A <code>TOO SLOW<\/code> line means your answer may be right, but your code needs too many steps for a big input. Think about Big-O.<\/p>\n<p>The tests only use your <code>import<\/code>, <code>def<\/code> and <code>class<\/code> lines. Code that draws graphs or measures time is not run by the tests.<\/p>\n<p><b>Problems 7 and 9 are different:<\/b> do them in a notebook (<code>.ipynb<\/code>), not in a <code>.py<\/code> file. They have no website test: your TA checks your notebook (the code, the graph and your answers). See \"Or work in Google Colab\" below to get the notebook.<\/p>\n<h3>Or work in Google Colab (one notebook)<\/h3>\n<p>Prefer Google Colab? One notebook holds every problem, and there is nothing to install. Upload one file, and the website tests every problem at once.<\/p>\n<ol><li>Open the starter notebook: <a href=\"https://colab.research.google.com/github/noswolf/DSA_SIIE/blob/main/docs/lab03/lab03.ipynb\">Open lab03.ipynb in Colab<\/a>. Sign in with your Google account.<\/li><li>Press <b>File → Save a copy in Drive<\/b>. Work in your copy, or your work is lost.<\/li><li>Write the Python in its cell. Run the <b>Check<\/b> cell under it: it shows ✓ or ✗ for each example, the same examples as the website. A ✗ never stops <b>Runtime → Run all<\/b>, so you can work on the problems in any order.<\/li><li>Press <b>File → Download → Download .ipynb<\/b>.<\/li><li>On the website, open <b>Lab 03 · Python<\/b> and press <b>Upload your .ipynb<\/b>. The tests run on <b>every<\/b> problem at once. Read every <code>FAIL<\/code> line, fix your notebook, and upload again.<\/li><\/ol>\n<h3>Rules<\/h3>\n<ul><li>No <code>input()<\/code>. No <code>print()<\/code> for the answer — use <code>return<\/code>.<\/li><li>The tests do <b>not<\/b> need matplotlib. Drawing graphs is for practice (see \"Draw it\" under problems 1 and 2). Problems 7 and 9 are graphs in your notebook, checked by your TA.<\/li><li>The challenges (problems 5 and 6) have one <b>big<\/b> test (100,000 numbers). Each problem must finish in 5 seconds.<\/li><li>Do not edit <code>test_lab03.py<\/code>.<\/li><\/ul>\n<h3>What to submit<\/h3>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Problem<\/th><th>Submit<\/th><\/tr><\/thead><tbody><tr><td>1, 2, 3, 8 (and the challenges 5, 6 if you try them)<\/td><td><code>lab03_p1.py<\/code>, <code>lab03_p2.py<\/code>, <code>lab03_p3.py<\/code>, <code>lab03_p8.py<\/code>, uploaded on each problem page<\/td><\/tr><tr><td>7 and 9<\/td><td>your notebook <code>lab03.ipynb<\/code> (Colab, Jupyter or VS Code): your TA checks the code, the graph and your answers in class<\/td><\/tr><\/tbody><\/table><\/div>\n<p>Working in Colab for every problem? Upload your <code>lab03.ipynb<\/code> once: it counts for problems 1, 2, 3, 8, 5 and 6. Problems 7 and 9 are in the same notebook.<\/p>",
   "problems": [
    {
     "num": 1,
     "title": "Count the Pairs",
     "when": "",
     "stars": 1.5,
     "speed": false,
     "ta": false,
     "fn": "count_pairs",
     "params": [
      "n"
     ],
     "html": "<p>Think of a list with <code>n<\/code> items. Its <b>positions<\/b> are 0, 1, 2, … n − 1. A <b>pair<\/b> is two different positions <code>i<\/code> and <code>j<\/code>, with <code>i<\/code> before <code>j<\/code> (<code>i &lt; j<\/code>).<\/p>\n<p><b>Worked example, n = 3.<\/b> The positions are 0, 1, 2. Write every pair by hand:<\/p>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>i<\/th><th>j<\/th><th>pair<\/th><\/tr><\/thead><tbody><tr><td>0<\/td><td>1<\/td><td>(0, 1)<\/td><\/tr><tr><td>0<\/td><td>2<\/td><td>(0, 2)<\/td><\/tr><tr><td>1<\/td><td>2<\/td><td>(1, 2)<\/td><\/tr><\/tbody><\/table><\/div>\n<p>There are <b>3<\/b> pairs. (1, 0) is not new: it is the pair (0, 1) again. (1, 1) is not a pair: it is one position.<\/p>\n<p>This code visits every pair once. Each visit is <b>one step<\/b>:<\/p>\n<pre><code class=\"lang-python\">for i in range(n):\n    for j in range(i + 1, n):\n        ...   # one step<\/code><\/pre>\n<p>For n = 3: when <code>i = 0<\/code>, <code>j<\/code> is 1 and 2 (2 steps). When <code>i = 1<\/code>, <code>j<\/code> is 2 (1 step). When <code>i = 2<\/code>, <code>j<\/code> has nothing left (0 steps). Total: 2 + 1 + 0 = <b>3<\/b> steps, the same as the table.<\/p>\n<p><b>Your task:<\/b> return how many steps the code does for a given <code>n<\/code>. Use the two loops and count. (For fun: can you find a formula after?)<\/p>\n<pre><code class=\"lang-python\">def count_pairs(n):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>count_pairs(0)<\/code><\/td><td><code>0<\/code><\/td><\/tr><tr><td><code>count_pairs(2)<\/code><\/td><td><code>1<\/code><\/td><\/tr><tr><td><code>count_pairs(4)<\/code><\/td><td><code>6<\/code><\/td><\/tr><tr><td><code>count_pairs(10)<\/code><\/td><td><code>45<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<p><b>Draw it (optional):<\/b> make <code>xs = list(range(1, 51))<\/code> and <code>ys = [count_pairs(n) for n in xs]<\/code>, then <code>plt.plot(xs, ys)<\/code>. The curve bends up: this is <b>O(N²)<\/b>.<\/p>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Start a counter at 0. Put <code>count = count + 1<\/code> where the <code>...<\/code> is. Return the counter after both loops.<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>Use a loop inside a loop. Make sure each pair is counted only once: where should the inner loop start?<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "0"
       ],
       "expect": "0"
      },
      {
       "args": [
        "1"
       ],
       "expect": "0"
      },
      {
       "args": [
        "2"
       ],
       "expect": "1"
      },
      {
       "args": [
        "4"
       ],
       "expect": "6"
      },
      {
       "args": [
        "10"
       ],
       "expect": "45"
      },
      {
       "args": [
        "100"
       ],
       "expect": "4950"
      }
     ]
    },
    {
     "num": 2,
     "title": "Linear Search with Steps",
     "when": "",
     "stars": 2.0,
     "speed": false,
     "ta": false,
     "fn": "linear_search",
     "params": [
      "nums",
      "target"
     ],
     "html": "<h3>Problem description<\/h3>\n<p><b>Linear search<\/b> is the simplest way to find a value in a list. You check the items <b>one by one<\/b>, from the first to the last:<\/p>\n<ul><li>Look at the item at index 0. Is it <code>target<\/code>? If yes, you found it: stop.<\/li><li>If not, look at the next index, and so on.<\/li><li>If you reach the end of the list, <code>target<\/code> is not there.<\/li><\/ul>\n<p>Each item you look at is <b>one step<\/b>. So the function also counts how many items it looked at.<\/p>\n<h3>Constraints<\/h3>\n<ul><li>Use a loop and indexing (<code>nums[i]<\/code>) only.<\/li><li>Do <b>not<\/b> use <code>nums.index()<\/code>, <code>in<\/code>, <code>enumerate()<\/code> or slicing (<code>nums[a:b]<\/code>).<\/li><li><code>nums<\/code> can be empty. It can hold the same number more than once: return the <b>first<\/b> index.<\/li><\/ul>\n<h3>Output format<\/h3>\n<p>Return a <b>tuple<\/b> of two numbers: <code>(index, steps)<\/code>.<\/p>\n<ul><li><code>index<\/code>: the first index where <code>nums[index] == target<\/code>, or <code>-1<\/code> if <code>target<\/code> is not in the list.<\/li><li><code>steps<\/code>: how many items you looked at.<\/li><\/ul>\n<h3>Examples<\/h3>\n<p><code>linear_search([4, 8, 1, 9], 1)<\/code>: look at 4 (step 1), 8 (step 2), 1 (step 3): found at index 2. Return <code>(2, 3)<\/code>.<\/p>\n<p><code>linear_search([4, 8, 1, 9], 7)<\/code>: look at all 4 items, none is 7. Return <code>(-1, 4)<\/code>.<\/p>\n<pre><code class=\"lang-python\">def linear_search(nums, target):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>linear_search([4, 8, 1, 9], 1)<\/code><\/td><td><code>(2, 3)<\/code><\/td><\/tr><tr><td><code>linear_search([4, 8, 1, 9], 4)<\/code><\/td><td><code>(0, 1)<\/code><\/td><\/tr><tr><td><code>linear_search([4, 8, 1, 9], 7)<\/code><\/td><td><code>(-1, 4)<\/code><\/td><\/tr><tr><td><code>linear_search([], 7)<\/code><\/td><td><code>(-1, 0)<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<p><b>Draw it (optional):<\/b> for N = 10, 20, … 100, search for a number that is not in <code>list(range(N))<\/code>, and plot the steps against N. The line is straight: this is <b>O(N)<\/b>.<\/p>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Go over the indexes. Add 1 to <code>steps<\/code> before you compare. When the item is <code>target<\/code>, return at once.<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>Look at the items one by one, and count one step each time you look. Stop as soon as you find the target. If the loop ends, the target is not in the list.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "[4, 8, 1, 9]",
        "1"
       ],
       "expect": "(2, 3)"
      },
      {
       "args": [
        "[4, 8, 1, 9]",
        "4"
       ],
       "expect": "(0, 1)"
      },
      {
       "args": [
        "[4, 8, 1, 9]",
        "9"
       ],
       "expect": "(3, 4)"
      },
      {
       "args": [
        "[4, 8, 1, 9]",
        "7"
       ],
       "expect": "(-1, 4)"
      },
      {
       "args": [
        "[]",
        "7"
       ],
       "expect": "(-1, 0)"
      },
      {
       "args": [
        "[5, 5, 5]",
        "5"
       ],
       "expect": "(0, 1)"
      }
     ]
    },
    {
     "num": 3,
     "title": "Halvings",
     "when": "",
     "stars": 1.5,
     "speed": false,
     "ta": false,
     "fn": "halvings",
     "params": [
      "n"
     ],
     "html": "<p>Start with <code>n<\/code>. Divide it by 2 (with <code>//<\/code>) again and again until it is 1. Return how many times you divided.<\/p>\n<p>This number grows very slowly: it is about <b>log₂ n<\/b>. Even for n = 1,000,000 you divide only 19 times.<\/p>\n<pre><code class=\"lang-python\">def halvings(n):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>halvings(1)<\/code><\/td><td><code>0<\/code><\/td><\/tr><tr><td><code>halvings(8)<\/code><\/td><td><code>3<\/code><\/td><\/tr><tr><td><code>halvings(10)<\/code><\/td><td><code>3<\/code><\/td><\/tr><tr><td><code>halvings(1000000)<\/code><\/td><td><code>19<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<p><code>n<\/code> is 1 or more. <code>10 → 5 → 2 → 1<\/code> is 3 times.<\/p>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>A while loop that runs while <code>n &gt; 1<\/code>. Each time, halve <code>n<\/code> and add 1 to the count.<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>Keep halving n in a loop and count each halving. When should the loop stop?<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "1"
       ],
       "expect": "0"
      },
      {
       "args": [
        "2"
       ],
       "expect": "1"
      },
      {
       "args": [
        "8"
       ],
       "expect": "3"
      },
      {
       "args": [
        "10"
       ],
       "expect": "3"
      },
      {
       "args": [
        "1023"
       ],
       "expect": "9"
      },
      {
       "args": [
        "1024"
       ],
       "expect": "10"
      },
      {
       "args": [
        "1000000"
       ],
       "expect": "19"
      }
     ]
    },
    {
     "num": 4,
     "title": "Binary Search with Steps",
     "when": "skip: not needed",
     "stars": 3.0,
     "speed": false,
     "ta": false,
     "fn": "binary_search",
     "params": [
      "nums",
      "target"
     ],
     "html": "<p><code>nums<\/code> is <b>sorted<\/b> from small to big, with no repeated numbers. Find <code>target<\/code> with <b>binary search<\/b>:<\/p>\n<ul><li>Keep two ends: <code>lo = 0<\/code> and <code>hi = len(nums) - 1<\/code>.<\/li><li><p>While <code>lo &lt;= hi<\/code>: look at the middle <code>mid = (lo + hi) // 2<\/code>. That is <b>one step<\/b>.<\/p>\n<ul><li>If <code>nums[mid]<\/code> is <code>target<\/code>, you found it.<\/li><li>If <code>nums[mid]<\/code> is smaller than <code>target<\/code>, the answer can only be on the right: <code>lo = mid + 1<\/code>.<\/li><li>Else it can only be on the left: <code>hi = mid - 1<\/code>.<\/li><\/ul><\/li><\/ul>\n<p>Return a <b>tuple<\/b> <code>(index, steps)<\/code>. If <code>target<\/code> is not there, return <code>(-1, steps)<\/code>.<\/p>\n<pre><code class=\"lang-python\">def binary_search(nums, target):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>binary_search([1, 3, 5, 7, 9, 11, 13], 7)<\/code><\/td><td><code>(3, 1)<\/code><\/td><\/tr><tr><td><code>binary_search([1, 3, 5, 7, 9, 11, 13], 11)<\/code><\/td><td><code>(5, 2)<\/code><\/td><\/tr><tr><td><code>binary_search([1, 3, 5, 7, 9, 11, 13], 4)<\/code><\/td><td><code>(-1, 3)<\/code><\/td><\/tr><tr><td><code>binary_search([], 4)<\/code><\/td><td><code>(-1, 0)<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<p>For 1,000,000 numbers, linear search can need 1,000,000 steps. Binary search needs at most 20: <b>O(log N)<\/b>.<\/p>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Each step looks at the middle and throws away half of what is left. Count one step each time you compute <code>mid<\/code>.<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>Keep two ends of the part you still search, and look at the middle each time. Count each look. The middle item tells you which half to throw away. Stop when you find it or when nothing is left.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "[1, 3, 5, 7, 9, 11, 13]",
        "7"
       ],
       "expect": "(3, 1)"
      },
      {
       "args": [
        "[1, 3, 5, 7, 9, 11, 13]",
        "11"
       ],
       "expect": "(5, 2)"
      },
      {
       "args": [
        "[1, 3, 5, 7, 9, 11, 13]",
        "1"
       ],
       "expect": "(0, 3)"
      },
      {
       "args": [
        "[1, 3, 5, 7, 9, 11, 13]",
        "13"
       ],
       "expect": "(6, 3)"
      },
      {
       "args": [
        "[1, 3, 5, 7, 9, 11, 13]",
        "4"
       ],
       "expect": "(-1, 3)"
      },
      {
       "args": [
        "[1, 3, 5, 7, 9, 11, 13]",
        "20"
       ],
       "expect": "(-1, 3)"
      },
      {
       "args": [
        "[]",
        "4"
       ],
       "expect": "(-1, 0)"
      },
      {
       "args": [
        "[5]",
        "5"
       ],
       "expect": "(0, 1)"
      }
     ]
    },
    {
     "num": 5,
     "title": "Has a Duplicate?",
     "when": "challenge: optional",
     "stars": 3.0,
     "speed": true,
     "ta": false,
     "fn": "has_duplicate",
     "params": [
      "nums"
     ],
     "html": "<blockquote><p><b>Challenge, optional.<\/b> This problem does not count. It needs a new idea: a <b>set<\/b> or a <b>dictionary<\/b> used to remember what you have seen. Do problems 1, 2, 3, 7, 8 and 9 first.<\/p><\/blockquote>\n<p>Return <code>True<\/code> if some number appears <b>more than once<\/b> in <code>nums<\/code>, else <code>False<\/code>.<\/p>\n<p>The big test has 100,000 numbers and must finish in 5 seconds. Comparing every pair is O(N²): about 5,000,000,000 comparisons. That is too slow. Find an <b>O(N)<\/b> way.<\/p>\n<pre><code class=\"lang-python\">def has_duplicate(nums):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>has_duplicate([3, 1, 4, 1, 5])<\/code><\/td><td><code>True<\/code><\/td><\/tr><tr><td><code>has_duplicate([3, 1, 4])<\/code><\/td><td><code>False<\/code><\/td><\/tr><tr><td><code>has_duplicate([])<\/code><\/td><td><code>False<\/code><\/td><\/tr><tr><td><code>has_duplicate([7, 7])<\/code><\/td><td><code>True<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Remember the numbers you have already seen. <code>x in seen<\/code> is O(1) when <code>seen<\/code> is a <b>set<\/b> or a <b>dictionary<\/b>, but O(N) when it is a list.<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>Go through the list once and remember what you have already seen, in a set. If a number is already there, you found a duplicate.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "[3, 1, 4, 1, 5]"
       ],
       "expect": "True"
      },
      {
       "args": [
        "[3, 1, 4]"
       ],
       "expect": "False"
      },
      {
       "args": [
        "[]"
       ],
       "expect": "False"
      },
      {
       "args": [
        "[7, 7]"
       ],
       "expect": "True"
      },
      {
       "args": [
        "[1, 2, 3, 4, 5, 6, 7, 8, 9, 1]"
       ],
       "expect": "True"
      }
     ]
    },
    {
     "num": 6,
     "title": "Two Sum",
     "when": "challenge: optional",
     "stars": 3.5,
     "speed": true,
     "ta": false,
     "fn": "two_sum",
     "params": [
      "nums",
      "target"
     ],
     "html": "<blockquote><p><b>Challenge, optional.<\/b> This problem does not count. The fast way needs a <b>dictionary<\/b> used in a new way. Do problems 1, 2, 3, 7, 8 and 9 first.<\/p><\/blockquote>\n<p>Find two <b>different positions<\/b> <code>i &lt; j<\/code> with <code>nums[i] + nums[j] == target<\/code>. Return the tuple <code>(i, j)<\/code>.<\/p>\n<p><b>What is a position?<\/b> It is the index of an item. In <code>nums = [3, 2, 4]<\/code>, position 0 holds 3, position 1 holds 2, position 2 holds 4.<\/p>\n<p><b>Example:<\/b> <code>nums = [3, 2, 4]<\/code>, <code>target = 6<\/code>.<\/p>\n<ul><li>Positions 0 and 1: 3 + 2 = 5. No.<\/li><li>Positions 0 and 2: 3 + 4 = 7. No.<\/li><li>Positions 1 and 2: 2 + 4 = 6. <b>Yes.<\/b> Return <code>(1, 2)<\/code>.<\/li><li>3 + 3 is also 6, but both 3s would be position 0. You cannot use one position two times.<\/li><\/ul>\n<p>If there are many answers, return the one with the <b>smallest <code>j<\/code><\/b>. If that <code>j<\/code> has many <code>i<\/code>, return the <b>smallest <code>i<\/code><\/b>. If there is no answer, return <code>(-1, -1)<\/code>.<\/p>\n<p>The big test has 100,000 numbers: checking every pair is too slow. Find an <b>O(N)<\/b> way.<\/p>\n<pre><code class=\"lang-python\">def two_sum(nums, target):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>two_sum([2, 7, 11, 15], 9)<\/code><\/td><td><code>(0, 1)<\/code><\/td><\/tr><tr><td><code>two_sum([3, 2, 4], 6)<\/code><\/td><td><code>(1, 2)<\/code><\/td><\/tr><tr><td><code>two_sum([3, 3, 3], 6)<\/code><\/td><td><code>(0, 1)<\/code><\/td><\/tr><tr><td><code>two_sum([1, 2], 7)<\/code><\/td><td><code>(-1, -1)<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Go from left to right. At position <code>j<\/code>, the partner you need is <code>target - nums[j]<\/code>. Keep a <b>dictionary<\/b> from a number to the <b>first<\/b> index where you saw it. Then \"have I seen the partner?\" is one O(1) look-up.<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>Go through the list once. For each number, work out which other number you would need to reach the target. Remember each number you have seen and its position in a dictionary, so the check is O(1). Keep the first position of each number.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "[2, 7, 11, 15]",
        "9"
       ],
       "expect": "(0, 1)"
      },
      {
       "args": [
        "[3, 2, 4]",
        "6"
       ],
       "expect": "(1, 2)"
      },
      {
       "args": [
        "[3, 3, 3]",
        "6"
       ],
       "expect": "(0, 1)"
      },
      {
       "args": [
        "[1, 2]",
        "7"
       ],
       "expect": "(-1, -1)"
      },
      {
       "args": [
        "[]",
        "7"
       ],
       "expect": "(-1, -1)"
      },
      {
       "args": [
        "[5, 1, 4, 0, 1]",
        "5"
       ],
       "expect": "(1, 2)"
      }
     ]
    },
    {
     "num": 7,
     "title": "Time It and Plot It",
     "when": "check: by TA",
     "stars": 2.0,
     "speed": false,
     "ta": true,
     "fn": "",
     "params": [],
     "html": "<p>Measure how the running time of two functions grows when <code>n<\/code> grows, and draw both in one graph. The real DSA labs check Big-O this way. There is no test for this problem: <b>your TA checks your notebook in class<\/b>, the same as last year's labs.<\/p>\n<p>Use your <code>count_pairs<\/code> from problem 1 (O(N²)) and Python's <code>sum(range(n))<\/code> (O(N)).<\/p>\n<p><b>Get ready:<\/b> Do it in your <b>notebook<\/b> (<code>.ipynb<\/code>): open <a href=\"https://colab.research.google.com/github/noswolf/DSA_SIIE/blob/main/docs/lab03/lab03.ipynb\">lab03.ipynb in Colab<\/a>, or open the same file in Jupyter or VS Code. Use the problem 7 cell: it already has the imports. The notebook needs your <code>count_pairs<\/code>: write it in the problem 1 cell (or paste it from your <code>lab03_p1.py<\/code>) and run that cell first.<\/p>\n<ol><li>Make the sizes: <code>ns = np.linspace(10, 500, 20, dtype=int)<\/code> gives 20 whole numbers from 10 to 500.<\/li><li><p>For each <code>n<\/code> in <code>ns<\/code>, time each function with <code>timeit.timeit<\/code>, 10 runs each. Put the times in two lists.<\/p>\n<pre><code class=\"lang-python\">t = timeit.timeit('count_pairs(n)', setup=f'n={n}', globals=globals(), number=10)<\/code><\/pre><\/li><li>Draw both lists against <code>ns<\/code> in <b>one<\/b> graph with <code>plt.plot<\/code>. Add <code>plt.xlabel<\/code>, <code>plt.ylabel<\/code>, <code>plt.title<\/code> and <code>plt.legend<\/code>.<\/li><\/ol>\n<p>Write your answers in the answer cell under the graph. Your TA reads them and may ask you to explain:<\/p>\n<ul><li>Which line goes up faster? Why?<\/li><li>What is the Big-O of each line?<\/li><li>When <code>n<\/code> is two times bigger, about how many times longer does each line take?<\/li><\/ul>\n<details><summary>Hint 1 — the idea<\/summary>\n<p><code>timeit.timeit<\/code> runs the code <code>number<\/code> times and returns the <b>total<\/b> seconds. <code>setup=f'n={n}'<\/code> gives the code its <code>n<\/code>, and <code>globals=globals()<\/code> lets it see your <code>count_pairs<\/code>. Keep one list of times for each function.<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>Make one empty list of times for each function. Loop over <code>ns<\/code> and time both functions for each n, adding each time to its list. Then draw one line for each list, and give each line a label.<\/p>\n<\/details>",
     "cases": []
    },
    {
     "num": 8,
     "title": "In All Three Lists",
     "when": "",
     "stars": 2.0,
     "speed": false,
     "ta": false,
     "fn": "in_all_three",
     "params": [
      "a",
      "b",
      "c"
     ],
     "html": "<h3>Problem description<\/h3>\n<p>You get three lists of numbers: <code>a<\/code>, <code>b<\/code> and <code>c<\/code>. Is there <b>one number that is in all three lists<\/b>? Return <code>True<\/code> if yes, <code>False<\/code> if no.<\/p>\n<h3>Constraints<\/h3>\n<ul><li>Use loops and <code>if<\/code> only. Do <b>not<\/b> use a set or a dictionary.<\/li><li>A list can be empty. The three lists can have different lengths.<\/li><\/ul>\n<h3>Output format<\/h3>\n<p>Return a bool: <code>True<\/code> or <code>False<\/code> (not the string <code>\"True\"<\/code>).<\/p>\n<h3>Examples<\/h3>\n<p><code>in_all_three([50, 20, 80], [40, 30, 20], [20, 70, 90])<\/code>: 20 is in <code>a<\/code>, in <code>b<\/code> and in <code>c<\/code>. Return <code>True<\/code>.<\/p>\n<p><code>in_all_three([40, 60, 80, 100], [10, 30, 50, 60], [10, 20, 30, 40])<\/code>: 60 is in <code>a<\/code> and <code>b<\/code> but not in <code>c<\/code>. 10 and 30 are in <code>b<\/code> and <code>c<\/code> but not in <code>a<\/code>. No number is in all three. Return <code>False<\/code>.<\/p>\n<pre><code class=\"lang-python\">def in_all_three(a, b, c):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>in_all_three([50, 20, 80], [40, 30, 20], [20, 70, 90])<\/code><\/td><td><code>True<\/code><\/td><\/tr><tr><td><code>in_all_three([40, 60, 80, 100], [10, 30, 50, 60], [10, 20, 30, 40])<\/code><\/td><td><code>False<\/code><\/td><\/tr><tr><td><code>in_all_three([1], [1], [1])<\/code><\/td><td><code>True<\/code><\/td><\/tr><tr><td><code>in_all_three([], [1, 2], [1, 2])<\/code><\/td><td><code>False<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<p>Problem 9 times two ways to solve this problem: three loops, and <code>in<\/code>.<\/p>",
     "cases": [
      {
       "args": [
        "[50, 20, 80]",
        "[40, 30, 20]",
        "[20, 70, 90]"
       ],
       "expect": "True"
      },
      {
       "args": [
        "[40, 60, 80, 100]",
        "[10, 30, 50, 60]",
        "[10, 20, 30, 40]"
       ],
       "expect": "False"
      },
      {
       "args": [
        "[1]",
        "[1]",
        "[1]"
       ],
       "expect": "True"
      },
      {
       "args": [
        "[]",
        "[1, 2]",
        "[1, 2]"
       ],
       "expect": "False"
      },
      {
       "args": [
        "[1, 2]",
        "[]",
        "[1, 2]"
       ],
       "expect": "False"
      },
      {
       "args": [
        "[1, 2]",
        "[1, 2]",
        "[]"
       ],
       "expect": "False"
      },
      {
       "args": [
        "[5, 6, 7]",
        "[7, 6]",
        "[6]"
       ],
       "expect": "True"
      },
      {
       "args": [
        "[1, 2, 3]",
        "[3, 2, 1]",
        "[4, 5, 6]"
       ],
       "expect": "False"
      }
     ]
    },
    {
     "num": 9,
     "title": "Two Ways, One Graph",
     "when": "check: by TA",
     "stars": 2.0,
     "speed": false,
     "ta": true,
     "fn": "way1",
     "params": [
      "a",
      "b",
      "c"
     ],
     "html": "<p>Two functions can solve the <b>same<\/b> problem with a different number of steps. Time both and see it on a graph. There is no test for this problem: <b>your TA checks your notebook in class<\/b>, the same as last year's labs.<\/p>\n<p><b>Get ready:<\/b> Do it in your <b>notebook<\/b> (<code>.ipynb<\/code>): open <a href=\"https://colab.research.google.com/github/noswolf/DSA_SIIE/blob/main/docs/lab03/lab03.ipynb\">lab03.ipynb in Colab<\/a>, or open the same file in Jupyter or VS Code. Use the problem 9 cell: it already has the imports and the two functions below.<\/p>\n<pre><code class=\"lang-python\">def way1(a, b, c):\n    # Way 1: three loops, one inside the other. O(N^3)\n    for x in a:\n        for y in b:\n            for z in c:\n                if x == y and y == z:\n                    return True\n    return False\n\ndef way2(a, b, c):\n    # Way 2: one loop, and `in` (a hidden loop) for b and c. O(N^2)\n    for x in a:\n        if x in b and x in c:\n            return True\n    return False<\/code><\/pre>\n<p>The two ways:<\/p>\n<ul><li><b>Way 1, three loops:<\/b> a loop over <code>a<\/code>, inside it a loop over <code>b<\/code>, inside it a loop over <code>c<\/code>. For lists of length n that is n × n × n steps: <b>O(N³)<\/b>.<\/li><li><b>Way 2, <code>in<\/code>:<\/b> one loop over <code>a<\/code>, and for each <code>x<\/code> ask <code>x in b and x in c<\/code>. Each <code>in<\/code> on a list is a hidden loop of n steps, so this is about n × 2n steps: <b>O(N²)<\/b>.<\/li><\/ul>\n<p>Both ways give the same answers. Time them like this:<\/p>\n<ol><li>Make the sizes: <code>ns = np.linspace(10, 150, 8, dtype=int)<\/code> gives 8 whole numbers from 10 to 150.<\/li><li><p>For each <code>n<\/code>, make three lists with <b>no<\/b> common number, so nothing is found and every loop runs to the end (the worst case):<\/p>\n<pre><code class=\"lang-python\">a = list(range(0, n))\nb = list(range(n, 2 * n))\nc = list(range(2 * n, 3 * n))<\/code><\/pre><\/li><li><p>Time each way 5 times with <code>timeit<\/code>, the same way as the Python guide page \"Measuring time with timeit\":<\/p>\n<pre><code class=\"lang-python\">def run1():\n    way1(a, b, c)\nt1.append(timeit.timeit(run1, number=5))<\/code><\/pre><\/li><li>Draw both lists of times against <code>ns<\/code> in <b>one<\/b> graph. Add <code>plt.xlabel<\/code>, <code>plt.ylabel<\/code>, <code>plt.title<\/code> and <code>plt.legend<\/code>.<\/li><\/ol>\n<p>Write your answers in the answer cell under the graph. Your TA reads them and may ask you to explain:<\/p>\n<ul><li>Which way is faster for big <code>n<\/code>? Why?<\/li><li>When <code>n<\/code> is two times bigger, about how many times longer does each way take? (Hint: 2 × 2 × 2 and 2 × 2.)<\/li><\/ul>",
     "cases": []
    }
   ],
   "starters": {
    "1": "\"\"\"\nLab 03, Problem 1 - Count the Pairs\n\nWrite the body of the function below. Save this file as lab03_p1.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab03.py 1\n\"\"\"\n\n\ndef count_pairs(n):\n    \"\"\"Return how many steps the two loops do: every pair i < j is one step.\n\n    count_pairs(4) -> 6\n    count_pairs(10) -> 45\n    \"\"\"\n",
    "2": "\"\"\"\nLab 03, Problem 2 - Linear Search with Steps\n\nWrite the body of the function below. Save this file as lab03_p2.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab03.py 2\n\"\"\"\n\n\ndef linear_search(nums, target):\n    \"\"\"Return (index, steps): where target is (-1 if not there), and how many items you looked at.\n\n    linear_search([4, 8, 1, 9], 1) -> (2, 3)\n    linear_search([4, 8, 1, 9], 7) -> (-1, 4)\n    \"\"\"\n",
    "3": "\"\"\"\nLab 03, Problem 3 - Halvings\n\nWrite the body of the function below. Save this file as lab03_p3.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab03.py 3\n\"\"\"\n\n\ndef halvings(n):\n    \"\"\"Return how many times you divide n by 2 (with //) until it is 1.\n\n    halvings(8) -> 3\n    halvings(10) -> 3\n    \"\"\"\n",
    "4": "\"\"\"\nLab 03, Problem 4 - Binary Search with Steps\n\nWrite the body of the function below. Save this file as lab03_p4.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab03.py 4\n\"\"\"\n\n\ndef binary_search(nums, target):\n    \"\"\"nums is sorted. Return (index, steps) found with binary search.\n\n    binary_search([1, 3, 5, 7, 9, 11, 13], 11) -> (5, 2)\n    binary_search([1, 3, 5, 7, 9, 11, 13], 4) -> (-1, 3)\n    \"\"\"\n",
    "5": "\"\"\"\nLab 03, Problem 5 - Has a Duplicate?\n\nWrite the body of the function below. Save this file as lab03_p5.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab03.py 5\n\"\"\"\n\n\ndef has_duplicate(nums):\n    \"\"\"Return True if some number appears more than once in nums. Must be fast: O(N).\n\n    has_duplicate([3, 1, 4, 1, 5]) -> True\n    has_duplicate([3, 1, 4]) -> False\n    \"\"\"\n",
    "6": "\"\"\"\nLab 03, Problem 6 - Two Sum\n\nWrite the body of the function below. Save this file as lab03_p6.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab03.py 6\n\"\"\"\n\n\ndef two_sum(nums, target):\n    \"\"\"Return (i, j) with i < j and nums[i] + nums[j] == target (smallest j, then smallest i). Must be fast: O(N).\n\n    two_sum([2, 7, 11, 15], 9) -> (0, 1)\n    two_sum([1, 2], 7) -> (-1, -1)\n    \"\"\"\n",
    "8": "\"\"\"\nLab 03, Problem 8 - In All Three Lists\n\nWrite the body of the function below. Save this file as lab03_p8.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab03.py 8\n\"\"\"\n\n\ndef in_all_three(a, b, c):\n    \"\"\"Return True if one number is in all three lists a, b and c, else False. Use loops and if only.\n\n    in_all_three([50, 20, 80], [40, 30, 20], [20, 70, 90]) -> True\n    in_all_three([40, 60, 80, 100], [10, 30, 50, 60], [10, 20, 30, 40]) -> False\n    \"\"\"\n"
   },
   "test": "\"\"\"\nTests for Lab 03. Do not edit this file.\n\nEach problem has its own file: lab03_p1.py ... lab03_p6.py and lab03_p8.py.\nProblems 7 and 9 are graphs checked by your TA: they have no file and no test.\nKeep them in the same folder as this file.\n\nRun all problems:      python test_lab03.py\nRun one problem only:  python test_lab03.py 3\n\"\"\"\n\nimport copy\nimport importlib\nimport math\nimport os\nimport sys\nimport threading\nimport time\nimport traceback\n\n\n# Big inputs for problems 5 and 6: 100,000 different numbers (7919 * i % 100003, a prime, never repeats).\nBIG = [(i * 7919) % 100003 for i in range(100000)]\nBIG_DUP = BIG[:-1] + [BIG[-2]]          # the only repeat is at the very end\n\n# Each problem must finish in TIME_LIMIT seconds (the same limit as the website).\nTIME_LIMIT = 5\n\n# (function name, list of (arguments, expected return value)).\n# The place in the list is the problem number. None = checked by the TA (no test).\nPROBLEMS = [\n    (\"count_pairs\", [\n        ((0,), 0),\n        ((1,), 0),\n        ((2,), 1),\n        ((4,), 6),\n        ((10,), 45),\n        ((100,), 4950),\n    ]),\n    (\"linear_search\", [\n        (([4, 8, 1, 9], 1), (2, 3)),\n        (([4, 8, 1, 9], 4), (0, 1)),\n        (([4, 8, 1, 9], 9), (3, 4)),\n        (([4, 8, 1, 9], 7), (-1, 4)),\n        (([], 7), (-1, 0)),\n        (([5, 5, 5], 5), (0, 1)),\n    ]),\n    (\"halvings\", [\n        ((1,), 0),\n        ((2,), 1),\n        ((8,), 3),\n        ((10,), 3),\n        ((1023,), 9),\n        ((1024,), 10),\n        ((1000000,), 19),\n    ]),\n    (\"binary_search\", [\n        (([1, 3, 5, 7, 9, 11, 13], 7), (3, 1)),\n        (([1, 3, 5, 7, 9, 11, 13], 11), (5, 2)),\n        (([1, 3, 5, 7, 9, 11, 13], 1), (0, 3)),\n        (([1, 3, 5, 7, 9, 11, 13], 13), (6, 3)),\n        (([1, 3, 5, 7, 9, 11, 13], 4), (-1, 3)),\n        (([1, 3, 5, 7, 9, 11, 13], 20), (-1, 3)),\n        (([], 4), (-1, 0)),\n        (([5], 5), (0, 1)),\n        ((list(range(0, 2000000, 2)), 1999998), (999999, 20)),\n    ]),\n    (\"has_duplicate\", [\n        (([3, 1, 4, 1, 5],), True),\n        (([3, 1, 4],), False),\n        (([],), False),\n        (([7, 7],), True),\n        (([1, 2, 3, 4, 5, 6, 7, 8, 9, 1],), True),\n        ((BIG,), False),\n        ((BIG_DUP,), True),\n    ]),\n    (\"two_sum\", [\n        (([2, 7, 11, 15], 9), (0, 1)),\n        (([3, 2, 4], 6), (1, 2)),\n        (([3, 3, 3], 6), (0, 1)),\n        (([1, 2], 7), (-1, -1)),\n        (([], 7), (-1, -1)),\n        (([5, 1, 4, 0, 1], 5), (1, 2)),\n        ((BIG, 128735), (49995, 49999)),\n        ((BIG, 200009), (-1, -1)),\n    ]),\n    None,  # problem 7: a graph, checked by the TA\n    (\"in_all_three\", [\n        (([50, 20, 80], [40, 30, 20], [20, 70, 90]), True),\n        (([40, 60, 80, 100], [10, 30, 50, 60], [10, 20, 30, 40]), False),\n        (([1], [1], [1]), True),\n        (([], [1, 2], [1, 2]), False),\n        (([1, 2], [], [1, 2]), False),\n        (([1, 2], [1, 2], []), False),\n        (([5, 6, 7], [7, 6], [6]), True),\n        (([1, 2, 3], [3, 2, 1], [4, 5, 6]), False),\n        ((list(range(0, 60)), list(range(60, 120)), list(range(120, 180))), False),\n        ((list(range(0, 60)), list(range(59, 119)), list(range(-1, 59)) + [59]), True),\n    ]),\n    None,  # problem 9: a graph, checked by the TA\n]\n\n\ndef same(expected, got):\n    \"\"\"True if `got` is an acceptable answer for `expected`.\"\"\"\n    if isinstance(expected, bool):\n        return isinstance(got, bool) and got == expected\n    if isinstance(expected, str):\n        return isinstance(got, str) and got == expected\n    if isinstance(expected, (list, tuple)):\n        return (type(got) is type(expected) and len(got) == len(expected)\n                and all(same(e, g) for e, g in zip(expected, got)))\n    if isinstance(expected, dict):\n        return (isinstance(got, dict) and set(got) == set(expected)\n                and all(same(expected[k], got[k]) for k in expected))\n    if isinstance(got, (bool, str, list, tuple, dict)) or got is None:\n        return False\n    if isinstance(got, (int, float)):\n        return math.isclose(got, expected, rel_tol=1e-9, abs_tol=1e-9)\n    return False\n\n\ndef short(value):\n    \"\"\"repr(), but a big list is shown as <a list of N numbers>.\"\"\"\n    if isinstance(value, list) and len(value) > 20:\n        return \"<a list of %d numbers>\" % len(value)\n    return repr(value)\n\n\ndef call_text(name, args):\n    return \"%s(%s)\" % (name, \", \".join(short(a) for a in args))\n\n\nclass TooSlow(Exception):\n    pass\n\n\ndef call_limited(func, args, deadline):\n    \"\"\"Call func(*args). On a computer, stop waiting when the time is up.\n\n    On the website (sys.platform == \"emscripten\") the page stops slow code itself.\n    \"\"\"\n    if sys.platform == \"emscripten\":\n        return func(*args)\n    box = {}\n\n    def work():\n        try:\n            box[\"value\"] = func(*args)\n        except BaseException as error:  # passed back to the caller below\n            box[\"error\"] = error\n\n    worker = threading.Thread(target=work, daemon=True)\n    worker.start()\n    worker.join(max(0.0, deadline - time.time()))\n    if worker.is_alive():\n        raise TooSlow()\n    if \"error\" in box:\n        raise box[\"error\"]\n    return box[\"value\"]\n\n\ndef load(number):\n    \"\"\"Import lab03_pN.py. Returns (module, None), or (None, reason).\n\n    reason is None when the file does not exist (the student has not written it yet).\n    A problem with a broken file does not stop the other problems.\n    \"\"\"\n    module_name = \"lab03_p%d\" % number\n    sys.modules.pop(module_name, None)\n    try:\n        return importlib.import_module(module_name), None\n    except ModuleNotFoundError as error:\n        if error.name == module_name:\n            return None, None\n        return None, \"%s: %s\" % (type(error).__name__, error)\n    except Exception as error:  # a syntax error, or a crash while the file loads\n        line = \"\"\n        if not isinstance(error, SyntaxError):\n            frames = [f for f in traceback.extract_tb(error.__traceback__)\n                      if f.filename.endswith(module_name + \".py\")]\n            if frames:\n                line = \" (%s.py, line %d)\" % (module_name, frames[-1].lineno)\n        return None, \"%s: %s%s\" % (type(error).__name__, error, line)\n\n\ndef check(number, name, cases):\n    title = \"Problem %d: %s\" % (number, name)\n    module, problem = load(number)\n    if module is None and problem is None:\n        print(\"%-24s NO FILE  (lab03_p%d.py not found in this folder)\" % (title, number))\n        return False\n    if module is None:\n        print(\"%-24s FAIL     (could not load lab03_p%d.py)\" % (title, number))\n        print(\"    \" + problem)\n        return False\n    func = getattr(module, name, None)\n    if func is None:\n        print(\"%-24s MISSING  (no function named %s in lab03_p%d.py)\" % (title, name, number))\n        return False\n\n    failures = []\n    all_none = True\n    deadline = time.time() + TIME_LIMIT\n    starts = []  # how many failures there were before each case (to know which cases failed)\n    for args, expected in cases:\n        starts.append(len(failures))\n        try:\n            got = call_limited(func, copy.deepcopy(args), deadline)\n        except TooSlow:\n            print(\"%-24s TOO SLOW (stopped after %d seconds at %s)\"\n                  % (title, TIME_LIMIT, call_text(name, args)))\n            print(\"    Your code needs too many steps for a big input. Think about Big-O:\")\n            print(\"    is there a loop inside a loop, or `in` on a list inside a loop?\")\n            return False\n        except Exception as error:\n            all_none = False\n            failures.append(\"%s -> crashed: %s: %s\"\n                            % (call_text(name, args), type(error).__name__, error))\n            continue\n        if got is not None:\n            all_none = False\n        if not same(expected, got):\n            failures.append(\"%s -> expected %s, got %s\"\n                            % (call_text(name, args), short(expected), short(got)))\n\n    starts.append(len(failures))\n    marks = \"\".join(\"x\" if starts[i + 1] > starts[i] else \".\" for i in range(len(cases)))\n    if all_none:\n        print(\"%-24s NOT DONE (returns None - did you forget `return`?)\" % title)\n        return False\n    if failures:\n        print(\"%-24s FAIL     (%d/%d cases pass)\"\n              % (title, len(cases) - len(failures), len(cases)))\n        print(\"    cases: %s  (. = pass, x = wrong)\" % marks)\n        for line in failures:\n            print(\"    \" + line)\n        return False\n    print(\"%-24s PASS     (%d/%d cases)\" % (title, len(cases), len(cases)))\n    return True\n\n\nNOT_NEEDED = {4}       # problem 4: not needed (it stays on the website, greyed out)\nCHALLENGES = {5, 6}    # optional, not counted\n\n\ndef main():\n    chosen = range(1, len(PROBLEMS) + 1)\n    if len(sys.argv) > 1:\n        try:\n            only = int(sys.argv[1])\n        except ValueError:\n            only = 0\n        if not 1 <= only <= len(PROBLEMS):\n            print(\"Usage: python test_lab03.py [problem number 1-%d]\" % len(PROBLEMS))\n            sys.exit(2)\n        chosen = [only]\n\n    tested = [n for n in chosen if PROBLEMS[n - 1] is not None]\n    if not tested:\n        print(\"Problem %d is a graph in your notebook (.ipynb): your TA checks it in class. It has no test.\" % chosen[0])\n        return\n    if len(chosen) > 1:\n        # All problems: the same count as the website. Problem 4 is not needed,\n        # and the challenges (5, 6) are tested only if you made their files. They do not count.\n        tested = [n for n in tested if n not in NOT_NEEDED\n                  and (n not in CHALLENGES or os.path.exists(\"lab03_p%d.py\" % n))]\n    score = 0\n    total = 0\n    tried = []\n    for number in tested:\n        name, cases = PROBLEMS[number - 1]\n        ok = check(number, name, cases)\n        if number in CHALLENGES and len(chosen) > 1:\n            tried.append((number, ok))\n            continue\n        total += 1\n        score += ok\n    print(\"-\" * 40)\n    print(\"Score: %d/%d\" % (score, total))\n    if tried:\n        print(\"Challenges (not counted): %d/%d passed\" % (sum(ok for _, ok in tried), len(tried)))\n    if len(chosen) > 1:\n        print(\"Problems 7 and 9 are graphs in your notebook: your TA checks them.\")\n\nif __name__ == \"__main__\":\n    main()\n",
   "notebook": true
  },
  "lab04": {
   "id": "lab04",
   "title": "Lab 04 — Classes and objects",
   "intro": "<p><b>Goal:<\/b> write your own classes: objects that remember things, methods, <code>__str__<\/code>, class attributes, objects that hold other objects, inheritance and abstract classes.<\/p>\n<p>Like the other labs, you will <b>not<\/b> use <code>input()<\/code>. Each problem is a <b>class<\/b>. The test file makes objects from your class, calls the methods, and checks what they <code>return<\/code>.<\/p>\n<blockquote><p>Before this lab: the Python guide pages of Module 4 (classes and objects, class attributes, methods, <code>__str__<\/code> and <code>__repr__<\/code>, objects that hold a list, inheritance, abstract base classes). Each problem links to the guide page it uses.<\/p><\/blockquote>\n<h2>How to work<\/h2>\n<p>Each problem has its own file: <code>lab04_p1.py<\/code> for problem 1, <code>lab04_p2.py<\/code> for problem 2, and so on. This is the same as Lab 01 and Lab 02.<\/p>\n<ol><li>Open a problem on the website and press <b>Download lab04_pN.py<\/b>. Open it in IDLE or VS Code.<\/li><li>Read it. Write down the <b>attributes<\/b> (what each object remembers, set in <code>__init__<\/code>) and the <b>methods<\/b> (what each one returns). Make an object on paper, call the methods one by one, and write down what each returns.<\/li><li>Write the Python. Keep the file name.<\/li><li><p>Run the tests. <b>On the website:<\/b> on the same problem page, press <b>Upload<\/b> and choose your file. The tests run by themselves. <b>On your computer:<\/b> put your files in the same folder as <code>test_lab04.py<\/code>, then run:<\/p>\n<pre><code>python test_lab04.py        # all problems you have files for\npython test_lab04.py 4      # only problem 4<\/code><\/pre><\/li><li>Read every <code>FAIL<\/code> line, fix your file, and upload it again.<\/li><\/ol>\n<p>A <code>FAIL<\/code> line shows every step of the test, then what went wrong: <code>a = BankAccount('Ann'); a.deposit(100) -&gt; expected 100, got None<\/code>.<\/p>\n<p>The tests only use your <code>import<\/code>, <code>def<\/code> and <code>class<\/code> lines.<\/p>\n<h3>Rules<\/h3>\n<ul><li>No <code>input()<\/code>. No <code>print()<\/code> for the answer — use <code>return<\/code>.<\/li><li>Every method has <code>self<\/code> as its first parameter.<\/li><li>Keep the class name and the method names exactly as written.<\/li><li>Problems 5, 6, 7, 9 and 10 have two or more classes. Write all of them in the same file.<\/li><li>Do not edit <code>test_lab04.py<\/code>.<\/li><\/ul>\n<h3>What to submit<\/h3>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Problem<\/th><th>Submit<\/th><\/tr><\/thead><tbody><tr><td>1–8<\/td><td><code>lab04_p1.py<\/code> … <code>lab04_p8.py<\/code>, uploaded on each problem page<\/td><\/tr><tr><td>9–10 (optional)<\/td><td><code>lab04_p9.py<\/code> and <code>lab04_p10.py<\/code>, only if you want more practice<\/td><\/tr><\/tbody><\/table><\/div>",
   "problems": [
    {
     "num": 1,
     "title": "Rectangle",
     "when": "",
     "stars": 1.5,
     "speed": false,
     "ta": false,
     "kind": "class",
     "fn": "Rectangle",
     "params": [
      "width",
      "height"
     ],
     "html": "<p>A rectangle remembers its <code>width<\/code> and <code>height<\/code>.<\/p>\n<pre><code class=\"lang-python\">class Rectangle:\n    def __init__(self, width, height):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Method<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>area()<\/code><\/td><td>width × height<\/td><\/tr><tr><td><code>perimeter()<\/code><\/td><td>2 × (width + height)<\/td><\/tr><tr><td><code>is_square()<\/code><\/td><td><code>True<\/code> if width and height are the same<\/td><\/tr><\/tbody><\/table><\/div>\n<p>The attributes must be called <code>self.width<\/code> and <code>self.height<\/code>.<\/p>\n<pre><code class=\"lang-python\">r = Rectangle(3, 4)\nr.area()        # 12\nr.perimeter()   # 14\nr.is_square()   # False<\/code><\/pre>\n<details><summary>Hint 1 — the idea<\/summary>\n<p><code>__init__<\/code> stores the two numbers on the object. Each method reads them back with <code>self.<\/code>.<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p><code>__init__<\/code> saves the two parameters in attributes of <code>self<\/code>. Each method reads those attributes to work out its answer.<\/p>\n<\/details>",
     "cases": []
    },
    {
     "num": 2,
     "title": "Bank Account",
     "when": "",
     "stars": 2.0,
     "speed": false,
     "ta": false,
     "kind": "class",
     "fn": "BankAccount",
     "params": [
      "owner"
     ],
     "html": "<p>A bank account has an <code>owner<\/code> (a name) and a balance that starts at 0.<\/p>\n<pre><code class=\"lang-python\">class BankAccount:\n    def __init__(self, owner):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Method<\/th><th>What it does<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>deposit(amount)<\/code><\/td><td>adds <code>amount<\/code> to the balance<\/td><td>the new balance<\/td><\/tr><tr><td><code>withdraw(amount)<\/code><\/td><td>takes <code>amount<\/code> out, <b>only if<\/b> the balance is big enough<\/td><td><code>True<\/code> if it worked, <code>False<\/code> if not (then nothing changes)<\/td><\/tr><tr><td><code>get_balance()<\/code><\/td><td>—<\/td><td>the balance<\/td><\/tr><\/tbody><\/table><\/div>\n<p>The owner must be in <code>self.owner<\/code>.<\/p>\n<pre><code class=\"lang-python\">a = BankAccount(\"Ann\")\na.deposit(100)      # 100\na.withdraw(130)     # False (not enough money)\na.withdraw(30)      # True\na.get_balance()     # 70<\/code><\/pre>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>The object must remember two things: the owner and the balance. Every method changes or reads <code>self.balance<\/code>.<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>A new account starts with a balance of 0. In <code>withdraw<\/code>, check first whether there is enough money. Take the money out only when there is.<\/p>\n<\/details>",
     "cases": []
    },
    {
     "num": 3,
     "title": "Clock",
     "when": "",
     "stars": 2.5,
     "speed": false,
     "ta": false,
     "kind": "class",
     "fn": "Clock",
     "params": [
      "hour",
      "minute"
     ],
     "html": "<p>A 24-hour clock remembers an hour (0–23) and a minute (0–59).<\/p>\n<pre><code class=\"lang-python\">class Clock:\n    def __init__(self, hour, minute):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Method<\/th><th>What it does<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>tick(minutes)<\/code><\/td><td>moves the clock forward by <code>minutes<\/code> (can be more than 60, even more than a day)<\/td><td>nothing<\/td><\/tr><tr><td><code>show()<\/code><\/td><td>—<\/td><td>the time as a string <code>\"HH:MM\"<\/code>, always 2 digits each: <code>\"09:05\"<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<pre><code class=\"lang-python\">c = Clock(23, 50)\nc.tick(15)\nc.show()      # \"00:05\"<\/code><\/pre>\n<p>After 23:59 comes 00:00. This is the <code>%<\/code> you used for the clock in Module 1.<\/p>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Turn the time into minutes since 00:00, add, then turn it back: hours with <code>//<\/code> and <code>%<\/code>, minutes with <code>%<\/code>.<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>Turn the time into minutes after midnight, add the new minutes, then turn it back into hours and minutes. A day has 24 hours. In <code>show<\/code>, a number below 10 needs a <code>0<\/code> in front.<\/p>\n<\/details>",
     "cases": []
    },
    {
     "num": 4,
     "title": "Fraction",
     "when": "",
     "stars": 2.0,
     "speed": false,
     "ta": false,
     "kind": "class",
     "fn": "Fraction",
     "params": [
      "top",
      "bottom"
     ],
     "html": "<p>A fraction remembers a <code>top<\/code> number and a <code>bottom<\/code> number: <code>Fraction(3, 4)<\/code> is 3/4.<\/p>\n<pre><code class=\"lang-python\">class Fraction:\n    def __init__(self, top, bottom):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Method<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>to_float()<\/code><\/td><td>top ÷ bottom, for example <code>0.75<\/code><\/td><\/tr><tr><td><code>add(other)<\/code><\/td><td>a <b>new<\/b> <code>Fraction<\/code>: this fraction + <code>other<\/code> (another <code>Fraction<\/code>)<\/td><\/tr><tr><td><code>__str__()<\/code><\/td><td>the text <code>\"top/bottom\"<\/code>, for example <code>\"3/4\"<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<p>To add a/b and c/d: the new top is a × d + c × b, and the new bottom is b × d. You do not need to make the answer smaller (1/2 + 1/4 gives 6/8).<\/p>\n<pre><code class=\"lang-python\">f = Fraction(1, 2)\ng = f.add(Fraction(1, 4))\nstr(g)          # \"6/8\"\nf.to_float()    # 0.5<\/code><\/pre>\n<p><code>add<\/code> must return a <code>Fraction<\/code> object, not the text <code>\"6/8\"<\/code>. Guide: <a href=\"https://noswolf.github.io/DSA_SIIE/guide-web/index.html#py-strrepr\">__str__ and __repr__<\/a>.<\/p>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Inside <code>add<\/code> there are two fractions: <code>self<\/code> and <code>other<\/code>. Read <code>self.top<\/code>, <code>self.bottom<\/code>, <code>other.top<\/code> and <code>other.bottom<\/code>, work out the new top and bottom, then make a new object with <code>Fraction(new_top, new_bottom)<\/code>.<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>Add the two fractions the way you do on paper: give them the same bottom first. Return a new <code>Fraction<\/code> and do not change <code>self<\/code>. In <code>__str__<\/code>, the numbers must become strings.<\/p>\n<\/details>",
     "cases": []
    },
    {
     "num": 5,
     "title": "Library",
     "when": "",
     "stars": 2.5,
     "speed": false,
     "ta": false,
     "kind": "class",
     "fn": "Library",
     "params": [
      "name"
     ],
     "html": "<p>A library keeps a list of <code>Book<\/code> objects. Write <b>two<\/b> classes in the same file.<\/p>\n<pre><code class=\"lang-python\">class Library:\n    def __init__(self, name):<\/code><\/pre>\n<pre><code class=\"lang-python\">class Book:\n    def __init__(self, title, year):<\/code><\/pre>\n<p>A new book is available: <code>self.available = True<\/code>.<\/p>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th><code>Book<\/code> method<\/th><th>What it does<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>borrow()<\/code><\/td><td>if the book is available, it is not available any more<\/td><td><code>True<\/code> if it worked, <code>False<\/code> if the book was already out<\/td><\/tr><tr><td><code>give_back()<\/code><\/td><td>the book is available again<\/td><td>nothing<\/td><\/tr><\/tbody><\/table><\/div>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th><code>Library<\/code> method<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>add(book)<\/code><\/td><td>puts <code>book<\/code> in the library, then returns how many books it has<\/td><\/tr><tr><td><code>count_available()<\/code><\/td><td>how many books are available<\/td><\/tr><tr><td><code>borrow(title)<\/code><\/td><td>borrows the book with this title: <code>True<\/code> if it worked, <code>False<\/code> if it is already out or there is no such book<\/td><\/tr><tr><td><code>titles_after(year)<\/code><\/td><td>a list of the titles of the books from <b>after<\/b> <code>year<\/code>, in the order they were added<\/td><\/tr><\/tbody><\/table><\/div>\n<pre><code class=\"lang-python\">lib = Library(\"City\")\nlib.add(Book(\"Dune\", 1965))      # 1\nlib.add(Book(\"Holes\", 1998))     # 2\nlib.borrow(\"Dune\")               # True\nlib.borrow(\"Dune\")               # False  (already out)\nlib.count_available()            # 1\nlib.titles_after(1990)           # [\"Holes\"]<\/code><\/pre>\n<p>Guide: <a href=\"https://noswolf.github.io/DSA_SIIE/guide-web/index.html#py-objlists\">Objects that hold a list<\/a>.<\/p>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>The library does not copy the book's data. It keeps the <code>Book<\/code> objects in <code>self.books<\/code>. To answer a question, loop over <code>self.books<\/code> and ask each book (<code>book.title<\/code>, <code>book.year<\/code>, <code>book.available<\/code>).<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<ol><li><code>titles_after(year)<\/code>: start with an empty list, loop over <code>self.books<\/code>, and keep what fits.<\/li><li><code>borrow(title)<\/code>: loop over <code>self.books<\/code> and look for the book whose title is <code>title<\/code>. Found it? Then let <b>this book<\/b> do the borrowing.<\/li><li>When may you say \"there is no such book\"? Only after the whole loop.<\/li><\/ol>\n<\/details>\n<details><summary>Hint 3 — why are there two borrow()?<\/summary>\n<p>There are two methods with the same name, but they are in <b>two different classes<\/b>:<\/p>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Method<\/th><th>Who does it?<\/th><th>What does it know?<\/th><\/tr><\/thead><tbody><tr><td><code>Book.borrow()<\/code><\/td><td>one book<\/td><td>only itself: \"am I available?\"<\/td><\/tr><tr><td><code>Library.borrow(title)<\/code><\/td><td>the library<\/td><td>all books. It has to find the right one first<\/td><\/tr><\/tbody><\/table><\/div>\n<p>The name before the dot decides which one runs. <code>lib.borrow(\"Dune\")<\/code> asks the library. If <code>book<\/code> is one book from <code>self.books<\/code>, then <code>book.borrow()<\/code> asks this book, and it answers <code>True<\/code> or <code>False<\/code>.<\/p>\n<p>So the library does not need to change <code>available<\/code> itself. It finds the book, calls the book's own <code>borrow()<\/code>, and gives the answer back.<\/p>\n<\/details>",
     "cases": []
    },
    {
     "num": 6,
     "title": "Football Players",
     "when": "",
     "stars": 2.5,
     "speed": false,
     "ta": false,
     "kind": "class",
     "fn": "Player",
     "params": [
      "name",
      "team"
     ],
     "html": "<p>Every player has a name and a team. A football player is a player <b>plus<\/b> a shirt number and a position (<code>\"GK\"<\/code>, <code>\"DF\"<\/code>, <code>\"MF\"<\/code> or <code>\"FW\"<\/code>).<\/p>\n<pre><code class=\"lang-python\">class Player:\n    def __init__(self, name, team):<\/code><\/pre>\n<pre><code class=\"lang-python\">class FootballPlayer(Player):\n    def __init__(self, name, team, number, position):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Class<\/th><th>Method<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>Player<\/code><\/td><td><code>is_same_team(other)<\/code><\/td><td><code>True<\/code> if <code>other<\/code> plays in the same team<\/td><\/tr><tr><td><code>FootballPlayer<\/code><\/td><td><code>is_same_position(other)<\/code><\/td><td><code>True<\/code> if <code>other<\/code> plays in the same position<\/td><\/tr><tr><td><code>FootballPlayer<\/code><\/td><td><code>__str__()<\/code><\/td><td><code>\"name #number (position)\"<\/code>, for example <code>\"Messi #10 (FW)\"<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<p><code>FootballPlayer<\/code> gets <code>is_same_team<\/code> from <code>Player<\/code>: do not write it again. In <code>FootballPlayer.__init__<\/code>, let <code>Player<\/code> store the name and the team with <code>super().__init__(name, team)<\/code>.<\/p>\n<pre><code class=\"lang-python\">a = FootballPlayer(\"Messi\", \"Inter\", 10, \"FW\")\nb = FootballPlayer(\"Lee\", \"Inter\", 7, \"MF\")\na.is_same_team(b)        # True   (from Player)\na.is_same_position(b)    # False\nstr(a)                   # \"Messi #10 (FW)\"<\/code><\/pre>\n<p>Guide: <a href=\"https://noswolf.github.io/DSA_SIIE/guide-web/index.html#py-inherit\">Inheritance<\/a>.<\/p>\n<details><summary>Hint 1 — the idea<\/summary>\n<p><code>class FootballPlayer(Player)<\/code> means \"a FootballPlayer is a Player\". Everything <code>Player<\/code> has, <code>FootballPlayer<\/code> has too. You only write what is new.<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p><code>Player<\/code> stores the name and the team. <code>FootballPlayer<\/code> lets its parent store those two, then stores its own extra attributes. In <code>__str__<\/code>, numbers must become strings.<\/p>\n<\/details>",
     "cases": []
    },
    {
     "num": 7,
     "title": "Vehicles",
     "when": "",
     "stars": 2.5,
     "speed": false,
     "ta": false,
     "kind": "class",
     "fn": "Vehicle",
     "params": [
      "fuel"
     ],
     "html": "<p>Every vehicle has fuel. A car and a plane move in their own way, so each one writes its <b>own<\/b> <code>move()<\/code> (it replaces the one from <code>Vehicle<\/code>).<\/p>\n<pre><code class=\"lang-python\">class Vehicle:\n    def __init__(self, fuel):<\/code><\/pre>\n<pre><code class=\"lang-python\">class Car(Vehicle):<\/code><\/pre>\n<pre><code class=\"lang-python\">class Plane(Vehicle):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Class<\/th><th><code>move()<\/code> uses<\/th><th><code>move()<\/code> returns<\/th><\/tr><\/thead><tbody><tr><td><code>Vehicle<\/code><\/td><td>10 fuel<\/td><td><code>\"Moved\"<\/code><\/td><\/tr><tr><td><code>Car<\/code><\/td><td>50 fuel<\/td><td><code>\"Drove\"<\/code><\/td><\/tr><tr><td><code>Plane<\/code><\/td><td>200 fuel<\/td><td><code>\"Flew\"<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<p>If there is not enough fuel, <code>move()<\/code> changes nothing and returns <code>\"Please add fuel.\"<\/code>.<br><code>refuel(amount)<\/code> is written once, in <code>Vehicle<\/code>: it adds <code>amount<\/code> to the fuel and returns the fuel now.<\/p>\n<pre><code class=\"lang-python\">c = Car(120)\nc.move()        # \"Drove\"   (fuel 70)\nc.move()        # \"Drove\"   (fuel 20)\nc.move()        # \"Please add fuel.\"\nc.refuel(30)    # 50<\/code><\/pre>\n<p><code>Car<\/code> and <code>Plane<\/code> do not need their own <code>__init__<\/code>: they use the one from <code>Vehicle<\/code>. Guide: <a href=\"https://noswolf.github.io/DSA_SIIE/guide-web/index.html#py-inherit\">Inheritance<\/a>.<\/p>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>When you call <code>c.move()<\/code>, Python looks for <code>move<\/code> in <code>Car<\/code> first. It finds it there, so the <code>Vehicle<\/code> one is not used. <code>c.refuel(30)<\/code> is not in <code>Car<\/code>, so Python uses the one in <code>Vehicle<\/code>.<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>Every <code>move<\/code> has the same shape: check the fuel first, and if there is not enough, return the message. Otherwise use the fuel and return the word.<\/p>\n<\/details>",
     "cases": []
    },
    {
     "num": 8,
     "title": "Student Grades",
     "when": "",
     "stars": 2.0,
     "speed": false,
     "ta": false,
     "kind": "class",
     "fn": "Student",
     "params": [
      "name",
      "midterm",
      "final"
     ],
     "html": "<p>A student has a midterm score and a final score. The pass mark is the same for every student, so it is a <b>class attribute<\/b>: <code>PASS_MARK = 50<\/code>.<\/p>\n<pre><code class=\"lang-python\">class Student:\n    PASS_MARK = 50\n    def __init__(self, name, midterm, final):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Method<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>total()<\/code><\/td><td>midterm + final<\/td><\/tr><tr><td><code>grade()<\/code><\/td><td><code>\"A\"<\/code> if the total is 80 or more, <code>\"B\"<\/code> 70 or more, <code>\"C\"<\/code> 60 or more, <code>\"D\"<\/code> 50 or more, else <code>\"F\"<\/code><\/td><\/tr><tr><td><code>passed()<\/code><\/td><td><code>True<\/code> if the total is at least <code>Student.PASS_MARK<\/code><\/td><\/tr><tr><td><code>__str__()<\/code><\/td><td><code>\"name: total (grade)\"<\/code>, for example <code>\"Ann: 85 (A)\"<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<pre><code class=\"lang-python\">s = Student(\"Ann\", 40, 45)\ns.total()       # 85\ns.grade()       # \"A\"\ns.passed()      # True\nstr(s)          # \"Ann: 85 (A)\"<\/code><\/pre>\n<p>Guide: <a href=\"https://noswolf.github.io/DSA_SIIE/guide-web/index.html#py-classattr\">Class attributes<\/a>.<\/p>\n<details><summary>Hint 1 — the idea<\/summary>\n<p><code>grade<\/code>, <code>passed<\/code> and <code>__str__<\/code> all need the total. Do not add the two scores again in each method: call <code>self.total()<\/code>.<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>In <code>grade<\/code>, check from the top grade down. The first one that is true wins. In <code>passed<\/code>, use the pass mark that belongs to the class.<\/p>\n<\/details>",
     "cases": []
    },
    {
     "num": 9,
     "title": "Wallet and Employee",
     "when": "optional",
     "stars": 3.0,
     "speed": false,
     "ta": false,
     "kind": "class",
     "fn": "Wallet",
     "params": [
      "balance"
     ],
     "html": "<p>An employee <b>has<\/b> a wallet: the <code>Wallet<\/code> object is stored inside the <code>Employee<\/code>. Write both classes in the same file.<\/p>\n<pre><code class=\"lang-python\">class Wallet:\n    def __init__(self, balance):<\/code><\/pre>\n<pre><code class=\"lang-python\">class Employee:\n    def __init__(self, name, wallet):<\/code><\/pre>\n<p>A new employee has <code>self.energy = 50<\/code>.<\/p>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Class<\/th><th>Method<\/th><th>What it does<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>Wallet<\/code><\/td><td><code>pay(amount)<\/code><\/td><td>takes <code>amount<\/code> away if there is enough money (if not, changes nothing)<\/td><td><code>True<\/code> if paid, else <code>False<\/code><\/td><\/tr><tr><td><code>Employee<\/code><\/td><td><code>buy(price, energy)<\/code><\/td><td>pays <code>price<\/code> from <b>its wallet<\/b>. If that worked, adds <code>energy<\/code> (never more than 100)<\/td><td><code>True<\/code> if bought, else <code>False<\/code><\/td><\/tr><tr><td><code>Employee<\/code><\/td><td><code>work(hours)<\/code><\/td><td>loses 10 energy for each hour (never below 0)<\/td><td>the energy left<\/td><\/tr><\/tbody><\/table><\/div>\n<pre><code class=\"lang-python\">w = Wallet(100)\ne = Employee(\"Ann\", w)\ne.buy(40, 20)      # True\ne.energy           # 70\nw.balance          # 60   (the same wallet: Ann paid from it)\ne.buy(90, 10)      # False (only 60 left)\ne.work(3)          # 40<\/code><\/pre>\n<p>Guide: <a href=\"https://noswolf.github.io/DSA_SIIE/guide-web/index.html#py-objlists\">Objects that hold other objects<\/a>.<\/p>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>The employee does not look at the money itself. It asks its wallet: <code>self.wallet.pay(price)<\/code>. The wallet says yes (<code>True<\/code>) or no (<code>False<\/code>).<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>In <code>buy<\/code>, ask the wallet to pay first. If it cannot, stop there. Otherwise add the energy, but never above 100. In <code>work<\/code>, the energy never goes below 0.<\/p>\n<\/details>",
     "cases": []
    },
    {
     "num": 10,
     "title": "Wizard Duel",
     "when": "optional",
     "stars": 3.5,
     "speed": false,
     "ta": false,
     "kind": "class",
     "fn": "Wizard",
     "params": [
      "name",
      "hp",
      "mana"
     ],
     "html": "<p>A wizard has hp (health) and mana (magic power). A wizard casts a spell on a target wizard. Every spell is a class with a <code>cost<\/code> (mana) and its own <code>use()<\/code>. <code>Spell<\/code> is abstract: there is no plain <code>Spell()<\/code>.<\/p>\n<pre><code class=\"lang-python\">class Wizard:\n    def __init__(self, name, hp, mana):<\/code><\/pre>\n<pre><code class=\"lang-python\">from abc import ABC, abstractmethod\n\nclass Spell(ABC):\n    cost = 0<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Class<\/th><th><code>cost<\/code><\/th><th><code>use(caster, target)<\/code> does<\/th><\/tr><\/thead><tbody><tr><td><code>Fireball(Spell)<\/code><\/td><td>20<\/td><td>takes 30 hp from the <b>target<\/b> (hp never goes below 0)<\/td><\/tr><tr><td><code>Heal(Spell)<\/code><\/td><td>15<\/td><td>gives the <b>caster<\/b> 25 hp<\/td><\/tr><\/tbody><\/table><\/div>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th><code>Wizard<\/code> method<\/th><th>What it does<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>cast(spell, target)<\/code><\/td><td>not enough mana for <code>spell.cost<\/code>: nothing happens. Else: pays the mana, then calls <code>spell.use(self, target)<\/code><\/td><td><code>True<\/code> if cast, else <code>False<\/code><\/td><\/tr><tr><td><code>is_alive()<\/code><\/td><td>—<\/td><td><code>True<\/code> if hp is more than 0<\/td><\/tr><\/tbody><\/table><\/div>\n<pre><code class=\"lang-python\">ann = Wizard(\"Ann\", 100, 50)\nbo = Wizard(\"Bo\", 40, 50)\nann.cast(Fireball(), bo)   # True    ann.mana 30, bo.hp 10\nann.cast(Fireball(), bo)   # True    ann.mana 10, bo.hp 0\nbo.is_alive()              # False\nann.cast(Heal(), bo)       # False   (10 mana is not enough)<\/code><\/pre>\n<p><code>cast<\/code> does not check which spell it has: it just calls <code>spell.use(...)<\/code>, and each spell does its own thing. Guide: <a href=\"https://noswolf.github.io/DSA_SIIE/guide-web/index.html#py-abc\">Abstract base classes<\/a>.<\/p>\n<details><summary>Hint 1 — the idea<\/summary>\n<p><code>cost<\/code> is a class attribute of each spell, so <code>spell.cost<\/code> is 20 for a <code>Fireball()<\/code> and 15 for a <code>Heal()<\/code>. <code>use<\/code> gets both wizards, so a spell can change the target or the caster.<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p><code>Spell<\/code> is abstract, so mark <code>use<\/code> as an abstract method. Each spell changes the hp of the target or the caster (hp never goes below 0). In <code>cast<\/code>, check the mana first, then pay it and use the spell.<\/p>\n<\/details>",
     "cases": []
    }
   ],
   "starters": {
    "1": "\"\"\"\nLab 04, Problem 1 - Rectangle\n\nWrite the methods of the class below. Save this file as lab04_p1.py.\n- Do NOT use input(). The test file makes objects and calls the methods for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab04.py 1\n\"\"\"\n\n\nclass Rectangle:\n    \"\"\"A rectangle. r = Rectangle(3, 4) -> r.area() is 12.\"\"\"\n\n    def __init__(self, width, height):\n        \"\"\"Store width and height as self.width and self.height.\"\"\"\n\n    def area(self):\n        \"\"\"Return width * height.\"\"\"\n\n    def perimeter(self):\n        \"\"\"Return 2 * (width + height).\"\"\"\n\n    def is_square(self):\n        \"\"\"Return True if width and height are the same.\"\"\"\n",
    "2": "\"\"\"\nLab 04, Problem 2 - Bank Account\n\nWrite the methods of the class below. Save this file as lab04_p2.py.\n- Do NOT use input(). The test file makes objects and calls the methods for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab04.py 2\n\"\"\"\n\n\nclass BankAccount:\n    \"\"\"a = BankAccount(\"Ann\") -> a.deposit(100) is 100, a.withdraw(130) is False.\"\"\"\n\n    def __init__(self, owner):\n        \"\"\"Store the owner as self.owner. The balance starts at 0.\"\"\"\n\n    def deposit(self, amount):\n        \"\"\"Add amount to the balance. Return the new balance.\"\"\"\n\n    def withdraw(self, amount):\n        \"\"\"Take amount out only if the balance is big enough. Return True or False.\"\"\"\n\n    def get_balance(self):\n        \"\"\"Return the balance.\"\"\"\n",
    "3": "\"\"\"\nLab 04, Problem 3 - Clock\n\nWrite the methods of the class below. Save this file as lab04_p3.py.\n- Do NOT use input(). The test file makes objects and calls the methods for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab04.py 3\n\"\"\"\n\n\nclass Clock:\n    \"\"\"c = Clock(23, 50); c.tick(15) -> c.show() is \"00:05\".\"\"\"\n\n    def __init__(self, hour, minute):\n        \"\"\"Store the hour (0-23) and the minute (0-59).\"\"\"\n\n    def tick(self, minutes):\n        \"\"\"Move the clock forward by minutes. Return nothing.\"\"\"\n\n    def show(self):\n        \"\"\"Return the time as \"HH:MM\", for example \"09:05\".\"\"\"\n",
    "4": "\"\"\"\nLab 04, Problem 4 - Fraction\n\nWrite the methods of the classes below. Save this file as lab04_p4.py.\n- Do NOT use input(). The test file makes objects and calls the methods for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab04.py 4\n\"\"\"\n\n\nclass Fraction:\n    \"\"\"f = Fraction(3, 4) -> str(f) is \"3/4\", f.to_float() is 0.75.\"\"\"\n\n    def __init__(self, top, bottom):\n        \"\"\"Store top and bottom as self.top and self.bottom.\"\"\"\n\n    def to_float(self):\n        \"\"\"Return top / bottom.\"\"\"\n\n    def add(self, other):\n        \"\"\"Return a NEW Fraction: self + other. Top = a.top*b.bottom + b.top*a.bottom, bottom = a.bottom*b.bottom.\"\"\"\n\n    def __str__(self):\n        \"\"\"Return the text \"top/bottom\", for example \"3/4\".\"\"\"\n",
    "5": "\"\"\"\nLab 04, Problem 5 - Library\n\nWrite the methods of the classes below. Save this file as lab04_p5.py.\n- Do NOT use input(). The test file makes objects and calls the methods for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab04.py 5\n\"\"\"\n\n\nclass Library:\n    \"\"\"lib = Library(\"City\"); lib.add(Book(\"Dune\", 1965)) -> 1.\"\"\"\n\n    def __init__(self, name):\n        \"\"\"Store name as self.name. Start with an empty list of books.\"\"\"\n\n    def add(self, book):\n        \"\"\"Put book in the list. Return how many books the library has now.\"\"\"\n\n    def count_available(self):\n        \"\"\"Return how many books are not borrowed.\"\"\"\n\n    def borrow(self, title):\n        \"\"\"Find the book with this title and borrow it. Return True if it worked, else False.\"\"\"\n\n    def titles_after(self, year):\n        \"\"\"Return a list of the titles of books from after year, in the order they were added.\"\"\"\n\n\nclass Book:\n    \"\"\"b = Book(\"Dune\", 1965) -> b.available is True.\"\"\"\n\n    def __init__(self, title, year):\n        \"\"\"Store title and year. A new book is available (self.available = True).\"\"\"\n\n    def borrow(self):\n        \"\"\"If available: make it not available and return True. Else return False.\"\"\"\n\n    def give_back(self):\n        \"\"\"Make the book available again.\"\"\"\n",
    "6": "\"\"\"\nLab 04, Problem 6 - Football Players\n\nWrite the methods of the classes below. Save this file as lab04_p6.py.\n- Do NOT use input(). The test file makes objects and calls the methods for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab04.py 6\n\"\"\"\n\n\nclass Player:\n    \"\"\"p = Player(\"Ann\", \"Reds\").\"\"\"\n\n    def __init__(self, name, team):\n        \"\"\"Store name and team.\"\"\"\n\n    def is_same_team(self, other):\n        \"\"\"Return True if other plays in the same team.\"\"\"\n\n\nclass FootballPlayer(Player):\n    \"\"\"f = FootballPlayer(\"Messi\", \"Inter\", 10, \"FW\") -> str(f) is \"Messi #10 (FW)\".\"\"\"\n\n    def __init__(self, name, team, number, position):\n        \"\"\"Let Player store name and team (super().__init__). Store number and position.\"\"\"\n\n    def is_same_position(self, other):\n        \"\"\"Return True if other plays in the same position.\"\"\"\n\n    def __str__(self):\n        \"\"\"Return \"name #number (position)\", for example \"Messi #10 (FW)\".\"\"\"\n",
    "7": "\"\"\"\nLab 04, Problem 7 - Vehicles\n\nWrite the methods of the classes below. Save this file as lab04_p7.py.\n- Do NOT use input(). The test file makes objects and calls the methods for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab04.py 7\n\"\"\"\n\n\nclass Vehicle:\n    \"\"\"v = Vehicle(25); v.move() -> \"Moved\", and v.fuel is 15.\"\"\"\n\n    def __init__(self, fuel):\n        \"\"\"Store fuel.\"\"\"\n\n    def refuel(self, amount):\n        \"\"\"Add amount to fuel. Return the fuel now.\"\"\"\n\n    def move(self):\n        \"\"\"Uses 10 fuel: return \"Moved\". Not enough fuel: change nothing and return \"Please add fuel.\".\"\"\"\n\n\nclass Car(Vehicle):\n    \"\"\"c = Car(120); c.move() -> \"Drove\", and c.fuel is 70.\"\"\"\n\n    def move(self):\n        \"\"\"Uses 50 fuel: return \"Drove\". Not enough fuel: change nothing and return \"Please add fuel.\".\"\"\"\n\n\nclass Plane(Vehicle):\n    \"\"\"p = Plane(300); p.move() -> \"Flew\", and p.fuel is 100.\"\"\"\n\n    def move(self):\n        \"\"\"Uses 200 fuel: return \"Flew\". Not enough fuel: change nothing and return \"Please add fuel.\".\"\"\"\n",
    "8": "\"\"\"\nLab 04, Problem 8 - Student Grades\n\nWrite the methods of the classes below. Save this file as lab04_p8.py.\n- Do NOT use input(). The test file makes objects and calls the methods for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab04.py 8\n\"\"\"\n\n\nclass Student:\n    \"\"\"s = Student(\"Ann\", 40, 45) -> s.total() is 85, s.grade() is \"A\".\n\n    Add a class attribute here: PASS_MARK = 50 (one number shared by every student).\n    \"\"\"\n\n    def __init__(self, name, midterm, final):\n        \"\"\"Store name, midterm and final.\"\"\"\n\n    def total(self):\n        \"\"\"Return midterm + final.\"\"\"\n\n    def grade(self):\n        \"\"\"Return \"A\" (80 or more), \"B\" (70 or more), \"C\" (60 or more), \"D\" (50 or more) or \"F\".\"\"\"\n\n    def passed(self):\n        \"\"\"Return True if the total is at least Student.PASS_MARK.\"\"\"\n\n    def __str__(self):\n        \"\"\"Return \"name: total (grade)\", for example \"Ann: 85 (A)\".\"\"\"\n",
    "9": "\"\"\"\nLab 04, Problem 9 - Wallet and Employee\n\nWrite the methods of the classes below. Save this file as lab04_p9.py.\n- Do NOT use input(). The test file makes objects and calls the methods for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab04.py 9\n\"\"\"\n\n\nclass Wallet:\n    \"\"\"w = Wallet(100); w.pay(30) -> True, and w.balance is 70.\"\"\"\n\n    def __init__(self, balance):\n        \"\"\"Store balance.\"\"\"\n\n    def pay(self, amount):\n        \"\"\"If there is enough money: take amount away and return True. Else change nothing and return False.\"\"\"\n\n\nclass Employee:\n    \"\"\"e = Employee(\"Ann\", Wallet(100)) -> e.energy is 50.\"\"\"\n\n    def __init__(self, name, wallet):\n        \"\"\"Store name and wallet. Energy starts at 50.\"\"\"\n\n    def buy(self, price, energy):\n        \"\"\"Pay price from the wallet. If it worked: add energy (100 at most) and return True. Else return False.\"\"\"\n\n    def work(self, hours):\n        \"\"\"Lose 10 energy for each hour (0 at least). Return the energy left.\"\"\"\n",
    "10": "\"\"\"\nLab 04, Problem 10 - Wizard Duel\n\nWrite the methods of the classes below. Save this file as lab04_p10.py.\n- Do NOT use input(). The test file makes objects and calls the methods for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab04.py 10\n\"\"\"\n\n\nclass Wizard:\n    \"\"\"a = Wizard(\"Ann\", 100, 50); a.cast(Fireball(), b) -> True.\"\"\"\n\n    def __init__(self, name, hp, mana):\n        \"\"\"Store name, hp and mana.\"\"\"\n\n    def cast(self, spell, target):\n        \"\"\"Not enough mana for spell.cost: return False. Else pay the mana, let the spell do its work\n        (spell.use(self, target)) and return True.\"\"\"\n\n    def is_alive(self):\n        \"\"\"Return True if hp is more than 0.\"\"\"\n\n\nclass Spell:\n    \"\"\"Every spell has a cost and a use(). Make Spell abstract: nobody can write Spell().\"\"\"\n    cost = 0\n\n    def use(self, caster, target):\n        \"\"\"Every child class writes its own use().\"\"\"\n\n\nclass Fireball(Spell):\n    \"\"\"Costs 20 mana. Takes 30 hp from the target (0 at least).\"\"\"\n    cost = 20\n\n    def use(self, caster, target):\n        \"\"\"Take 30 hp from target. hp never goes below 0.\"\"\"\n\n\nclass Heal(Spell):\n    \"\"\"Costs 15 mana. Gives the caster 25 hp.\"\"\"\n    cost = 15\n\n    def use(self, caster, target):\n        \"\"\"Add 25 hp to caster.\"\"\"\n"
   },
   "test": "\"\"\"\nTests for Lab 04. Do not edit this file.\n\nEach problem has its own file: lab04_p1.py ... lab04_p10.py. Each problem is a class\n(some problems have two or three classes in the same file).\nKeep them in the same folder as this file.\n\nRun all problems:      python test_lab04.py\nRun one problem only:  python test_lab04.py 3\n\"\"\"\n\nimport copy\nimport importlib\nimport math\nimport sys\nimport traceback\n\n\n# Every problem is a class. A test case is:\n#   (arguments for the class, [steps])\n# and a step is (method name, arguments, expected return value).\n# Arguments None means \"read the attribute\" (for example a.owner).\n# ANY means \"any return value is fine\" (for example give_back() returns nothing).\nANY = object()\n\n\nclass New:\n    \"\"\"An object the test makes from YOUR classes, for example New(\"Book\", \"Dune\", 1965).\n\n    name=\"b\" keeps the object so a later step can look at it again: (\"b.available\", None, False).\n    \"\"\"\n\n    def __init__(self, cls, *args, name=None):\n        self.cls, self.args, self.name = cls, args, name\n\n    def __repr__(self):\n        return self.name or \"%s(%s)\" % (self.cls, \", \".join(repr(a) for a in self.args))\n\n\nclass STR:\n    \"\"\"The method must return an object (not a string) that str() turns into this text.\"\"\"\n\n    def __init__(self, text):\n        self.text = text\n\n    def __repr__(self):\n        return \"an object that prints as %r\" % self.text\n\n\n# A case whose steps are CANNOT checks that the class is abstract: making an object must fail.\nCANNOT = \"CANNOT\"\n\nPROBLEMS = [\n    (\"Rectangle\", [\n        ((3, 4), [(\"area\", (), 12), (\"perimeter\", (), 14), (\"is_square\", (), False)]),\n        ((5, 5), [(\"area\", (), 25), (\"perimeter\", (), 20), (\"is_square\", (), True)]),\n        ((2.5, 4), [(\"area\", (), 10.0), (\"perimeter\", (), 13.0)]),\n        ((7, 1), [(\"width\", None, 7), (\"height\", None, 1)]),\n    ]),\n    (\"BankAccount\", [\n        ((\"Ann\",), [(\"owner\", None, \"Ann\"), (\"get_balance\", (), 0)]),\n        ((\"Ann\",), [(\"deposit\", (100,), 100), (\"deposit\", (50,), 150), (\"get_balance\", (), 150)]),\n        ((\"Bo\",), [(\"deposit\", (100,), 100), (\"withdraw\", (30,), True), (\"get_balance\", (), 70)]),\n        ((\"Bo\",), [(\"deposit\", (100,), 100), (\"withdraw\", (130,), False), (\"get_balance\", (), 100)]),\n        ((\"Cy\",), [(\"withdraw\", (1,), False), (\"deposit\", (5,), 5), (\"withdraw\", (5,), True), (\"get_balance\", (), 0)]),\n    ]),\n    (\"Clock\", [\n        ((9, 5), [(\"show\", (), \"09:05\")]),\n        ((9, 5), [(\"tick\", (10,), ANY), (\"show\", (), \"09:15\")]),\n        ((9, 55), [(\"tick\", (10,), ANY), (\"show\", (), \"10:05\")]),\n        ((23, 50), [(\"tick\", (15,), ANY), (\"show\", (), \"00:05\")]),\n        ((0, 0), [(\"tick\", (1500,), ANY), (\"show\", (), \"01:00\")]),\n        ((12, 0), [(\"tick\", (0,), ANY), (\"show\", (), \"12:00\")]),\n    ]),\n    (\"Fraction\", [\n        ((3, 4), [(\"top\", None, 3), (\"bottom\", None, 4), (\"to_float\", (), 0.75), (\"__str__\", (), \"3/4\")]),\n        ((1, 2), [(\"add\", (New(\"Fraction\", 1, 4),), STR(\"6/8\"))]),\n        ((2, 3), [(\"add\", (New(\"Fraction\", 1, 3),), STR(\"9/9\"))]),\n        ((5, 2), [(\"to_float\", (), 2.5), (\"__str__\", (), \"5/2\"), (\"add\", (New(\"Fraction\", 0, 1),), STR(\"5/2\"))]),\n    ]),\n    (\"Library\", [\n        ((\"City\",), [(\"name\", None, \"City\"), (\"count_available\", (), 0), (\"titles_after\", (2000,), [])]),\n        ((\"City\",), [(\"add\", (New(\"Book\", \"Dune\", 1965),), 1), (\"add\", (New(\"Book\", \"Holes\", 1998),), 2),\n                     (\"add\", (New(\"Book\", \"Wonder\", 2012),), 3), (\"count_available\", (), 3),\n                     (\"titles_after\", (1990,), [\"Holes\", \"Wonder\"])]),\n        ((\"City\",), [(\"add\", (New(\"Book\", \"Dune\", 1965, name=\"b\"),), 1), (\"borrow\", (\"Dune\",), True),\n                     (\"b.available\", None, False), (\"count_available\", (), 0), (\"borrow\", (\"Dune\",), False),\n                     (\"borrow\", (\"Emma\",), False)]),\n        ((\"City\",), [(\"add\", (New(\"Book\", \"Dune\", 1965, name=\"b\"),), 1), (\"b.borrow\", (), True), (\"b.borrow\", (), False),\n                     (\"b.give_back\", (), ANY), (\"b.available\", None, True), (\"count_available\", (), 1)]),\n    ]),\n    (\"Player\", [\n        ((\"Ann\", \"Reds\"), [(\"name\", None, \"Ann\"), (\"team\", None, \"Reds\"),\n                           (\"is_same_team\", (New(\"Player\", \"Bo\", \"Reds\"),), True),\n                           (\"is_same_team\", (New(\"Player\", \"Cy\", \"Blues\"),), False)]),\n        (New(\"FootballPlayer\", \"Messi\", \"Inter\", 10, \"FW\"),\n         [(\"name\", None, \"Messi\"), (\"number\", None, 10), (\"__str__\", (), \"Messi #10 (FW)\"),\n          (\"is_same_team\", (New(\"Player\", \"Bo\", \"Inter\"),), True)]),\n        (New(\"FootballPlayer\", \"Ann\", \"Reds\", 4, \"DF\"),\n         [(\"is_same_position\", (New(\"FootballPlayer\", \"Bo\", \"Blues\", 5, \"DF\"),), True),\n          (\"is_same_position\", (New(\"FootballPlayer\", \"Cy\", \"Reds\", 9, \"FW\"),), False)]),\n    ]),\n    (\"Vehicle\", [\n        ((25,), [(\"fuel\", None, 25), (\"move\", (), \"Moved\"), (\"fuel\", None, 15), (\"move\", (), \"Moved\"), (\"move\", (), \"Please add fuel.\")]),\n        (New(\"Car\", 120), [(\"move\", (), \"Drove\"), (\"move\", (), \"Drove\"), (\"fuel\", None, 20), (\"move\", (), \"Please add fuel.\"),\n                           (\"refuel\", (30,), 50), (\"move\", (), \"Drove\"), (\"fuel\", None, 0)]),\n        (New(\"Plane\", 300), [(\"move\", (), \"Flew\"), (\"move\", (), \"Please add fuel.\"), (\"fuel\", None, 100), (\"refuel\", (100,), 200),\n                             (\"move\", (), \"Flew\")]),\n    ]),\n    (\"Student\", [\n        ((\"Ann\", 40, 45), [(\"PASS_MARK\", None, 50), (\"total\", (), 85), (\"grade\", (), \"A\"), (\"passed\", (), True)]),\n        ((\"Bo\", 30, 42), [(\"total\", (), 72), (\"grade\", (), \"B\"), (\"__str__\", (), \"Bo: 72 (B)\")]),\n        ((\"Cy\", 30, 30), [(\"grade\", (), \"C\"), (\"passed\", (), True)]),\n        ((\"Di\", 25, 25), [(\"grade\", (), \"D\"), (\"passed\", (), True)]),\n        ((\"Ed\", 20, 29), [(\"grade\", (), \"F\"), (\"passed\", (), False), (\"__str__\", (), \"Ed: 49 (F)\")]),\n    ]),\n    (\"Wallet\", [\n        ((100,), [(\"balance\", None, 100), (\"pay\", (30,), True), (\"balance\", None, 70), (\"pay\", (80,), False), (\"balance\", None, 70)]),\n        (New(\"Employee\", \"Ann\", New(\"Wallet\", 100, name=\"w\")),\n         [(\"energy\", None, 50), (\"buy\", (40, 20), True), (\"energy\", None, 70), (\"w.balance\", None, 60)]),\n        (New(\"Employee\", \"Bo\", New(\"Wallet\", 30, name=\"w\")),\n         [(\"buy\", (40, 20), False), (\"energy\", None, 50), (\"w.balance\", None, 30)]),\n        (New(\"Employee\", \"Cy\", New(\"Wallet\", 500, name=\"w\")),\n         [(\"buy\", (10, 80), True), (\"energy\", None, 100), (\"work\", (3,), 70), (\"work\", (10,), 0)]),\n    ]),\n    (\"Wizard\", [\n        ((\"Ann\", 100, 50), [(\"hp\", None, 100), (\"mana\", None, 50), (\"is_alive\", (), True)]),\n        ((\"Ann\", 100, 50), [(\"cast\", (New(\"Fireball\"), New(\"Wizard\", \"Bo\", 100, 50, name=\"b\")), True),\n                            (\"mana\", None, 30), (\"b.hp\", None, 70)]),\n        ((\"Ann\", 100, 50), [(\"cast\", (New(\"Heal\"), New(\"Wizard\", \"Bo\", 100, 50, name=\"b\")), True),\n                            (\"hp\", None, 125), (\"mana\", None, 35), (\"b.hp\", None, 100)]),\n        ((\"Ann\", 100, 10), [(\"cast\", (New(\"Fireball\"), New(\"Wizard\", \"Bo\", 100, 50, name=\"b\")), False),\n                            (\"mana\", None, 10), (\"b.hp\", None, 100)]),\n        ((\"Ann\", 100, 100), [(\"cast\", (New(\"Fireball\"), New(\"Wizard\", \"Bo\", 40, 50, name=\"b\")), True),\n                             (\"cast\", (New(\"Fireball\"), New(\"Wizard\", \"Bo\", 40, 50, name=\"b\")), True),\n                             (\"b.hp\", None, 0), (\"b.is_alive\", (), False)]),\n        (New(\"Spell\"), CANNOT),\n    ]),\n]\n\n\ndef same(expected, got):\n    \"\"\"True if `got` is an acceptable answer for `expected`.\"\"\"\n    if expected is ANY:\n        return True\n    if isinstance(expected, STR):\n        return got is not None and not isinstance(got, str) and str(got) == expected.text\n    if expected is None:\n        return got is None\n    if isinstance(expected, bool):\n        return isinstance(got, bool) and got == expected\n    if isinstance(expected, str):\n        return isinstance(got, str) and got == expected\n    if isinstance(expected, (list, tuple)):\n        return (type(got) is type(expected) and len(got) == len(expected)\n                and all(same(e, g) for e, g in zip(expected, got)))\n    if isinstance(expected, dict):\n        return (isinstance(got, dict) and set(got) == set(expected)\n                and all(same(expected[k], got[k]) for k in expected))\n    if isinstance(got, (bool, str, list, tuple, dict)) or got is None:\n        return False\n    if isinstance(got, (int, float)):\n        return math.isclose(got, expected, rel_tol=1e-9, abs_tol=1e-9)\n    return False\n\n\ndef load(number):\n    \"\"\"Import lab04_pN.py. Returns (module, None), or (None, reason).\n\n    reason is None when the file does not exist (the student has not written it yet).\n    A problem with a broken file does not stop the other problems.\n    \"\"\"\n    module_name = \"lab04_p%d\" % number\n    sys.modules.pop(module_name, None)\n    try:\n        return importlib.import_module(module_name), None\n    except ModuleNotFoundError as error:\n        if error.name == module_name:\n            return None, None\n        return None, \"%s: %s\" % (type(error).__name__, error)\n    except Exception as error:  # a syntax error, or a crash while the file loads\n        line = \"\"\n        if not isinstance(error, SyntaxError):\n            frames = [f for f in traceback.extract_tb(error.__traceback__)\n                      if f.filename.endswith(module_name + \".py\")]\n            if frames:\n                line = \" (%s.py, line %d)\" % (module_name, frames[-1].lineno)\n        return None, \"%s: %s%s\" % (type(error).__name__, error, line)\n\n\ndef step_text(var, method, args):\n    if args is None:\n        return \"%s.%s\" % (var, method)\n    return \"%s.%s(%s)\" % (var, method, \", \".join(repr(a) for a in args))\n\n\ndef explain(error):\n    \"\"\"The error, plus a hint for the two most common class mistakes.\"\"\"\n    text = \"%s: %s\" % (type(error).__name__, error)\n    if isinstance(error, TypeError) and \"positional argument\" in str(error) and \"given\" in str(error):\n        text += \"  (did you forget `self` as the first parameter of a method?)\"\n    elif isinstance(error, AttributeError) and \"object has no attribute\" in str(error):\n        text += \"  (did you store it with self.%s = ... in __init__?)\" % (getattr(error, \"name\", None) or \"...\")\n    return text\n\n\ndef check(number, name, cases):\n    title = \"Problem %d: %s\" % (number, name)\n    module, problem = load(number)\n    if module is None and problem is None:\n        print(\"%-24s NO FILE  (lab04_p%d.py not found in this folder)\" % (title, number))\n        return False\n    if module is None:\n        print(\"%-24s FAIL     (could not load lab04_p%d.py)\" % (title, number))\n        print(\"    \" + problem)\n        return False\n    cls = getattr(module, name, None)\n    if cls is None:\n        print(\"%-24s MISSING  (no class named %s in lab04_p%d.py)\" % (title, name, number))\n        return False\n\n    failures = []\n    all_none = True\n    starts = []  # how many failures there were before each case (to know which cases failed)\n    for args, steps in cases:\n        starts.append(len(failures))\n        kept, done = {}, []\n\n        def build(value):\n            \"\"\"Turn New(...) into a real object made from the student's class (lists too).\"\"\"\n            if isinstance(value, (list, tuple)):\n                return type(value)(build(v) for v in value)\n            if not isinstance(value, New):\n                return copy.deepcopy(value)\n            if value.name in kept:\n                return kept[value.name]\n            made = getattr(module, value.cls, None)\n            if made is None:\n                raise NameError(\"there is no class named %s in lab04_p%d.py\" % (value.cls, number))\n            obj = made(*[build(a) for a in value.args])\n            if value.name:\n                kept[value.name] = obj\n                done.append(\"%s = %s(%s)\" % (value.name, value.cls, \", \".join(repr(a) for a in value.args)))\n            return obj\n\n        if isinstance(args, New):\n            this_name, this_args = args.cls, args.args\n        else:\n            this_name, this_args = name, args\n        var = this_name[0].lower()\n        start = \"%s = %s(%s)\" % (var, this_name, \", \".join(repr(a) for a in this_args))\n        if steps is CANNOT:\n            try:\n                build(New(this_name, *this_args))\n            except TypeError:\n                continue  # good: an abstract class cannot make objects\n            except Exception as error:\n                all_none = False\n                failures.append(\"%s -> crashed: %s\" % (start, explain(error)))\n                continue\n            failures.append(\"%s -> worked, but %s must be abstract: (ABC) after the class name and\"\n                            \" @abstractmethod on the method every child class must write\" % (start, this_name))\n            continue\n        try:\n            obj = build(New(this_name, *this_args))\n        except Exception as error:\n            all_none = False\n            failures.append(\"; \".join(done + [start]) + \" -> crashed: \" + explain(error))\n            continue\n        done.append(start)\n        this_cls = type(obj)\n        for method, margs, expected in steps:\n            target, target_cls = obj, this_cls\n            if \".\" in method:  # a step on an object kept with name=\"...\"\n                who, method = method.split(\".\", 1)\n                target, target_cls = kept[who], type(kept[who])\n                call = step_text(who, method, margs)\n            else:\n                call = step_text(var, method, margs)\n            if margs is not None and not callable(getattr(target_cls, method, None)):\n                all_none = False\n                failures.append(\"; \".join(done + [call]) + \" -> the class has no method named %s\"\n                                \" (check the spelling, and that the def is indented inside the class)\" % method)\n                break\n            try:\n                if margs is None:\n                    got = getattr(target, method)\n                else:\n                    got = getattr(target, method)(*build(margs))\n            except Exception as error:\n                if not (margs is None and isinstance(error, AttributeError)):\n                    all_none = False  # a missing attribute in an empty starter file still counts as NOT DONE\n                failures.append(\"; \".join(done + [call]) + \" -> crashed: \" + explain(error))\n                break\n            if expected is not ANY and got is not None:\n                all_none = False\n            if not same(expected, got):\n                if isinstance(expected, STR) and isinstance(got, str):\n                    failures.append(\"; \".join(done + [call]) + \" -> got the text %r: return an object of\"\n                                    \" your class (it prints as %r), not a string\" % (got, expected.text))\n                    break\n                failures.append(\"; \".join(done + [call]) + \" -> expected %r, got %r\" % (expected, got))\n                break\n            done.append(call)\n\n    starts.append(len(failures))\n    marks = \"\".join(\"x\" if starts[i + 1] > starts[i] else \".\" for i in range(len(cases)))\n    if all_none:\n        print(\"%-24s NOT DONE (the methods return None - did you forget `return`?)\" % title)\n        return False\n    if failures:\n        print(\"%-24s FAIL     (%d/%d cases pass)\"\n              % (title, len(cases) - len(failures), len(cases)))\n        print(\"    cases: %s  (. = pass, x = wrong)\" % marks)\n        for line in failures:\n            print(\"    \" + line)\n        return False\n    print(\"%-24s PASS     (%d/%d cases)\" % (title, len(cases), len(cases)))\n    return True\n\n\ndef main():\n    chosen = range(1, len(PROBLEMS) + 1)\n    if len(sys.argv) > 1:\n        try:\n            only = int(sys.argv[1])\n        except ValueError:\n            only = 0\n        if not 1 <= only <= len(PROBLEMS):\n            print(\"Usage: python test_lab04.py [problem number 1-%d]\" % len(PROBLEMS))\n            sys.exit(2)\n        chosen = [only]\n\n    score = 0\n    for number in chosen:\n        name, cases = PROBLEMS[number - 1]\n        if check(number, name, cases):\n            score += 1\n    print(\"-\" * 40)\n    print(\"Score: %d/%d\" % (score, len(chosen)))\n\n\nif __name__ == \"__main__\":\n    main()\n",
   "notebook": false
  },
  "lab05": {
   "id": "lab05",
   "title": "Lab 05 — Arrays",
   "intro": "<p><b>Goal:<\/b> walk along an array, move items inside it, and work with rows and columns.<\/p>\n<p>Like the other labs, you will <b>not<\/b> use <code>input()<\/code>. Each problem is a <b>function<\/b>: it gets its values from its <b>parameters<\/b> and gives the answer back with <b><code>return<\/code><\/b>. A test file calls your functions and checks the answers.<\/p>\n<blockquote><p>Before this lab: the Python guide pages of Module 5 (what an array is, insert and delete, how <code>append<\/code> grows). In this lab a Python <b>list<\/b> plays the part of the array.<\/p><\/blockquote>\n<blockquote><p>This is <b>Lab 05 on this website<\/b>. It is not the course's Lab 4 (Arrays) or Lab 5 notebook. You still do those.<\/p><\/blockquote>\n<h2>How to work<\/h2>\n<p>Each problem has its own file: <code>lab05_p1.py<\/code> for problem 1, <code>lab05_p2.py<\/code> for problem 2, and so on.<\/p>\n<ol><li>Open a problem on the website and press <b>Download lab05_pN.py<\/b>. Open it in IDLE or VS Code.<\/li><li>Draw the array on paper as a row of boxes. Write the index above each box. Do the example by hand and watch which item goes where.<\/li><li>Write the Python. Keep the file name.<\/li><li><p>Run the tests. <b>On the website:<\/b> on the same problem page, press <b>Upload<\/b> and choose your file. The tests run by themselves. <b>On your computer:<\/b> put your files in the same folder as <code>test_lab05.py<\/code>, then run:<\/p>\n<pre><code>python test_lab05.py        # all problems you have files for\npython test_lab05.py 4      # only problem 4<\/code><\/pre><\/li><li>Read every <code>FAIL<\/code> line. It shows the call, the expected answer and your answer. Fix your file and upload it again.<\/li><\/ol>\n<h3>Rules<\/h3>\n<ul><li>No <code>input()<\/code>. No <code>print()<\/code> for the answer — use <code>return<\/code>.<\/li><li>You may change the list you get and return it, or make a new list and return that. Both are fine.<\/li><li>Keep the function names exactly as written.<\/li><li>Do not edit <code>test_lab05.py<\/code>.<\/li><\/ul>\n<h3>What to submit<\/h3>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Problem<\/th><th>Submit<\/th><\/tr><\/thead><tbody><tr><td>1–6<\/td><td><code>lab05_p1.py<\/code> … <code>lab05_p6.py<\/code>, uploaded on each problem page<\/td><\/tr><tr><td>7–8 (optional)<\/td><td><code>lab05_p7.py<\/code> and <code>lab05_p8.py<\/code>, only if you want more practice<\/td><\/tr><\/tbody><\/table><\/div>",
   "problems": [
    {
     "num": 1,
     "title": "Up and Down",
     "when": "",
     "stars": 1.5,
     "speed": false,
     "ta": false,
     "fn": "total_climb",
     "params": [
      "heights"
     ],
     "html": "<p>You walk over some hills. <code>heights<\/code> holds the height of each stop, in order. Going up and going down both count.<\/p>\n<p>Return the <b>total change in height<\/b>: add up the difference between each stop and the next one. Every difference counts as a positive number.<\/p>\n<pre><code class=\"lang-python\">def total_climb(heights):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>total_climb([3, 8, 2])<\/code><\/td><td><code>11<\/code><\/td><\/tr><tr><td><code>total_climb([5, 5, 6])<\/code><\/td><td><code>1<\/code><\/td><\/tr><tr><td><code>total_climb([7])<\/code><\/td><td><code>0<\/code><\/td><\/tr><tr><td><code>total_climb([])<\/code><\/td><td><code>0<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<p>In <code>[3, 8, 2]<\/code>, from 3 to 8 is 5 and from 8 to 2 is 6. The answer is 5 + 6 = 11.<\/p>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Look at two neighbours at a time: the item at index <code>i<\/code> and the item at index <code>i + 1<\/code>.<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>How many pairs of neighbours are there in 3 items? In 4 items? Use that number for your loop, so that <code>i + 1<\/code> never goes past the end. <code>abs()<\/code> makes a number positive.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "[3, 8, 2]"
       ],
       "expect": "11"
      },
      {
       "args": [
        "[5, 5, 6]"
       ],
       "expect": "1"
      },
      {
       "args": [
        "[7]"
       ],
       "expect": "0"
      },
      {
       "args": [
        "[]"
       ],
       "expect": "0"
      },
      {
       "args": [
        "[1, 2, 3, 4]"
       ],
       "expect": "3"
      },
      {
       "args": [
        "[9, 6, 1]"
       ],
       "expect": "8"
      },
      {
       "args": [
        "[-2, 3, -4]"
       ],
       "expect": "12"
      },
      {
       "args": [
        "[4, 4, 4]"
       ],
       "expect": "0"
      }
     ]
    },
    {
     "num": 2,
     "title": "Line to Grid",
     "when": "",
     "stars": 2.0,
     "speed": false,
     "ta": false,
     "fn": "to_grid",
     "params": [
      "data",
      "columns"
     ],
     "html": "<p>A computer keeps a table in memory as one long line: first row 0, then row 1, and so on. Turn the line back into a table.<\/p>\n<p><code>data<\/code> is the line. <code>columns<\/code> is how many items each row has. Return a list of rows, where each row is a list. The items always fill every row.<\/p>\n<pre><code class=\"lang-python\">def to_grid(data, columns):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>to_grid([1, 2, 3, 4, 5, 6], 3)<\/code><\/td><td><code>[[1, 2, 3], [4, 5, 6]]<\/code><\/td><\/tr><tr><td><code>to_grid([1, 2, 3, 4, 5, 6], 2)<\/code><\/td><td><code>[[1, 2], [3, 4], [5, 6]]<\/code><\/td><\/tr><tr><td><code>to_grid([\"a\", \"b\"], 1)<\/code><\/td><td><code>[[\"a\"], [\"b\"]]<\/code><\/td><\/tr><tr><td><code>to_grid([], 4)<\/code><\/td><td><code>[]<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>First find how many rows there are. Then ask: where in <code>data<\/code> does row 0 start? Row 1? Row 2?<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>Use a loop inside a loop: the outer one for the rows, the inner one for the columns. Start a new empty row each time the outer loop goes around. To find an item, count the full rows before it, then the steps inside its own row. It is the same way of thinking as the address of an item in an array.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "[1, 2, 3, 4, 5, 6]",
        "3"
       ],
       "expect": "[[1, 2, 3], [4, 5, 6]]"
      },
      {
       "args": [
        "[1, 2, 3, 4, 5, 6]",
        "2"
       ],
       "expect": "[[1, 2], [3, 4], [5, 6]]"
      },
      {
       "args": [
        "['a', 'b']",
        "1"
       ],
       "expect": "[['a'], ['b']]"
      },
      {
       "args": [
        "[]",
        "4"
       ],
       "expect": "[]"
      },
      {
       "args": [
        "[7, 8, 9]",
        "3"
       ],
       "expect": "[[7, 8, 9]]"
      },
      {
       "args": [
        "[5]",
        "1"
       ],
       "expect": "[[5]]"
      },
      {
       "args": [
        "[0, 0, 1, 1, 0, 0, 1, 1]",
        "4"
       ],
       "expect": "[[0, 0, 1, 1], [0, 0, 1, 1]]"
      }
     ]
    },
    {
     "num": 3,
     "title": "Add to the Menu",
     "when": "",
     "stars": 2.5,
     "speed": false,
     "ta": false,
     "fn": "insert_at",
     "params": [
      "data",
      "size",
      "k",
      "value"
     ],
     "html": "<p>A menu board has a fixed number of places. The dishes stand together at the front. The free places at the end hold <code>None<\/code>.<\/p>\n<p>Put <code>value<\/code> at index <code>k<\/code>. The dishes from index <code>k<\/code> on each move <b>one place to the right<\/b>.<\/p>\n<ul><li><code>data<\/code> is the board, and <code>size<\/code> is how many dishes are on it now.<\/li><li>There is always at least one free place.<\/li><li><code>k<\/code> goes from <code>0<\/code> to <code>size<\/code>. When <code>k<\/code> is <code>size<\/code>, the new dish goes after the last one.<\/li><\/ul>\n<p>Return the board. Its length stays the same.<\/p>\n<pre><code class=\"lang-python\">def insert_at(data, size, k, value):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>insert_at([\"rice\", \"soup\", \"cake\", None], 3, 1, \"fish\")<\/code><\/td><td><code>[\"rice\", \"fish\", \"soup\", \"cake\"]<\/code><\/td><\/tr><tr><td><code>insert_at([\"rice\", \"soup\", None, None], 2, 2, \"tea\")<\/code><\/td><td><code>[\"rice\", \"soup\", \"tea\", None]<\/code><\/td><\/tr><tr><td><code>insert_at([None, None], 0, 0, \"egg\")<\/code><\/td><td><code>[\"egg\", None]<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Make room first, then put the new dish in. Try it on paper with three coins in a row of four boxes: which coin must move first, so that no two coins land in the same box?<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>If you move the dish at index <code>k<\/code> first, it lands on the next dish and that one is lost. So begin at the other end. <code>range<\/code> can count down when its third number is <code>-1<\/code>. Check by hand where your loop stops.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "['rice', 'soup', 'cake', None]",
        "3",
        "1",
        "'fish'"
       ],
       "expect": "['rice', 'fish', 'soup', 'cake']"
      },
      {
       "args": [
        "['rice', 'soup', None, None]",
        "2",
        "2",
        "'tea'"
       ],
       "expect": "['rice', 'soup', 'tea', None]"
      },
      {
       "args": [
        "[None, None]",
        "0",
        "0",
        "'egg'"
       ],
       "expect": "['egg', None]"
      },
      {
       "args": [
        "['a', 'b', 'c', None, None]",
        "3",
        "0",
        "'z'"
       ],
       "expect": "['z', 'a', 'b', 'c', None]"
      },
      {
       "args": [
        "['a', 'b', 'c', None]",
        "3",
        "2",
        "'z'"
       ],
       "expect": "['a', 'b', 'z', 'c']"
      },
      {
       "args": [
        "[10, 20, 30, 40, None, None]",
        "4",
        "1",
        "15"
       ],
       "expect": "[10, 15, 20, 30, 40, None]"
      },
      {
       "args": [
        "[5, 5, None]",
        "2",
        "1",
        "5"
       ],
       "expect": "[5, 5, 5]"
      },
      {
       "args": [
        "[None]",
        "0",
        "0",
        "1"
       ],
       "expect": "[1]"
      }
     ]
    },
    {
     "num": 4,
     "title": "Off the Menu",
     "when": "",
     "stars": 2.0,
     "speed": false,
     "ta": false,
     "fn": "remove_at",
     "params": [
      "data",
      "size",
      "k"
     ],
     "html": "<p>The same kind of board as problem 3. The dish at index <code>k<\/code> is sold out. Take it off, and move every dish after it <b>one place to the left<\/b>, so there is no gap.<\/p>\n<ul><li><code>size<\/code> is how many dishes are on the board now. It is at least 1.<\/li><li><code>k<\/code> goes from <code>0<\/code> to <code>size - 1<\/code>.<\/li><li>The place that becomes free at the end holds <code>None<\/code>.<\/li><\/ul>\n<p>Return the board. Its length stays the same.<\/p>\n<pre><code class=\"lang-python\">def remove_at(data, size, k):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>remove_at([\"rice\", \"fish\", \"soup\", None], 3, 1)<\/code><\/td><td><code>[\"rice\", \"soup\", None, None]<\/code><\/td><\/tr><tr><td><code>remove_at([\"rice\", \"fish\", \"soup\"], 3, 0)<\/code><\/td><td><code>[\"fish\", \"soup\", None]<\/code><\/td><\/tr><tr><td><code>remove_at([\"egg\", None], 1, 0)<\/code><\/td><td><code>[None, None]<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>This is problem 3 the other way around. Which dish moves first this time?<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>Each place from <code>k<\/code> on takes the dish from the place on its right. The last dish has nothing on its right, so stop before it. After the loop, look at the board: one dish is there twice. What should be in that place?<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "['rice', 'fish', 'soup', None]",
        "3",
        "1"
       ],
       "expect": "['rice', 'soup', None, None]"
      },
      {
       "args": [
        "['rice', 'fish', 'soup']",
        "3",
        "0"
       ],
       "expect": "['fish', 'soup', None]"
      },
      {
       "args": [
        "['egg', None]",
        "1",
        "0"
       ],
       "expect": "[None, None]"
      },
      {
       "args": [
        "['a', 'b', 'c', 'd']",
        "4",
        "3"
       ],
       "expect": "['a', 'b', 'c', None]"
      },
      {
       "args": [
        "['a', 'b', 'c', None, None]",
        "3",
        "2"
       ],
       "expect": "['a', 'b', None, None, None]"
      },
      {
       "args": [
        "[10, 20, 30, 40, 50, None]",
        "5",
        "1"
       ],
       "expect": "[10, 30, 40, 50, None, None]"
      },
      {
       "args": [
        "[5, 5, 7]",
        "3",
        "1"
       ],
       "expect": "[5, 7, None]"
      },
      {
       "args": [
        "[1]",
        "1",
        "0"
       ],
       "expect": "[None]"
      }
     ]
    },
    {
     "num": 5,
     "title": "Zeros to the End",
     "when": "",
     "stars": 2.5,
     "speed": false,
     "ta": false,
     "fn": "zeros_to_end",
     "params": [
      "data"
     ],
     "html": "<p>Move every <code>0<\/code> to the end of the list. The other numbers keep their order.<\/p>\n<pre><code class=\"lang-python\">def zeros_to_end(data):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>zeros_to_end([0, 5, 0, 3, 8])<\/code><\/td><td><code>[5, 3, 8, 0, 0]<\/code><\/td><\/tr><tr><td><code>zeros_to_end([4, 0, -2])<\/code><\/td><td><code>[4, -2, 0]<\/code><\/td><\/tr><tr><td><code>zeros_to_end([0, 0])<\/code><\/td><td><code>[0, 0]<\/code><\/td><\/tr><tr><td><code>zeros_to_end([])<\/code><\/td><td><code>[]<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Walk along the list once. When you meet a number that is not 0, where should it go? Keep that place in a variable.<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>The variable starts at the front and moves one step only when you put a number there. When the walk ends, it tells you how many numbers are not 0. What must fill the rest of the list?<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "[0, 5, 0, 3, 8]"
       ],
       "expect": "[5, 3, 8, 0, 0]"
      },
      {
       "args": [
        "[4, 0, -2]"
       ],
       "expect": "[4, -2, 0]"
      },
      {
       "args": [
        "[0, 0]"
       ],
       "expect": "[0, 0]"
      },
      {
       "args": [
        "[]"
       ],
       "expect": "[]"
      },
      {
       "args": [
        "[1, 2, 3]"
       ],
       "expect": "[1, 2, 3]"
      },
      {
       "args": [
        "[0, 0, 1]"
       ],
       "expect": "[1, 0, 0]"
      },
      {
       "args": [
        "[1, 0, 0]"
       ],
       "expect": "[1, 0, 0]"
      },
      {
       "args": [
        "[0, 2, 2, 0, 1, 0, 2]"
       ],
       "expect": "[2, 2, 1, 2, 0, 0, 0]"
      }
     ]
    },
    {
     "num": 6,
     "title": "Merge Two Lines",
     "when": "",
     "stars": 3.0,
     "speed": false,
     "ta": false,
     "fn": "merge_sorted",
     "params": [
      "a",
      "b"
     ],
     "html": "<p>Two lines of children each stand from short to tall. Make <b>one<\/b> line that is also from short to tall.<\/p>\n<p><code>a<\/code> and <code>b<\/code> are lists of numbers, already in order from small to big. Return one list with all the numbers, in order from small to big. The two lists can have different lengths, and one can be empty.<\/p>\n<pre><code class=\"lang-python\">def merge_sorted(a, b):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>merge_sorted([1, 4, 9], [2, 4, 10])<\/code><\/td><td><code>[1, 2, 4, 4, 9, 10]<\/code><\/td><\/tr><tr><td><code>merge_sorted([5], [1, 2, 3])<\/code><\/td><td><code>[1, 2, 3, 5]<\/code><\/td><\/tr><tr><td><code>merge_sorted([], [6, 7])<\/code><\/td><td><code>[6, 7]<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<p>Both lists are already in order. Use that: you do not need to sort anything.<\/p>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Only the first child of each line can be the shortest one left. Compare these two, take the shorter one, and look again.<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>Use two index variables, one for each list. Only the list you took from moves on. At some point one list has nothing left. What do you do with the rest of the other list?<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "[1, 4, 9]",
        "[2, 4, 10]"
       ],
       "expect": "[1, 2, 4, 4, 9, 10]"
      },
      {
       "args": [
        "[5]",
        "[1, 2, 3]"
       ],
       "expect": "[1, 2, 3, 5]"
      },
      {
       "args": [
        "[]",
        "[6, 7]"
       ],
       "expect": "[6, 7]"
      },
      {
       "args": [
        "[6, 7]",
        "[]"
       ],
       "expect": "[6, 7]"
      },
      {
       "args": [
        "[]",
        "[]"
       ],
       "expect": "[]"
      },
      {
       "args": [
        "[1, 2, 3]",
        "[4, 5]"
       ],
       "expect": "[1, 2, 3, 4, 5]"
      },
      {
       "args": [
        "[2, 2]",
        "[2]"
       ],
       "expect": "[2, 2, 2]"
      },
      {
       "args": [
        "[-5, 0, 8]",
        "[-7, -5, 20, 30]"
       ],
       "expect": "[-7, -5, -5, 0, 8, 20, 30]"
      }
     ]
    },
    {
     "num": 7,
     "title": "Best Day to Sell",
     "when": "optional",
     "stars": 3.0,
     "speed": false,
     "ta": false,
     "fn": "best_profit",
     "params": [
      "prices"
     ],
     "html": "<p><code>prices<\/code> holds the price of one gold coin on each day. You buy one coin on one day and sell it on a <b>later<\/b> day.<\/p>\n<p>Return the biggest profit you can make. If you cannot make a profit, return <code>0<\/code>. An empty list gives <code>0<\/code> too.<\/p>\n<pre><code class=\"lang-python\">def best_profit(prices):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>best_profit([30, 12, 25, 9, 20])<\/code><\/td><td><code>13<\/code><\/td><\/tr><tr><td><code>best_profit([10, 8, 5])<\/code><\/td><td><code>0<\/code><\/td><\/tr><tr><td><code>best_profit([4])<\/code><\/td><td><code>0<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<p>In the first example, buy at 12 and sell at 25: 25 − 12 = 13. The lowest price is 9, but after it the best price is only 20, so that profit is 11.<\/p>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Stand on one day and say: \"I sell today.\" Which earlier day was the best day to buy?<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>Walk through the days once and remember two things: the lowest price so far, and the best profit so far. Think about what each new day can change.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "[30, 12, 25, 9, 20]"
       ],
       "expect": "13"
      },
      {
       "args": [
        "[10, 8, 5]"
       ],
       "expect": "0"
      },
      {
       "args": [
        "[4]"
       ],
       "expect": "0"
      },
      {
       "args": [
        "[]"
       ],
       "expect": "0"
      },
      {
       "args": [
        "[1, 6]"
       ],
       "expect": "5"
      },
      {
       "args": [
        "[5, 1, 4, 9]"
       ],
       "expect": "8"
      },
      {
       "args": [
        "[3, 10, 1, 5]"
       ],
       "expect": "7"
      },
      {
       "args": [
        "[6, 6, 6]"
       ],
       "expect": "0"
      }
     ]
    },
    {
     "num": 8,
     "title": "Turn the Picture",
     "when": "optional",
     "stars": 3.5,
     "speed": false,
     "ta": false,
     "fn": "rotate_right",
     "params": [
      "grid"
     ],
     "html": "<p>A picture is a list of rows. Turn it <b>90 degrees to the right<\/b>, like you turn a photo on your phone. Return the new picture.<\/p>\n<p>Every row has the same length, and there is at least one row and one column. The picture does not have to be a square.<\/p>\n<pre><code class=\"lang-python\">def rotate_right(grid):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>rotate_right([[1, 2, 3], [4, 5, 6]])<\/code><\/td><td><code>[[4, 1], [5, 2], [6, 3]]<\/code><\/td><\/tr><tr><td><code>rotate_right([[1, 2], [3, 4]])<\/code><\/td><td><code>[[3, 1], [4, 2]]<\/code><\/td><\/tr><tr><td><code>rotate_right([[7, 8, 9]])<\/code><\/td><td><code>[[7], [8], [9]]<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Write the numbers on paper and turn the paper. Where does the left column go? Is it read from the top or from the bottom?<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>How many rows does the new picture have? Build it one new row at a time. Each new row comes from one old column. Decide which way you walk along that column.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "[[1, 2, 3], [4, 5, 6]]"
       ],
       "expect": "[[4, 1], [5, 2], [6, 3]]"
      },
      {
       "args": [
        "[[1, 2], [3, 4]]"
       ],
       "expect": "[[3, 1], [4, 2]]"
      },
      {
       "args": [
        "[[7, 8, 9]]"
       ],
       "expect": "[[7], [8], [9]]"
      },
      {
       "args": [
        "[[1], [2], [3]]"
       ],
       "expect": "[[3, 2, 1]]"
      },
      {
       "args": [
        "[[5]]"
       ],
       "expect": "[[5]]"
      },
      {
       "args": [
        "[[1, 2, 3], [4, 5, 6], [7, 8, 9]]"
       ],
       "expect": "[[7, 4, 1], [8, 5, 2], [9, 6, 3]]"
      }
     ]
    }
   ],
   "starters": {
    "1": "\"\"\"\nLab 05, Problem 1 - Up and Down\n\nWrite the body of the function below. Save this file as lab05_p1.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab05.py 1\n\"\"\"\n\n\ndef total_climb(heights):\n    \"\"\"Return the total change in height between each stop and the next one.\n\n    total_climb([3, 8, 2]) -> 11\n    Going up and going down both count as positive numbers.\n    \"\"\"\n",
    "2": "\"\"\"\nLab 05, Problem 2 - Line to Grid\n\nWrite the body of the function below. Save this file as lab05_p2.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab05.py 2\n\"\"\"\n\n\ndef to_grid(data, columns):\n    \"\"\"Return data as a list of rows. Each row has `columns` items.\n\n    to_grid([1, 2, 3, 4, 5, 6], 3) -> [[1, 2, 3], [4, 5, 6]]\n    \"\"\"\n",
    "3": "\"\"\"\nLab 05, Problem 3 - Add to the Menu\n\nWrite the body of the function below. Save this file as lab05_p3.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab05.py 3\n\"\"\"\n\n\ndef insert_at(data, size, k, value):\n    \"\"\"Put value at index k. The items from index k on move one place to the right.\n\n    insert_at([\"rice\", \"soup\", \"cake\", None], 3, 1, \"fish\") -> [\"rice\", \"fish\", \"soup\", \"cake\"]\n    size is how many places are used. The free places hold None.\n    \"\"\"\n",
    "4": "\"\"\"\nLab 05, Problem 4 - Off the Menu\n\nWrite the body of the function below. Save this file as lab05_p4.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab05.py 4\n\"\"\"\n\n\ndef remove_at(data, size, k):\n    \"\"\"Take out the item at index k. The items after it move one place to the left.\n\n    remove_at([\"rice\", \"fish\", \"soup\", None], 3, 1) -> [\"rice\", \"soup\", None, None]\n    size is how many places are used. The free places hold None.\n    \"\"\"\n",
    "5": "\"\"\"\nLab 05, Problem 5 - Zeros to the End\n\nWrite the body of the function below. Save this file as lab05_p5.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab05.py 5\n\"\"\"\n\n\ndef zeros_to_end(data):\n    \"\"\"Move every 0 to the end. The other numbers keep their order.\n\n    zeros_to_end([0, 5, 0, 3, 8]) -> [5, 3, 8, 0, 0]\n    \"\"\"\n",
    "6": "\"\"\"\nLab 05, Problem 6 - Merge Two Lines\n\nWrite the body of the function below. Save this file as lab05_p6.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab05.py 6\n\"\"\"\n\n\ndef merge_sorted(a, b):\n    \"\"\"Return one list, from small to big, with all the numbers of a and b.\n\n    merge_sorted([1, 4, 9], [2, 4, 10]) -> [1, 2, 4, 4, 9, 10]\n    a and b are already in order from small to big.\n    \"\"\"\n",
    "7": "\"\"\"\nLab 05, Problem 7 - Best Day to Sell (optional)\n\nWrite the body of the function below. Save this file as lab05_p7.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab05.py 7\n\"\"\"\n\n\ndef best_profit(prices):\n    \"\"\"Return the biggest profit from buying on one day and selling on a later day.\n\n    best_profit([30, 12, 25, 9, 20]) -> 13\n    Return 0 if you cannot make a profit.\n    \"\"\"\n",
    "8": "\"\"\"\nLab 05, Problem 8 - Turn the Picture (optional)\n\nWrite the body of the function below. Save this file as lab05_p8.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab05.py 8\n\"\"\"\n\n\ndef rotate_right(grid):\n    \"\"\"Return the picture turned 90 degrees to the right.\n\n    rotate_right([[1, 2, 3], [4, 5, 6]]) -> [[4, 1], [5, 2], [6, 3]]\n    \"\"\"\n"
   },
   "test": "\"\"\"\nTests for Lab 05. Do not edit this file.\n\nEach problem has its own file: lab05_p1.py ... lab05_p8.py.\nKeep them in the same folder as this file.\n\nRun all problems:      python test_lab05.py\nRun one problem only:  python test_lab05.py 3\n\"\"\"\n\nimport copy\nimport importlib\nimport math\nimport sys\nimport traceback\n\n\n# (function name, list of (arguments, expected return value))\nPROBLEMS = [\n    (\"total_climb\", [\n        (([3, 8, 2],), 11),\n        (([5, 5, 6],), 1),\n        (([7],), 0),\n        (([],), 0),\n        (([1, 2, 3, 4],), 3),\n        (([9, 6, 1],), 8),\n        (([-2, 3, -4],), 12),\n        (([4, 4, 4],), 0),\n    ]),\n    (\"to_grid\", [\n        (([1, 2, 3, 4, 5, 6], 3), [[1, 2, 3], [4, 5, 6]]),\n        (([1, 2, 3, 4, 5, 6], 2), [[1, 2], [3, 4], [5, 6]]),\n        (([\"a\", \"b\"], 1), [[\"a\"], [\"b\"]]),\n        (([], 4), []),\n        (([7, 8, 9], 3), [[7, 8, 9]]),\n        (([5], 1), [[5]]),\n        (([0, 0, 1, 1, 0, 0, 1, 1], 4), [[0, 0, 1, 1], [0, 0, 1, 1]]),\n    ]),\n    (\"insert_at\", [\n        (([\"rice\", \"soup\", \"cake\", None], 3, 1, \"fish\"), [\"rice\", \"fish\", \"soup\", \"cake\"]),\n        (([\"rice\", \"soup\", None, None], 2, 2, \"tea\"), [\"rice\", \"soup\", \"tea\", None]),\n        (([None, None], 0, 0, \"egg\"), [\"egg\", None]),\n        (([\"a\", \"b\", \"c\", None, None], 3, 0, \"z\"), [\"z\", \"a\", \"b\", \"c\", None]),\n        (([\"a\", \"b\", \"c\", None], 3, 2, \"z\"), [\"a\", \"b\", \"z\", \"c\"]),\n        (([10, 20, 30, 40, None, None], 4, 1, 15), [10, 15, 20, 30, 40, None]),\n        (([5, 5, None], 2, 1, 5), [5, 5, 5]),\n        (([None], 0, 0, 1), [1]),\n    ]),\n    (\"remove_at\", [\n        (([\"rice\", \"fish\", \"soup\", None], 3, 1), [\"rice\", \"soup\", None, None]),\n        (([\"rice\", \"fish\", \"soup\"], 3, 0), [\"fish\", \"soup\", None]),\n        (([\"egg\", None], 1, 0), [None, None]),\n        (([\"a\", \"b\", \"c\", \"d\"], 4, 3), [\"a\", \"b\", \"c\", None]),\n        (([\"a\", \"b\", \"c\", None, None], 3, 2), [\"a\", \"b\", None, None, None]),\n        (([10, 20, 30, 40, 50, None], 5, 1), [10, 30, 40, 50, None, None]),\n        (([5, 5, 7], 3, 1), [5, 7, None]),\n        (([1], 1, 0), [None]),\n    ]),\n    (\"zeros_to_end\", [\n        (([0, 5, 0, 3, 8],), [5, 3, 8, 0, 0]),\n        (([4, 0, -2],), [4, -2, 0]),\n        (([0, 0],), [0, 0]),\n        (([],), []),\n        (([1, 2, 3],), [1, 2, 3]),\n        (([0, 0, 1],), [1, 0, 0]),\n        (([1, 0, 0],), [1, 0, 0]),\n        (([0, 2, 2, 0, 1, 0, 2],), [2, 2, 1, 2, 0, 0, 0]),\n    ]),\n    (\"merge_sorted\", [\n        (([1, 4, 9], [2, 4, 10]), [1, 2, 4, 4, 9, 10]),\n        (([5], [1, 2, 3]), [1, 2, 3, 5]),\n        (([], [6, 7]), [6, 7]),\n        (([6, 7], []), [6, 7]),\n        (([], []), []),\n        (([1, 2, 3], [4, 5]), [1, 2, 3, 4, 5]),\n        (([2, 2], [2]), [2, 2, 2]),\n        (([-5, 0, 8], [-7, -5, 20, 30]), [-7, -5, -5, 0, 8, 20, 30]),\n    ]),\n    (\"best_profit\", [\n        (([30, 12, 25, 9, 20],), 13),\n        (([10, 8, 5],), 0),\n        (([4],), 0),\n        (([],), 0),\n        (([1, 6],), 5),\n        (([5, 1, 4, 9],), 8),\n        (([3, 10, 1, 5],), 7),\n        (([6, 6, 6],), 0),\n    ]),\n    (\"rotate_right\", [\n        (([[1, 2, 3], [4, 5, 6]],), [[4, 1], [5, 2], [6, 3]]),\n        (([[1, 2], [3, 4]],), [[3, 1], [4, 2]]),\n        (([[7, 8, 9]],), [[7], [8], [9]]),\n        (([[1], [2], [3]],), [[3, 2, 1]]),\n        (([[5]],), [[5]]),\n        (([[1, 2, 3], [4, 5, 6], [7, 8, 9]],), [[7, 4, 1], [8, 5, 2], [9, 6, 3]]),\n    ]),\n]\n\n\ndef same(expected, got):\n    \"\"\"True if `got` is an acceptable answer for `expected`.\"\"\"\n    if expected is None:  # a free place in the array\n        return got is None\n    if isinstance(expected, bool):\n        return isinstance(got, bool) and got == expected\n    if isinstance(expected, str):\n        return isinstance(got, str) and got == expected\n    if isinstance(expected, (list, tuple)):\n        return (type(got) is type(expected) and len(got) == len(expected)\n                and all(same(e, g) for e, g in zip(expected, got)))\n    if isinstance(expected, dict):\n        return (isinstance(got, dict) and set(got) == set(expected)\n                and all(same(expected[k], got[k]) for k in expected))\n    if isinstance(got, (bool, str, list, tuple, dict)) or got is None:\n        return False\n    if isinstance(got, (int, float)):\n        return math.isclose(got, expected, rel_tol=1e-9, abs_tol=1e-9)\n    return False\n\n\ndef call_text(name, args):\n    return \"%s(%s)\" % (name, \", \".join(repr(a) for a in args))\n\n\ndef load(number):\n    \"\"\"Import lab05_pN.py. Returns (module, None), or (None, reason).\n\n    reason is None when the file does not exist (the student has not written it yet).\n    A problem with a broken file does not stop the other problems.\n    \"\"\"\n    module_name = \"lab05_p%d\" % number\n    sys.modules.pop(module_name, None)\n    try:\n        return importlib.import_module(module_name), None\n    except ModuleNotFoundError as error:\n        if error.name == module_name:\n            return None, None\n        return None, \"%s: %s\" % (type(error).__name__, error)\n    except Exception as error:  # a syntax error, or a crash while the file loads\n        line = \"\"\n        if not isinstance(error, SyntaxError):\n            frames = [f for f in traceback.extract_tb(error.__traceback__)\n                      if f.filename.endswith(module_name + \".py\")]\n            if frames:\n                line = \" (%s.py, line %d)\" % (module_name, frames[-1].lineno)\n        return None, \"%s: %s%s\" % (type(error).__name__, error, line)\n\n\ndef check(number, name, cases):\n    title = \"Problem %d: %s\" % (number, name)\n    module, problem = load(number)\n    if module is None and problem is None:\n        print(\"%-24s NO FILE  (lab05_p%d.py not found in this folder)\" % (title, number))\n        return False\n    if module is None:\n        print(\"%-24s FAIL     (could not load lab05_p%d.py)\" % (title, number))\n        print(\"    \" + problem)\n        return False\n    func = getattr(module, name, None)\n    if func is None:\n        print(\"%-24s MISSING  (no function named %s in lab05_p%d.py)\" % (title, name, number))\n        return False\n\n    failures = []\n    all_none = True\n    starts = []  # how many failures there were before each case (to know which cases failed)\n    for args, expected in cases:\n        starts.append(len(failures))\n        try:\n            got = func(*copy.deepcopy(args))\n        except Exception as error:\n            all_none = False\n            failures.append(\"%s -> crashed: %s: %s\"\n                            % (call_text(name, args), type(error).__name__, error))\n            continue\n        if got is not None:\n            all_none = False\n        if not same(expected, got):\n            failures.append(\"%s -> expected %r, got %r\"\n                            % (call_text(name, args), expected, got))\n\n    starts.append(len(failures))\n    marks = \"\".join(\"x\" if starts[i + 1] > starts[i] else \".\" for i in range(len(cases)))\n    if all_none:\n        print(\"%-24s NOT DONE (returns None - did you forget `return`?)\" % title)\n        return False\n    if failures:\n        print(\"%-24s FAIL     (%d/%d cases pass)\"\n              % (title, len(cases) - len(failures), len(cases)))\n        print(\"    cases: %s  (. = pass, x = wrong)\" % marks)\n        for line in failures:\n            print(\"    \" + line)\n        return False\n    print(\"%-24s PASS     (%d/%d cases)\" % (title, len(cases), len(cases)))\n    return True\n\n\ndef main():\n    chosen = range(1, len(PROBLEMS) + 1)\n    if len(sys.argv) > 1:\n        try:\n            only = int(sys.argv[1])\n        except ValueError:\n            only = 0\n        if not 1 <= only <= len(PROBLEMS):\n            print(\"Usage: python test_lab05.py [problem number 1-%d]\" % len(PROBLEMS))\n            sys.exit(2)\n        chosen = [only]\n\n    score = 0\n    for number in chosen:\n        name, cases = PROBLEMS[number - 1]\n        if check(number, name, cases):\n            score += 1\n    print(\"-\" * 40)\n    print(\"Score: %d/%d\" % (score, len(chosen)))\n\n\nif __name__ == \"__main__\":\n    main()\n",
   "notebook": false
  },
  "lab06": {
   "id": "lab06",
   "title": "Lab 06 — Binary Search",
   "intro": "<p><b>Goal:<\/b> search a list one by one, and search a sorted list by cutting it in half.<\/p>\n<p>Like the other labs, you will <b>not<\/b> use <code>input()<\/code>. Each problem is a <b>function<\/b>: it gets its values from its <b>parameters<\/b> and gives the answer back with <b><code>return<\/code><\/b>. A test file calls your functions and checks the answers.<\/p>\n<blockquote><p>Before this lab: the Python guide pages of Module 6 (linear search, binary search, counting the steps).<\/p><\/blockquote>\n<blockquote><p>This is <b>Lab 06 on this website<\/b>. It is not the course's Lab 5 (Searching) or Lab 6 notebook. You still do those.<\/p><\/blockquote>\n<blockquote><p>In this lab, \"not found\" is <b><code>-1<\/code><\/b>. In the course's Lab 5 notebook it is <code>False<\/code>.<\/p><\/blockquote>\n<h2>How to work<\/h2>\n<p>Each problem has its own file: <code>lab06_p1.py<\/code> for problem 1, <code>lab06_p2.py<\/code> for problem 2, and so on.<\/p>\n<ol><li>Open a problem on the website and press <b>Download lab06_pN.py<\/b>. Open it in IDLE or VS Code.<\/li><li>Do the example by hand first. Write <code>low<\/code>, <code>high<\/code> and <code>mid<\/code> on paper after every look.<\/li><li>Write the Python. Keep the file name.<\/li><li><p>Run the tests. <b>On the website:<\/b> on the same problem page, press <b>Upload<\/b> and choose your file. The tests run by themselves. <b>On your computer:<\/b> put your files in the same folder as <code>test_lab06.py<\/code>, then run:<\/p>\n<pre><code>python test_lab06.py        # all problems you have files for\npython test_lab06.py 4      # only problem 4<\/code><\/pre><\/li><li>Read every <code>FAIL<\/code> line. It shows the call, the expected answer and your answer. Fix your file and upload it again.<\/li><\/ol>\n<h3>Rules<\/h3>\n<ul><li>No <code>input()<\/code>. No <code>print()<\/code> for the answer — use <code>return<\/code>.<\/li><li>Problems 1 and 2 walk along the list. Problems 3 to 8 are practice for binary search: cut in half, do not walk. In problems 4 to 6 the tests count your looks at the list.<\/li><li>Keep the function names exactly as written.<\/li><li>Do not edit <code>test_lab06.py<\/code>.<\/li><\/ul>\n<h3>What to submit<\/h3>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Problem<\/th><th>Submit<\/th><\/tr><\/thead><tbody><tr><td>1–6<\/td><td><code>lab06_p1.py<\/code> … <code>lab06_p6.py<\/code>, uploaded on each problem page<\/td><\/tr><tr><td>7–8 (optional)<\/td><td><code>lab06_p7.py<\/code> and <code>lab06_p8.py<\/code>, only if you want more practice<\/td><\/tr><\/tbody><\/table><\/div>",
   "problems": [
    {
     "num": 1,
     "title": "Last Seen",
     "when": "",
     "stars": 1.5,
     "speed": false,
     "ta": false,
     "fn": "last_seen",
     "params": [
      "data",
      "target"
     ],
     "html": "<p>A door writes down the name of every person who comes in, in order. <code>data<\/code> is that list. When did <code>target<\/code> come in for the <b>last<\/b> time?<\/p>\n<p>Return the <b>index<\/b> of the last place where <code>target<\/code> is. If it is not in the list, return <code>-1<\/code>. The names are in no order.<\/p>\n<pre><code class=\"lang-python\">def last_seen(data, target):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>last_seen([\"Ann\", \"Bo\", \"Ann\", \"Cy\"], \"Ann\")<\/code><\/td><td><code>2<\/code><\/td><\/tr><tr><td><code>last_seen([\"Ann\", \"Bo\"], \"Bo\")<\/code><\/td><td><code>1<\/code><\/td><\/tr><tr><td><code>last_seen([\"Ann\", \"Bo\"], \"Dee\")<\/code><\/td><td><code>-1<\/code><\/td><\/tr><tr><td><code>last_seen([], \"Ann\")<\/code><\/td><td><code>-1<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>A normal linear search stops at the first one it meets. Here you need the last one. Is it still right to stop at the first one?<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>There are two good ways. Go to the end and remember the newest index you found. Or begin at the end and walk to the front: <code>range<\/code> can count down when its third number is <code>-1<\/code>. What does your function return when nothing was found?<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "['Ann', 'Bo', 'Ann', 'Cy']",
        "'Ann'"
       ],
       "expect": "2"
      },
      {
       "args": [
        "['Ann', 'Bo']",
        "'Bo'"
       ],
       "expect": "1"
      },
      {
       "args": [
        "['Ann', 'Bo']",
        "'Dee'"
       ],
       "expect": "-1"
      },
      {
       "args": [
        "[]",
        "'Ann'"
       ],
       "expect": "-1"
      },
      {
       "args": [
        "[5, 5, 5]",
        "5"
       ],
       "expect": "2"
      },
      {
       "args": [
        "[7, 1, 2]",
        "7"
       ],
       "expect": "0"
      },
      {
       "args": [
        "[1, 2, 3, 4]",
        "9"
       ],
       "expect": "-1"
      },
      {
       "args": [
        "[0, 1, 0, 1, 1, 0, 2]",
        "1"
       ],
       "expect": "4"
      }
     ]
    },
    {
     "num": 2,
     "title": "Is It in Order?",
     "when": "",
     "stars": 1.5,
     "speed": false,
     "ta": false,
     "fn": "in_order",
     "params": [
      "data"
     ],
     "html": "<p>Binary search needs a list that is in order. Write a check for that.<\/p>\n<p>Return <code>True<\/code> if the items go from small to big. Two equal items next to each other are fine. Return <code>False<\/code> if an item is smaller than the one before it. An empty list and a list with one item are in order.<\/p>\n<pre><code class=\"lang-python\">def in_order(data):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>in_order([2, 5, 5, 9])<\/code><\/td><td><code>True<\/code><\/td><\/tr><tr><td><code>in_order([2, 9, 5])<\/code><\/td><td><code>False<\/code><\/td><\/tr><tr><td><code>in_order([4])<\/code><\/td><td><code>True<\/code><\/td><\/tr><tr><td><code>in_order([])<\/code><\/td><td><code>True<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Look at two neighbours at a time. What must be true for every pair?<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>One wrong pair is enough to say <code>False<\/code>. But one good pair is not enough to say <code>True<\/code>. So where does each <code>return<\/code> go: inside the loop or after it?<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "[2, 5, 5, 9]"
       ],
       "expect": "True"
      },
      {
       "args": [
        "[2, 9, 5]"
       ],
       "expect": "False"
      },
      {
       "args": [
        "[4]"
       ],
       "expect": "True"
      },
      {
       "args": [
        "[]"
       ],
       "expect": "True"
      },
      {
       "args": [
        "[1, 2, 3, 0]"
       ],
       "expect": "False"
      },
      {
       "args": [
        "[3, 1, 2]"
       ],
       "expect": "False"
      },
      {
       "args": [
        "[-5, -2, 0, 7]"
       ],
       "expect": "True"
      },
      {
       "args": [
        "[9, 9, 9]"
       ],
       "expect": "True"
      },
      {
       "args": [
        "[1, 3, 2, 4]"
       ],
       "expect": "False"
      }
     ]
    },
    {
     "num": 3,
     "title": "Guess the Number",
     "when": "",
     "stars": 2.5,
     "speed": false,
     "ta": false,
     "fn": "count_guesses",
     "params": [
      "n",
      "secret"
     ],
     "html": "<p>Your friend picks a secret number from <code>1<\/code> to <code>n<\/code>. After every guess, your friend says \"higher\", \"lower\" or \"correct\".<\/p>\n<p>You always guess the <b>middle<\/b> of the numbers that are still possible. If there are two middle numbers, guess the smaller one. Return <b>how many guesses<\/b> you need, with the correct one too.<\/p>\n<p><code>secret<\/code> is always from <code>1<\/code> to <code>n<\/code>.<\/p>\n<pre><code class=\"lang-python\">def count_guesses(n, secret):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>count_guesses(10, 5)<\/code><\/td><td><code>1<\/code><\/td><\/tr><tr><td><code>count_guesses(10, 8)<\/code><\/td><td><code>2<\/code><\/td><\/tr><tr><td><code>count_guesses(10, 10)<\/code><\/td><td><code>4<\/code><\/td><\/tr><tr><td><code>count_guesses(1, 1)<\/code><\/td><td><code>1<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<p>For <code>count_guesses(10, 10)<\/code>, the guesses are 5, 8, 9 and 10.<\/p>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Keep two numbers: the smallest one that is still possible and the biggest one that is still possible. What are they before the first guess?<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>Each time around the loop is one guess: find the middle, count it, then compare it with <code>secret<\/code>. \"Higher\" and \"lower\" each change only one of your two numbers. The guess was wrong, so it is not possible any more. These are the steps from the guide page \"Binary search\", but here there is no list.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "10",
        "5"
       ],
       "expect": "1"
      },
      {
       "args": [
        "10",
        "8"
       ],
       "expect": "2"
      },
      {
       "args": [
        "10",
        "10"
       ],
       "expect": "4"
      },
      {
       "args": [
        "1",
        "1"
       ],
       "expect": "1"
      },
      {
       "args": [
        "100",
        "1"
       ],
       "expect": "6"
      },
      {
       "args": [
        "100",
        "50"
       ],
       "expect": "1"
      },
      {
       "args": [
        "2",
        "2"
       ],
       "expect": "2"
      },
      {
       "args": [
        "1000",
        "1000"
       ],
       "expect": "10"
      },
      {
       "args": [
        "1000000",
        "1"
       ],
       "expect": "19"
      }
     ]
    },
    {
     "num": 4,
     "title": "Where Does It Fit?",
     "when": "",
     "stars": 2.5,
     "speed": false,
     "ta": false,
     "fn": "where_to_insert",
     "params": [
      "data",
      "target"
     ],
     "html": "<p>Books stand on a shelf in order of their number, from small to big. Every number is on the shelf only once. A new book <code>target<\/code> arrives.<\/p>\n<ul><li>If <code>target<\/code> is already on the shelf, return its index.<\/li><li>If not, return the index where it must go, so that the shelf stays in order.<\/li><\/ul>\n<p>Do not change the list. Use binary search. Do not cut the list into slices like <code>data[a:b]<\/code>: move <code>low<\/code> and <code>high<\/code>.<\/p>\n<pre><code class=\"lang-python\">def where_to_insert(data, target):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>where_to_insert([10, 20, 30, 40], 30)<\/code><\/td><td><code>2<\/code><\/td><\/tr><tr><td><code>where_to_insert([10, 20, 30, 40], 25)<\/code><\/td><td><code>2<\/code><\/td><\/tr><tr><td><code>where_to_insert([10, 20, 30, 40], 50)<\/code><\/td><td><code>4<\/code><\/td><\/tr><tr><td><code>where_to_insert([], 5)<\/code><\/td><td><code>0<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<p>In the second example, 25 goes between 20 and 30. It takes index 2, and 30 and 40 move to the right.<\/p>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Do a normal binary search first. If the target is there, you have the answer. If it is not there, the loop ends. Look at <code>low<\/code> and <code>high<\/code> at that moment.<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>Do the second example by hand and write <code>low<\/code> and <code>high<\/code> after every look. Then do it for 5 and for 50. When the loop ends, one of the two is always the place you need. Which one?<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "[10, 20, 30, 40]",
        "30"
       ],
       "expect": "2"
      },
      {
       "args": [
        "[10, 20, 30, 40]",
        "25"
       ],
       "expect": "2"
      },
      {
       "args": [
        "[10, 20, 30, 40]",
        "50"
       ],
       "expect": "4"
      },
      {
       "args": [
        "[]",
        "5"
       ],
       "expect": "0"
      },
      {
       "args": [
        "[10, 20, 30, 40]",
        "5"
       ],
       "expect": "0"
      },
      {
       "args": [
        "[10]",
        "10"
       ],
       "expect": "0"
      },
      {
       "args": [
        "[10]",
        "11"
       ],
       "expect": "1"
      },
      {
       "args": [
        "[1, 3, 5, 7, 9]",
        "8"
       ],
       "expect": "4"
      },
      {
       "args": [
        "[1, 3, 5, 7, 9]",
        "1"
       ],
       "expect": "0"
      },
      {
       "args": [
        "[1, 3, 5, 7, 9]",
        "9"
       ],
       "expect": "4"
      },
      {
       "args": [
        "[0, 1, 2, ... 9999]",
        "5000"
       ],
       "expect": "5000"
      }
     ]
    },
    {
     "num": 5,
     "title": "The First Bad One",
     "when": "",
     "stars": 3.0,
     "speed": false,
     "ta": false,
     "fn": "first_bad",
     "params": [
      "items"
     ],
     "html": "<p>A machine makes cups. At some moment it breaks, and from then on <b>every<\/b> cup is bad. <code>items<\/code> holds <code>\"ok\"<\/code> or <code>\"bad\"<\/code> for each cup, in the order they were made. So all the <code>\"ok\"<\/code> cups come first and all the <code>\"bad\"<\/code> cups come after them.<\/p>\n<p>Return the index of the <b>first<\/b> bad cup. If no cup is bad, return <code>-1<\/code>.<\/p>\n<p>Checking a cup takes a long time, so look at as few cups as you can: use binary search.<\/p>\n<pre><code class=\"lang-python\">def first_bad(items):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>first_bad([\"ok\", \"ok\", \"bad\", \"bad\", \"bad\"])<\/code><\/td><td><code>2<\/code><\/td><\/tr><tr><td><code>first_bad([\"bad\", \"bad\"])<\/code><\/td><td><code>0<\/code><\/td><\/tr><tr><td><code>first_bad([\"ok\", \"ok\", \"ok\"])<\/code><\/td><td><code>-1<\/code><\/td><\/tr><tr><td><code>first_bad([])<\/code><\/td><td><code>-1<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>You look at the middle cup. It is <code>\"ok\"<\/code>: where can the first bad cup be? It is <code>\"bad\"<\/code>: can you be sure that it is the first one?<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>This is new: when you find a bad cup, do <b>not<\/b> stop. It may be the first one, so remember its index in a variable. Then go on searching on its left. What is in that variable at the start, before you have seen a bad cup?<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "['ok', 'ok', 'bad', 'bad', 'bad']"
       ],
       "expect": "2"
      },
      {
       "args": [
        "['bad', 'bad']"
       ],
       "expect": "0"
      },
      {
       "args": [
        "['ok', 'ok', 'ok']"
       ],
       "expect": "-1"
      },
      {
       "args": [
        "[]"
       ],
       "expect": "-1"
      },
      {
       "args": [
        "['bad']"
       ],
       "expect": "0"
      },
      {
       "args": [
        "['ok']"
       ],
       "expect": "-1"
      },
      {
       "args": [
        "['ok', 'bad']"
       ],
       "expect": "1"
      },
      {
       "args": [
        "['ok', 'ok', 'ok', 'ok', 'ok', 'bad']"
       ],
       "expect": "5"
      },
      {
       "args": [
        "['ok', 'bad', 'bad', 'bad', 'bad', 'bad', 'bad']"
       ],
       "expect": "1"
      },
      {
       "args": [
        "['ok' 900 times, then 'bad' 100 times]"
       ],
       "expect": "900"
      }
     ]
    },
    {
     "num": 6,
     "title": "How Many Copies?",
     "when": "",
     "stars": 3.5,
     "speed": false,
     "ta": false,
     "fn": "count_copies",
     "params": [
      "data",
      "target"
     ],
     "html": "<p><code>data<\/code> holds test scores in order, from small to big. The same score can be there many times. Return <b>how many times<\/b> <code>target<\/code> is in the list.<\/p>\n<p>Use the order of the list: equal scores stand next to each other. Do it with binary search, also for the end of the group: the group can be very long.<\/p>\n<pre><code class=\"lang-python\">def count_copies(data, target):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>count_copies([3, 5, 5, 5, 8], 5)<\/code><\/td><td><code>3<\/code><\/td><\/tr><tr><td><code>count_copies([3, 5, 5, 5, 8], 8)<\/code><\/td><td><code>1<\/code><\/td><\/tr><tr><td><code>count_copies([3, 5, 5, 5, 8], 4)<\/code><\/td><td><code>0<\/code><\/td><\/tr><tr><td><code>count_copies([], 1)<\/code><\/td><td><code>0<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>If you know the index of the first copy and the index of the last copy, how many copies are there? Try it with the first example: the first is at 1 and the last is at 3.<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>Do two searches. The first one is like problem 5: when you find the target, remember the index and go on to the <b>left<\/b>. The second one finds the last copy: remember the index and go on to the <b>right<\/b>. If the first search finds nothing, you already know the answer. You may write a second function in the same file and call it from <code>count_copies<\/code>.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "[3, 5, 5, 5, 8]",
        "5"
       ],
       "expect": "3"
      },
      {
       "args": [
        "[3, 5, 5, 5, 8]",
        "8"
       ],
       "expect": "1"
      },
      {
       "args": [
        "[3, 5, 5, 5, 8]",
        "4"
       ],
       "expect": "0"
      },
      {
       "args": [
        "[]",
        "1"
       ],
       "expect": "0"
      },
      {
       "args": [
        "[2, 2, 2, 2]",
        "2"
       ],
       "expect": "4"
      },
      {
       "args": [
        "[7]",
        "7"
       ],
       "expect": "1"
      },
      {
       "args": [
        "[1, 1, 2, 3, 3]",
        "1"
       ],
       "expect": "2"
      },
      {
       "args": [
        "[1, 1, 2, 3, 3]",
        "3"
       ],
       "expect": "2"
      },
      {
       "args": [
        "[1, 1, 2, 3, 3]",
        "9"
       ],
       "expect": "0"
      },
      {
       "args": [
        "[1, 1, 2, 3, 3]",
        "0"
       ],
       "expect": "0"
      },
      {
       "args": [
        "[1 (10 times), 5000 (3000 times), 9000 (10 times)]",
        "5000"
       ],
       "expect": "3000"
      }
     ]
    },
    {
     "num": 7,
     "title": "Whole Square Root",
     "when": "optional",
     "stars": 3.0,
     "speed": false,
     "ta": false,
     "fn": "whole_sqrt",
     "params": [
      "n"
     ],
     "html": "<p>You have <code>n<\/code> square tiles. You want to make one big square floor. How many tiles can one side have?<\/p>\n<p>Return the <b>biggest whole number<\/b> whose square is not more than <code>n<\/code>. Do not use <code>** 0.5<\/code> or <code>math.sqrt<\/code>. <code>n<\/code> is <code>0<\/code> or more.<\/p>\n<pre><code class=\"lang-python\">def whole_sqrt(n):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>whole_sqrt(16)<\/code><\/td><td><code>4<\/code><\/td><\/tr><tr><td><code>whole_sqrt(20)<\/code><\/td><td><code>4<\/code><\/td><\/tr><tr><td><code>whole_sqrt(1)<\/code><\/td><td><code>1<\/code><\/td><\/tr><tr><td><code>whole_sqrt(0)<\/code><\/td><td><code>0<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<p>With 20 tiles, a side of 4 needs 16 tiles. A side of 5 needs 25, and that is too many.<\/p>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>There is no list here. You search in the numbers from 0 to <code>n<\/code>, like in problem 3. What do you compare when you look at the middle number?<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>Is the square of the middle number too big? Then go lower. If it is not too big, it may be the answer. Remember it, then try something bigger, like in problem 5.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "16"
       ],
       "expect": "4"
      },
      {
       "args": [
        "20"
       ],
       "expect": "4"
      },
      {
       "args": [
        "1"
       ],
       "expect": "1"
      },
      {
       "args": [
        "0"
       ],
       "expect": "0"
      },
      {
       "args": [
        "2"
       ],
       "expect": "1"
      },
      {
       "args": [
        "3"
       ],
       "expect": "1"
      },
      {
       "args": [
        "24"
       ],
       "expect": "4"
      },
      {
       "args": [
        "25"
       ],
       "expect": "5"
      },
      {
       "args": [
        "1000000"
       ],
       "expect": "1000"
      },
      {
       "args": [
        "999999"
       ],
       "expect": "999"
      },
      {
       "args": [
        "10000000000"
       ],
       "expect": "100000"
      }
     ]
    },
    {
     "num": 8,
     "title": "Search a Table",
     "when": "optional",
     "stars": 3.5,
     "speed": false,
     "ta": false,
     "fn": "in_table",
     "params": [
      "grid",
      "target"
     ],
     "html": "<p><code>grid<\/code> is a table of numbers: a list of rows. Every row has the same length. Each row goes from small to big, and each row starts with a number that is bigger than the last number of the row before it.<\/p>\n<p>Return <code>True<\/code> if <code>target<\/code> is in the table, else <code>False<\/code>. Do it with <b>one<\/b> binary search over the whole table. There is at least one row and one column.<\/p>\n<pre><code class=\"lang-python\">def in_table(grid, target):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>in_table([[1, 3, 5], [7, 9, 11]], 9)<\/code><\/td><td><code>True<\/code><\/td><\/tr><tr><td><code>in_table([[1, 3, 5], [7, 9, 11]], 6)<\/code><\/td><td><code>False<\/code><\/td><\/tr><tr><td><code>in_table([[4]], 4)<\/code><\/td><td><code>True<\/code><\/td><\/tr><tr><td><code>in_table([[1], [2], [3]], 0)<\/code><\/td><td><code>False<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Read the table row by row, as one long line. Is that line in order? How many numbers does it have?<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>Search in the long line: its indexes go from 0 to the number of items minus 1. For each <code>mid<\/code> you need the row and the column. In Lab 05, \"Line to Grid\", you went from row and column to the index: index = row × columns + column. Now go back: <code>//<\/code> gives one of them and <code>%<\/code> gives the other.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "[[1, 3, 5], [7, 9, 11]]",
        "9"
       ],
       "expect": "True"
      },
      {
       "args": [
        "[[1, 3, 5], [7, 9, 11]]",
        "6"
       ],
       "expect": "False"
      },
      {
       "args": [
        "[[4]]",
        "4"
       ],
       "expect": "True"
      },
      {
       "args": [
        "[[1], [2], [3]]",
        "0"
       ],
       "expect": "False"
      },
      {
       "args": [
        "[[1, 3, 5], [7, 9, 11]]",
        "1"
       ],
       "expect": "True"
      },
      {
       "args": [
        "[[1, 3, 5], [7, 9, 11]]",
        "11"
       ],
       "expect": "True"
      },
      {
       "args": [
        "[[1, 3, 5], [7, 9, 11]]",
        "12"
       ],
       "expect": "False"
      },
      {
       "args": [
        "[[1, 2], [3, 4], [5, 6], [7, 8]]",
        "5"
       ],
       "expect": "True"
      },
      {
       "args": [
        "[[1, 2, 3, 4]]",
        "4"
       ],
       "expect": "True"
      }
     ]
    }
   ],
   "starters": {
    "1": "\"\"\"\nLab 06, Problem 1 - Last Seen\n\nWrite the body of the function below. Save this file as lab06_p1.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab06.py 1\n\"\"\"\n\n\ndef last_seen(data, target):\n    \"\"\"Return the index of the last place where target is, or -1.\n\n    last_seen([\"Ann\", \"Bo\", \"Ann\", \"Cy\"], \"Ann\") -> 2\n    \"\"\"\n",
    "2": "\"\"\"\nLab 06, Problem 2 - Is It in Order?\n\nWrite the body of the function below. Save this file as lab06_p2.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab06.py 2\n\"\"\"\n\n\ndef in_order(data):\n    \"\"\"Return True if the items go from small to big, else False.\n\n    in_order([2, 5, 5, 9]) -> True\n    in_order([2, 9, 5]) -> False\n    \"\"\"\n",
    "3": "\"\"\"\nLab 06, Problem 3 - Guess the Number\n\nWrite the body of the function below. Save this file as lab06_p3.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab06.py 3\n\"\"\"\n\n\ndef count_guesses(n, secret):\n    \"\"\"Return how many guesses you need when you always guess the middle.\n\n    The secret is a whole number from 1 to n.\n    count_guesses(10, 8) -> 2   (the guesses are 5 and 8)\n    \"\"\"\n",
    "4": "\"\"\"\nLab 06, Problem 4 - Where Does It Fit?\n\nWrite the body of the function below. Save this file as lab06_p4.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab06.py 4\n\"\"\"\n\n\ndef where_to_insert(data, target):\n    \"\"\"Return the index of target, or the index where it must go.\n\n    where_to_insert([10, 20, 30, 40], 30) -> 2\n    where_to_insert([10, 20, 30, 40], 25) -> 2\n    \"\"\"\n",
    "5": "\"\"\"\nLab 06, Problem 5 - The First Bad One\n\nWrite the body of the function below. Save this file as lab06_p5.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab06.py 5\n\"\"\"\n\n\ndef first_bad(items):\n    \"\"\"Return the index of the first \"bad\" item, or -1.\n\n    All the \"ok\" items come before all the \"bad\" items.\n    first_bad([\"ok\", \"ok\", \"bad\", \"bad\", \"bad\"]) -> 2\n    \"\"\"\n",
    "6": "\"\"\"\nLab 06, Problem 6 - How Many Copies?\n\nWrite the body of the function below. Save this file as lab06_p6.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab06.py 6\n\"\"\"\n\n\ndef count_copies(data, target):\n    \"\"\"Return how many times target is in data. data is in order.\n\n    count_copies([3, 5, 5, 5, 8], 5) -> 3\n    \"\"\"\n",
    "7": "\"\"\"\nLab 06, Problem 7 - Whole Square Root\n\nWrite the body of the function below. Save this file as lab06_p7.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab06.py 7\n\"\"\"\n\n\ndef whole_sqrt(n):\n    \"\"\"Return the biggest whole number whose square is not more than n.\n\n    whole_sqrt(16) -> 4\n    whole_sqrt(20) -> 4\n    \"\"\"\n",
    "8": "\"\"\"\nLab 06, Problem 8 - Search a Table\n\nWrite the body of the function below. Save this file as lab06_p8.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab06.py 8\n\"\"\"\n\n\ndef in_table(grid, target):\n    \"\"\"Return True if target is in the table, else False.\n\n    in_table([[1, 3, 5], [7, 9, 11]], 9) -> True\n    \"\"\"\n"
   },
   "test": "\"\"\"\nTests for Lab 06. Do not edit this file.\n\nEach problem has its own file: lab06_p1.py ... lab06_p8.py.\nKeep them in the same folder as this file.\n\nRun all problems:      python test_lab06.py\nRun one problem only:  python test_lab06.py 3\n\"\"\"\n\nimport copy\nimport importlib\nimport math\nimport sys\nimport traceback\n\n\n# (function name, list of (arguments, expected return value))\nclass Few(list):\n    \"\"\"A list that counts how often your program looks at it. Walking along it is not allowed.\"\"\"\n\n    looks = 0\n\n    def __getitem__(self, i):\n        if isinstance(i, slice):\n            raise AssertionError(\"do not cut the list into slices. Move low and high instead\")\n        self.looks += 1\n        if self.looks > 60:\n            raise AssertionError(\"too many looks at the list. Use binary search\")\n        return super().__getitem__(i)\n\n    def _no(self, *args):\n        raise AssertionError(\"use binary search: look at single items, for example data[mid]\")\n\n    __iter__ = __contains__ = count = index = _no\n\n\nclass Big(list):\n    \"\"\"A long list with a short name, so a FAIL line stays short.\"\"\"\n\n    def __init__(self, values, text):\n        super().__init__(values)\n        self.text = text\n\n    def __repr__(self):\n        return self.text\n\n\nBIG = Big(range(10000), \"[0, 1, 2, ... 9999]\")\nCUPS = Big([\"ok\"] * 900 + [\"bad\"] * 100, \"['ok' 900 times, then 'bad' 100 times]\")\nCOPIES = Big([1] * 10 + [5000] * 3000 + [9000] * 10, \"[1 (10 times), 5000 (3000 times), 9000 (10 times)]\")\n\n# These problems must be solved with binary search. The test checks it.\nBINARY = (\"where_to_insert\", \"first_bad\", \"count_copies\")\n\n\nPROBLEMS = [\n    (\"last_seen\", [\n        (([\"Ann\", \"Bo\", \"Ann\", \"Cy\"], \"Ann\",), 2),\n        (([\"Ann\", \"Bo\"], \"Bo\",), 1),\n        (([\"Ann\", \"Bo\"], \"Dee\",), -1),\n        (([], \"Ann\",), -1),\n        (([5, 5, 5], 5,), 2),\n        (([7, 1, 2], 7,), 0),\n        (([1, 2, 3, 4], 9,), -1),\n        (([0, 1, 0, 1, 1, 0, 2], 1,), 4),\n    ]),\n    (\"in_order\", [\n        (([2, 5, 5, 9],), True),\n        (([2, 9, 5],), False),\n        (([4],), True),\n        (([],), True),\n        (([1, 2, 3, 0],), False),\n        (([3, 1, 2],), False),\n        (([-5, -2, 0, 7],), True),\n        (([9, 9, 9],), True),\n        (([1, 3, 2, 4],), False),\n    ]),\n    (\"count_guesses\", [\n        ((10, 5,), 1),\n        ((10, 8,), 2),\n        ((10, 10,), 4),\n        ((1, 1,), 1),\n        ((100, 1,), 6),\n        ((100, 50,), 1),\n        ((2, 2,), 2),\n        ((1000, 1000,), 10),\n        ((1000000, 1,), 19),\n    ]),\n    (\"where_to_insert\", [\n        (([10, 20, 30, 40], 30,), 2),\n        (([10, 20, 30, 40], 25,), 2),\n        (([10, 20, 30, 40], 50,), 4),\n        (([], 5,), 0),\n        (([10, 20, 30, 40], 5,), 0),\n        (([10], 10,), 0),\n        (([10], 11,), 1),\n        (([1, 3, 5, 7, 9], 8,), 4),\n        (([1, 3, 5, 7, 9], 1,), 0),\n        (([1, 3, 5, 7, 9], 9,), 4),\n        ((BIG, 5000,), 5000),\n    ]),\n    (\"first_bad\", [\n        (([\"ok\", \"ok\", \"bad\", \"bad\", \"bad\"],), 2),\n        (([\"bad\", \"bad\"],), 0),\n        (([\"ok\", \"ok\", \"ok\"],), -1),\n        (([],), -1),\n        (([\"bad\"],), 0),\n        (([\"ok\"],), -1),\n        (([\"ok\", \"bad\"],), 1),\n        (([\"ok\", \"ok\", \"ok\", \"ok\", \"ok\", \"bad\"],), 5),\n        (([\"ok\", \"bad\", \"bad\", \"bad\", \"bad\", \"bad\", \"bad\"],), 1),\n        ((CUPS,), 900),\n    ]),\n    (\"count_copies\", [\n        (([3, 5, 5, 5, 8], 5,), 3),\n        (([3, 5, 5, 5, 8], 8,), 1),\n        (([3, 5, 5, 5, 8], 4,), 0),\n        (([], 1,), 0),\n        (([2, 2, 2, 2], 2,), 4),\n        (([7], 7,), 1),\n        (([1, 1, 2, 3, 3], 1,), 2),\n        (([1, 1, 2, 3, 3], 3,), 2),\n        (([1, 1, 2, 3, 3], 9,), 0),\n        (([1, 1, 2, 3, 3], 0,), 0),\n        ((COPIES, 5000,), 3000),\n    ]),\n    (\"whole_sqrt\", [\n        ((16,), 4),\n        ((20,), 4),\n        ((1,), 1),\n        ((0,), 0),\n        ((2,), 1),\n        ((3,), 1),\n        ((24,), 4),\n        ((25,), 5),\n        ((1000000,), 1000),\n        ((999999,), 999),\n        ((10000000000,), 100000),\n    ]),\n    (\"in_table\", [\n        (([[1, 3, 5], [7, 9, 11]], 9,), True),\n        (([[1, 3, 5], [7, 9, 11]], 6,), False),\n        (([[4]], 4,), True),\n        (([[1], [2], [3]], 0,), False),\n        (([[1, 3, 5], [7, 9, 11]], 1,), True),\n        (([[1, 3, 5], [7, 9, 11]], 11,), True),\n        (([[1, 3, 5], [7, 9, 11]], 12,), False),\n        (([[1, 2], [3, 4], [5, 6], [7, 8]], 5,), True),\n        (([[1, 2, 3, 4]], 4,), True),\n    ]),\n]\n\n\ndef same(expected, got):\n    \"\"\"True if `got` is an acceptable answer for `expected`.\"\"\"\n    if expected is None:  # a free place in the array\n        return got is None\n    if isinstance(expected, bool):\n        return isinstance(got, bool) and got == expected\n    if isinstance(expected, str):\n        return isinstance(got, str) and got == expected\n    if isinstance(expected, (list, tuple)):\n        return (type(got) is type(expected) and len(got) == len(expected)\n                and all(same(e, g) for e, g in zip(expected, got)))\n    if isinstance(expected, dict):\n        return (isinstance(got, dict) and set(got) == set(expected)\n                and all(same(expected[k], got[k]) for k in expected))\n    if isinstance(got, (bool, str, list, tuple, dict)) or got is None:\n        return False\n    if isinstance(got, (int, float)):\n        return math.isclose(got, expected, rel_tol=1e-9, abs_tol=1e-9)\n    return False\n\n\ndef call_text(name, args):\n    return \"%s(%s)\" % (name, \", \".join(repr(a) for a in args))\n\n\ndef load(number):\n    \"\"\"Import lab06_pN.py. Returns (module, None), or (None, reason).\n\n    reason is None when the file does not exist (the student has not written it yet).\n    A problem with a broken file does not stop the other problems.\n    \"\"\"\n    module_name = \"lab06_p%d\" % number\n    sys.modules.pop(module_name, None)\n    try:\n        return importlib.import_module(module_name), None\n    except ModuleNotFoundError as error:\n        if error.name == module_name:\n            return None, None\n        return None, \"%s: %s\" % (type(error).__name__, error)\n    except Exception as error:  # a syntax error, or a crash while the file loads\n        line = \"\"\n        if not isinstance(error, SyntaxError):\n            frames = [f for f in traceback.extract_tb(error.__traceback__)\n                      if f.filename.endswith(module_name + \".py\")]\n            if frames:\n                line = \" (%s.py, line %d)\" % (module_name, frames[-1].lineno)\n        return None, \"%s: %s%s\" % (type(error).__name__, error, line)\n\n\ndef check(number, name, cases):\n    title = \"Problem %d: %s\" % (number, name)\n    module, problem = load(number)\n    if module is None and problem is None:\n        print(\"%-24s NO FILE  (lab06_p%d.py not found in this folder)\" % (title, number))\n        return False\n    if module is None:\n        print(\"%-24s FAIL     (could not load lab06_p%d.py)\" % (title, number))\n        print(\"    \" + problem)\n        return False\n    func = getattr(module, name, None)\n    if func is None:\n        print(\"%-24s MISSING  (no function named %s in lab06_p%d.py)\" % (title, name, number))\n        return False\n\n    failures = []\n    all_none = True\n    starts = []  # how many failures there were before each case (to know which cases failed)\n    for args, expected in cases:\n        starts.append(len(failures))\n        try:\n            values = args if name in BINARY else copy.deepcopy(args)\n            if name in BINARY:\n                values = [Few(v) if isinstance(v, list) else v for v in values]\n            got = func(*values)\n        except Exception as error:\n            all_none = False\n            failures.append(\"%s -> crashed: %s: %s\"\n                            % (call_text(name, args), type(error).__name__, error))\n            continue\n        if got is not None:\n            all_none = False\n        if not same(expected, got):\n            failures.append(\"%s -> expected %r, got %r\"\n                            % (call_text(name, args), expected, got))\n\n    starts.append(len(failures))\n    marks = \"\".join(\"x\" if starts[i + 1] > starts[i] else \".\" for i in range(len(cases)))\n    if all_none:\n        print(\"%-24s NOT DONE (returns None - did you forget `return`?)\" % title)\n        return False\n    if failures:\n        print(\"%-24s FAIL     (%d/%d cases pass)\"\n              % (title, len(cases) - len(failures), len(cases)))\n        print(\"    cases: %s  (. = pass, x = wrong)\" % marks)\n        for line in failures:\n            print(\"    \" + line)\n        return False\n    print(\"%-24s PASS     (%d/%d cases)\" % (title, len(cases), len(cases)))\n    return True\n\n\ndef main():\n    chosen = range(1, len(PROBLEMS) + 1)\n    if len(sys.argv) > 1:\n        try:\n            only = int(sys.argv[1])\n        except ValueError:\n            only = 0\n        if not 1 <= only <= len(PROBLEMS):\n            print(\"Usage: python test_lab06.py [problem number 1-%d]\" % len(PROBLEMS))\n            sys.exit(2)\n        chosen = [only]\n\n    score = 0\n    for number in chosen:\n        name, cases = PROBLEMS[number - 1]\n        if check(number, name, cases):\n            score += 1\n    print(\"-\" * 40)\n    print(\"Score: %d/%d\" % (score, len(chosen)))\n\n\nif __name__ == \"__main__\":\n    main()\n",
   "notebook": false
  },
  "lab07": {
   "id": "lab07",
   "title": "Lab 07 — Hash Tables",
   "intro": "<p><b>Goal:<\/b> calculate where a key goes, and use <code>set<\/code> and <code>dict<\/code> to find things without searching.<\/p>\n<p>Like the other labs, you will <b>not<\/b> use <code>input()<\/code>. Each problem is a <b>function<\/b>: it gets its values from its <b>parameters<\/b> and gives the answer back with <b><code>return<\/code><\/b>. A test file calls your functions and checks the answers.<\/p>\n<blockquote><p>Before this lab: the Python guide pages of Module 7 (hashing, collisions, chaining, <code>dict<\/code> and <code>set<\/code>).<\/p><\/blockquote>\n<blockquote><p>This is <b>Lab 07 on this website<\/b>. It is not the course's Lab 5 notebook (its second half is about hash tables) or the course's Lab 7. You still do those.<\/p><\/blockquote>\n<h2>How to work<\/h2>\n<p>Each problem has its own file: <code>lab07_p1.py<\/code> for problem 1, <code>lab07_p2.py<\/code> for problem 2, and so on.<\/p>\n<ol><li>Open a problem on the website and press <b>Download lab07_pN.py<\/b>. Open it in IDLE or VS Code.<\/li><li>Do the example by hand first. On paper, draw the buckets, or write down what is in your set or dictionary after every step.<\/li><li>Write the Python. Keep the file name.<\/li><li><p>Run the tests. <b>On the website:<\/b> on the same problem page, press <b>Upload<\/b> and choose your file. The tests run by themselves. <b>On your computer:<\/b> put your files in the same folder as <code>test_lab07.py<\/code>, then run:<\/p>\n<pre><code>python test_lab07.py        # all problems you have files for\npython test_lab07.py 4      # only problem 4<\/code><\/pre><\/li><li>Read every <code>FAIL<\/code> line. It shows the call, the expected answer and your answer. Fix your file and upload it again.<\/li><\/ol>\n<h3>Rules<\/h3>\n<ul><li>No <code>input()<\/code>. No <code>print()<\/code> for the answer — use <code>return<\/code>.<\/li><li>Problems 2 to 6 are practice for <code>set<\/code> and <code>dict<\/code>. If you ask <code>in<\/code> again and again, ask a set or a dictionary, not a list.<\/li><li>Keep the function names exactly as written.<\/li><li>Do not edit <code>test_lab07.py<\/code>.<\/li><\/ul>\n<h3>What to submit<\/h3>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Problem<\/th><th>Submit<\/th><\/tr><\/thead><tbody><tr><td>1–6<\/td><td><code>lab07_p1.py<\/code> … <code>lab07_p6.py<\/code>, uploaded on each problem page<\/td><\/tr><tr><td>7–8 (optional)<\/td><td><code>lab07_p7.py<\/code> and <code>lab07_p8.py<\/code>, only if you want more practice<\/td><\/tr><\/tbody><\/table><\/div>",
   "problems": [
    {
     "num": 1,
     "title": "Which Bucket?",
     "when": "",
     "stars": 1.0,
     "speed": false,
     "ta": false,
     "fn": "find_buckets",
     "params": [
      "keys",
      "n"
     ],
     "html": "<p>A school has <code>n<\/code> lockers with the numbers <code>0<\/code> to <code>n - 1<\/code>. The bag of a student goes into the locker <code>student number % n<\/code>.<\/p>\n<p><code>keys<\/code> is a list of student numbers. Return a <b>list<\/b> with the locker number of each student, in the same order. Two students may get the same locker.<\/p>\n<pre><code class=\"lang-python\">def find_buckets(keys, n):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>find_buckets([37, 50, 12], 7)<\/code><\/td><td><code>[2, 1, 5]<\/code><\/td><\/tr><tr><td><code>find_buckets([10, 21, 32], 10)<\/code><\/td><td><code>[0, 1, 2]<\/code><\/td><\/tr><tr><td><code>find_buckets([8, 15], 7)<\/code><\/td><td><code>[1, 1]<\/code><\/td><\/tr><tr><td><code>find_buckets([], 5)<\/code><\/td><td><code>[]<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Do one student first. Which operator gives the remainder?<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>Start with an empty list for the answer. Go through <code>keys<\/code> with a loop. For each key, calculate the locker number and add it to the end of your list.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "[37, 50, 12]",
        "7"
       ],
       "expect": "[2, 1, 5]"
      },
      {
       "args": [
        "[10, 21, 32]",
        "10"
       ],
       "expect": "[0, 1, 2]"
      },
      {
       "args": [
        "[8, 15]",
        "7"
       ],
       "expect": "[1, 1]"
      },
      {
       "args": [
        "[]",
        "5"
       ],
       "expect": "[]"
      },
      {
       "args": [
        "[0, 7, 14]",
        "7"
       ],
       "expect": "[0, 0, 0]"
      },
      {
       "args": [
        "[3]",
        "11"
       ],
       "expect": "[3]"
      },
      {
       "args": [
        "[5, 4, 3, 2, 1]",
        "1"
       ],
       "expect": "[0, 0, 0, 0, 0]"
      },
      {
       "args": [
        "[123, 456, 789]",
        "100"
       ],
       "expect": "[23, 56, 89]"
      }
     ]
    },
    {
     "num": 2,
     "title": "Count the Collisions",
     "when": "",
     "stars": 2.0,
     "speed": false,
     "ta": false,
     "fn": "count_collisions",
     "params": [
      "keys",
      "n"
     ],
     "html": "<p>The keys in <code>keys<\/code> go into a hash table with <code>n<\/code> buckets, one after the other. The bucket of a key is <code>key % n<\/code>. This table uses <b>chaining<\/b>: one bucket can hold many keys, so a key always stays in its own bucket.<\/p>\n<p>A key makes a <b>collision<\/b> when its bucket already holds at least one key. Return how many keys make a collision. All keys are different.<\/p>\n<pre><code class=\"lang-python\">def count_collisions(keys, n):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>count_collisions([15, 22, 6], 7)<\/code><\/td><td><code>1<\/code><\/td><\/tr><tr><td><code>count_collisions([15, 22, 8], 7)<\/code><\/td><td><code>2<\/code><\/td><\/tr><tr><td><code>count_collisions([1, 2, 3], 7)<\/code><\/td><td><code>0<\/code><\/td><\/tr><tr><td><code>count_collisions([], 7)<\/code><\/td><td><code>0<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<p>In the second example all three keys get bucket 1. 15 finds it empty. 22 and 8 find it taken.<\/p>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>You do not need to build the whole table. For each key, you only need to know one thing about its bucket. What is it?<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>Keep the buckets that are already taken in a <code>set<\/code> (guide page \"dict and set\"). For each key: calculate its bucket, and ask if this bucket is in the set. If it is, count one collision. If it is not, add the bucket to the set.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "[15, 22, 6]",
        "7"
       ],
       "expect": "1"
      },
      {
       "args": [
        "[15, 22, 8]",
        "7"
       ],
       "expect": "2"
      },
      {
       "args": [
        "[1, 2, 3]",
        "7"
       ],
       "expect": "0"
      },
      {
       "args": [
        "[]",
        "7"
       ],
       "expect": "0"
      },
      {
       "args": [
        "[5, 10, 15, 20]",
        "5"
       ],
       "expect": "3"
      },
      {
       "args": [
        "[7]",
        "1"
       ],
       "expect": "0"
      },
      {
       "args": [
        "[7, 8, 9]",
        "1"
       ],
       "expect": "2"
      },
      {
       "args": [
        "[12, 32, 45, 5, 60, 2]",
        "10"
       ],
       "expect": "3"
      },
      {
       "args": [
        "[0, 11, 1, 12]",
        "11"
       ],
       "expect": "2"
      }
     ]
    },
    {
     "num": 3,
     "title": "Most Common Letter",
     "when": "",
     "stars": 2.5,
     "speed": false,
     "ta": false,
     "fn": "common_letter",
     "params": [
      "text"
     ],
     "html": "<p>Return the letter that appears most often in <code>text<\/code>.<\/p>\n<ul><li>Big and small letters are the same letter. Give the answer as a <b>small<\/b> letter.<\/li><li>Do not count spaces. <code>text<\/code> has only letters and spaces.<\/li><li>If two letters appear the same number of times, return the one that comes <b>first in the alphabet<\/b>.<\/li><li>If there are no letters, return <code>\"\"<\/code>.<\/li><\/ul>\n<pre><code class=\"lang-python\">def common_letter(text):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>common_letter(\"Banana\")<\/code><\/td><td><code>\"a\"<\/code><\/td><\/tr><tr><td><code>common_letter(\"Hello World\")<\/code><\/td><td><code>\"l\"<\/code><\/td><\/tr><tr><td><code>common_letter(\"tea\")<\/code><\/td><td><code>\"a\"<\/code><\/td><\/tr><tr><td><code>common_letter(\"\")<\/code><\/td><td><code>\"\"<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<p>In \"tea\" every letter appears once. <code>a<\/code> comes first in the alphabet.<\/p>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Two parts: first count every letter, then find the best one. What do you keep for each letter? Which is better for this, a set or a dictionary?<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p><code>text.lower()<\/code> gives the text in small letters. Count in a dictionary, like in the guide page \"Dictionaries\". Then go through the dictionary and remember the best letter so far. A letter is better when its count is bigger. It is also better when the count is <b>equal<\/b> and the letter comes earlier: Python compares letters with <code>&lt;<\/code>, so <code>\"a\" &lt; \"e\"<\/code> is <code>True<\/code>.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "'Banana'"
       ],
       "expect": "'a'"
      },
      {
       "args": [
        "'Hello World'"
       ],
       "expect": "'l'"
      },
      {
       "args": [
        "'tea'"
       ],
       "expect": "'a'"
      },
      {
       "args": [
        "''"
       ],
       "expect": "''"
      },
      {
       "args": [
        "'z'"
       ],
       "expect": "'z'"
      },
      {
       "args": [
        "'   '"
       ],
       "expect": "''"
      },
      {
       "args": [
        "'bB aA'"
       ],
       "expect": "'a'"
      },
      {
       "args": [
        "'Data Structures'"
       ],
       "expect": "'t'"
      },
      {
       "args": [
        "'zzz yyy x'"
       ],
       "expect": "'y'"
      },
      {
       "args": [
        "'zebra zoo oz'"
       ],
       "expect": "'o'"
      }
     ]
    },
    {
     "num": 4,
     "title": "In Both Lists",
     "when": "",
     "stars": 2.5,
     "speed": false,
     "ta": false,
     "fn": "in_both",
     "params": [
      "first",
      "second"
     ],
     "html": "<p>Two friends write down the songs they like. Return a list of the songs that are in <b>both<\/b> lists.<\/p>\n<ul><li>Every song is in the answer only <b>once<\/b>, even if a friend wrote it two times.<\/li><li>Keep the order of the <code>first<\/code> list.<\/li><\/ul>\n<pre><code class=\"lang-python\">def in_both(first, second):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>in_both([\"Yellow\", \"Halo\", \"Creep\"], [\"Creep\", \"Yellow\"])<\/code><\/td><td><code>[\"Yellow\", \"Creep\"]<\/code><\/td><\/tr><tr><td><code>in_both([\"Halo\", \"Halo\"], [\"Halo\"])<\/code><\/td><td><code>[\"Halo\"]<\/code><\/td><\/tr><tr><td><code>in_both([\"Halo\"], [\"Creep\"])<\/code><\/td><td><code>[]<\/code><\/td><\/tr><tr><td><code>in_both([], [\"Creep\"])<\/code><\/td><td><code>[]<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>For each song of the first list you ask: is it in the second list? With a list this question is O(N). How can you make it O(1)?<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>Make a set from <code>second<\/code>. Then go through <code>first<\/code> in order. A song goes into the answer when it is in the set <b>and<\/b> it is not in the answer yet. For the second question, you can keep another set with the songs you already took.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "['Yellow', 'Halo', 'Creep']",
        "['Creep', 'Yellow']"
       ],
       "expect": "['Yellow', 'Creep']"
      },
      {
       "args": [
        "['Halo', 'Halo']",
        "['Halo']"
       ],
       "expect": "['Halo']"
      },
      {
       "args": [
        "['Halo']",
        "['Creep']"
       ],
       "expect": "[]"
      },
      {
       "args": [
        "[]",
        "['Creep']"
       ],
       "expect": "[]"
      },
      {
       "args": [
        "['a', 'b', 'a', 'c']",
        "['c', 'a', 'a']"
       ],
       "expect": "['a', 'c']"
      },
      {
       "args": [
        "['c', 'b', 'a']",
        "['a', 'b', 'c']"
       ],
       "expect": "['c', 'b', 'a']"
      },
      {
       "args": [
        "['a']",
        "[]"
       ],
       "expect": "[]"
      },
      {
       "args": [
        "[3, 1, 2, 3]",
        "[3, 2, 9]"
       ],
       "expect": "[3, 2]"
      }
     ]
    },
    {
     "num": 5,
     "title": "The Missing Card",
     "when": "",
     "stars": 2.0,
     "speed": false,
     "ta": false,
     "fn": "missing_card",
     "params": [
      "deck",
      "hand"
     ],
     "html": "<p><code>deck<\/code> is a list with all the cards of a game. Every card is different. Someone mixes the cards and loses <b>one<\/b>. <code>hand<\/code> is a list with the cards that are left, in any order.<\/p>\n<p>Return the card that is missing. Do not change the two lists.<\/p>\n<pre><code class=\"lang-python\">def missing_card(deck, hand):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>missing_card([\"AS\", \"KS\", \"QS\"], [\"QS\", \"AS\"])<\/code><\/td><td><code>\"KS\"<\/code><\/td><\/tr><tr><td><code>missing_card([\"2H\", \"3H\", \"4H\", \"5H\"], [\"5H\", \"4H\", \"3H\"])<\/code><\/td><td><code>\"2H\"<\/code><\/td><\/tr><tr><td><code>missing_card([\"AS\"], [])<\/code><\/td><td><code>\"AS\"<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<p><code>\"AS\"<\/code> is the ace of spades, <code>\"KS\"<\/code> is the king of spades, <code>\"2H\"<\/code> is the two of hearts.<\/p>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Which list do you walk through, and which list do you ask? Try it with the first example: what question do you ask about each card of the deck?<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>Put the cards of <code>hand<\/code> into a set. Then go through <code>deck<\/code>. The first card that is not in the set is the answer.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "['AS', 'KS', 'QS']",
        "['QS', 'AS']"
       ],
       "expect": "'KS'"
      },
      {
       "args": [
        "['2H', '3H', '4H', '5H']",
        "['5H', '4H', '3H']"
       ],
       "expect": "'2H'"
      },
      {
       "args": [
        "['AS']",
        "[]"
       ],
       "expect": "'AS'"
      },
      {
       "args": [
        "['AS', 'AH', 'AD', 'AC']",
        "['AC', 'AD', 'AS']"
       ],
       "expect": "'AH'"
      },
      {
       "args": [
        "['JD', 'QD', 'KD']",
        "['QD', 'JD']"
       ],
       "expect": "'KD'"
      },
      {
       "args": [
        "['2C', '3C']",
        "['3C']"
       ],
       "expect": "'2C'"
      },
      {
       "args": [
        "['10S', '10H', '9S', '9H', '8S']",
        "['8S', '9H', '10H', '10S']"
       ],
       "expect": "'9S'"
      }
     ]
    },
    {
     "num": 6,
     "title": "Pairs That Make N",
     "when": "",
     "stars": 3.5,
     "speed": false,
     "ta": false,
     "fn": "count_pairs",
     "params": [
      "first",
      "second",
      "n"
     ],
     "html": "<p>Take one number from <code>first<\/code> and one number from <code>second<\/code>. How many pairs have the sum <code>n<\/code>?<\/p>\n<p>The same number can be in a list many times. Each copy counts, so it makes its own pair.<\/p>\n<pre><code class=\"lang-python\">def count_pairs(first, second, n):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>count_pairs([1, 2, 3], [4, 5, 6], 7)<\/code><\/td><td><code>3<\/code><\/td><\/tr><tr><td><code>count_pairs([2, 2], [5, 5, 5], 7)<\/code><\/td><td><code>6<\/code><\/td><\/tr><tr><td><code>count_pairs([1, 2], [3, 4], 10)<\/code><\/td><td><code>0<\/code><\/td><\/tr><tr><td><code>count_pairs([], [1], 1)<\/code><\/td><td><code>0<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<p>In the first example the pairs are 1 + 6, 2 + 5 and 3 + 4. In the second example each 2 makes a pair with each 5: 2 × 3 = 6 pairs.<\/p>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Two loops, one inside the other, look at every pair: that is O(N²). Try it with one loop. You hold a 2 and the sum must be 7. Which number do you need from the second list? How many copies of it are there?<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>First go through <code>second<\/code> and count every number in a dictionary. Then go through <code>first<\/code>. For each number, calculate its partner: the sum minus this number. Add the count of the partner to your answer. <code>counts.get(partner, 0)<\/code> gives 0 when the partner is not there.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "[1, 2, 3]",
        "[4, 5, 6]",
        "7"
       ],
       "expect": "3"
      },
      {
       "args": [
        "[2, 2]",
        "[5, 5, 5]",
        "7"
       ],
       "expect": "6"
      },
      {
       "args": [
        "[1, 2]",
        "[3, 4]",
        "10"
       ],
       "expect": "0"
      },
      {
       "args": [
        "[]",
        "[1]",
        "1"
       ],
       "expect": "0"
      },
      {
       "args": [
        "[5]",
        "[5]",
        "10"
       ],
       "expect": "1"
      },
      {
       "args": [
        "[0, 0]",
        "[0]",
        "0"
       ],
       "expect": "2"
      },
      {
       "args": [
        "[-3, 4, 10]",
        "[3, -4, -10]",
        "0"
       ],
       "expect": "3"
      },
      {
       "args": [
        "[1, 1, 2, 3]",
        "[3, 2, 2, 1]",
        "4"
       ],
       "expect": "5"
      },
      {
       "args": [
        "[1, 2, 3]",
        "[]",
        "3"
       ],
       "expect": "0"
      }
     ]
    },
    {
     "num": 7,
     "title": "Buckets of Lists",
     "when": "optional",
     "stars": 3.0,
     "speed": false,
     "ta": false,
     "fn": "make_table",
     "params": [
      "keys",
      "n"
     ],
     "html": "<p>Build a hash table with chaining. The table is a list of <code>n<\/code> buckets, and every bucket is a list.<\/p>\n<p>Put the keys in one after the other. The bucket of a key is <code>key % n<\/code>, and a new key goes to the <b>end<\/b> of the list in its bucket. If the key is <b>already<\/b> in the table, do not put it in again. Return the table.<\/p>\n<pre><code class=\"lang-python\">def make_table(keys, n):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>make_table([12, 30, 7], 5)<\/code><\/td><td><code>[[30], [], [12, 7], [], []]<\/code><\/td><\/tr><tr><td><code>make_table([4, 4, 6], 2)<\/code><\/td><td><code>[[4, 6], []]<\/code><\/td><\/tr><tr><td><code>make_table([], 3)<\/code><\/td><td><code>[[], [], []]<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>First make a table with <code>n<\/code> empty buckets. Look at the box \"Make empty buckets\" on the guide page \"Chaining\". Which of the two ways is right?<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>Then go through the keys. Calculate the bucket number. <code>table[number]<\/code> is a normal list: ask if the key is already in it, and add it to the end if it is not. You do not have to look in the other buckets. Why?<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "[12, 30, 7]",
        "5"
       ],
       "expect": "[[30], [], [12, 7], [], []]"
      },
      {
       "args": [
        "[4, 4, 6]",
        "2"
       ],
       "expect": "[[4, 6], []]"
      },
      {
       "args": [
        "[]",
        "3"
       ],
       "expect": "[[], [], []]"
      },
      {
       "args": [
        "[5, 10, 15, 5]",
        "5"
       ],
       "expect": "[[5, 10, 15], [], [], [], []]"
      },
      {
       "args": [
        "[1, 2, 3]",
        "1"
       ],
       "expect": "[[1, 2, 3]]"
      },
      {
       "args": [
        "[9, 8, 7, 6]",
        "4"
       ],
       "expect": "[[8], [9], [6], [7]]"
      },
      {
       "args": [
        "[22, 12, 7, 12, 19]",
        "5"
       ],
       "expect": "[[], [], [22, 12, 7], [], [19]]"
      }
     ]
    },
    {
     "num": 8,
     "title": "First Letter Seen Once",
     "when": "optional",
     "stars": 2.5,
     "speed": false,
     "ta": false,
     "fn": "first_single",
     "params": [
      "text"
     ],
     "html": "<p>Return the <b>first<\/b> letter of <code>text<\/code> that appears only <b>once<\/b> in the whole text. If there is no such letter, return <code>\"\"<\/code>. <code>text<\/code> has only small letters.<\/p>\n<pre><code class=\"lang-python\">def first_single(text):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>first_single(\"level\")<\/code><\/td><td><code>\"v\"<\/code><\/td><\/tr><tr><td><code>first_single(\"banana\")<\/code><\/td><td><code>\"b\"<\/code><\/td><\/tr><tr><td><code>first_single(\"aabb\")<\/code><\/td><td><code>\"\"<\/code><\/td><\/tr><tr><td><code>first_single(\"\")<\/code><\/td><td><code>\"\"<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<p>In \"level\", <code>l<\/code> and <code>e<\/code> appear two times. <code>v<\/code> appears once.<\/p>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>You read the first letter. Can you already say that it appears only once? What must you know first?<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>Go through the text two times. The first time, count every letter in a dictionary. The second time, look at the letters in order and stop at the first one with the count 1.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "'level'"
       ],
       "expect": "'v'"
      },
      {
       "args": [
        "'banana'"
       ],
       "expect": "'b'"
      },
      {
       "args": [
        "'aabb'"
       ],
       "expect": "''"
      },
      {
       "args": [
        "''"
       ],
       "expect": "''"
      },
      {
       "args": [
        "'z'"
       ],
       "expect": "'z'"
      },
      {
       "args": [
        "'swiss'"
       ],
       "expect": "'w'"
      },
      {
       "args": [
        "'abcabd'"
       ],
       "expect": "'c'"
      },
      {
       "args": [
        "'aabbc'"
       ],
       "expect": "'c'"
      },
      {
       "args": [
        "'programming'"
       ],
       "expect": "'p'"
      }
     ]
    }
   ],
   "starters": {
    "1": "\"\"\"\nLab 07, Problem 1 - Which Bucket?\n\nWrite the body of the function below. Save this file as lab07_p1.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab07.py 1\n\"\"\"\n\n\ndef find_buckets(keys, n):\n    \"\"\"Return a list with the bucket number (key % n) of every key.\n\n    find_buckets([37, 50, 12], 7) -> [2, 1, 5]\n    \"\"\"\n",
    "2": "\"\"\"\nLab 07, Problem 2 - Count the Collisions\n\nWrite the body of the function below. Save this file as lab07_p2.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab07.py 2\n\"\"\"\n\n\ndef count_collisions(keys, n):\n    \"\"\"Return how many keys find their bucket (key % n) already taken.\n\n    count_collisions([15, 22, 6], 7) -> 1\n    \"\"\"\n",
    "3": "\"\"\"\nLab 07, Problem 3 - Most Common Letter\n\nWrite the body of the function below. Save this file as lab07_p3.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab07.py 3\n\"\"\"\n\n\ndef common_letter(text):\n    \"\"\"Return the letter that appears most often, as a small letter.\n\n    Equal counts: the letter that comes first in the alphabet.\n    common_letter(\"Banana\") -> \"a\"\n    \"\"\"\n",
    "4": "\"\"\"\nLab 07, Problem 4 - In Both Lists\n\nWrite the body of the function below. Save this file as lab07_p4.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab07.py 4\n\"\"\"\n\n\ndef in_both(first, second):\n    \"\"\"Return the items that are in both lists, each one once, in the order of first.\n\n    in_both([\"Yellow\", \"Halo\", \"Creep\"], [\"Creep\", \"Yellow\"]) -> [\"Yellow\", \"Creep\"]\n    \"\"\"\n",
    "5": "\"\"\"\nLab 07, Problem 5 - The Missing Card\n\nWrite the body of the function below. Save this file as lab07_p5.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab07.py 5\n\"\"\"\n\n\ndef missing_card(deck, hand):\n    \"\"\"Return the one card of deck that is not in hand.\n\n    missing_card([\"AS\", \"KS\", \"QS\"], [\"QS\", \"AS\"]) -> \"KS\"\n    \"\"\"\n",
    "6": "\"\"\"\nLab 07, Problem 6 - Pairs That Make N\n\nWrite the body of the function below. Save this file as lab07_p6.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab07.py 6\n\"\"\"\n\n\ndef count_pairs(first, second, n):\n    \"\"\"Return how many pairs (one from first, one from second) have the sum n.\n\n    count_pairs([1, 2, 3], [4, 5, 6], 7) -> 3\n    count_pairs([2, 2], [5, 5, 5], 7) -> 6\n    \"\"\"\n",
    "7": "\"\"\"\nLab 07, Problem 7 - Buckets of Lists\n\nWrite the body of the function below. Save this file as lab07_p7.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab07.py 7\n\"\"\"\n\n\ndef make_table(keys, n):\n    \"\"\"Return a hash table with chaining: a list of n lists.\n\n    make_table([12, 30, 7], 5) -> [[30], [], [12, 7], [], []]\n    \"\"\"\n",
    "8": "\"\"\"\nLab 07, Problem 8 - First Letter Seen Once\n\nWrite the body of the function below. Save this file as lab07_p8.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab07.py 8\n\"\"\"\n\n\ndef first_single(text):\n    \"\"\"Return the first letter that appears only once, or \"\".\n\n    first_single(\"level\") -> \"v\"\n    \"\"\"\n"
   },
   "test": "\"\"\"\nTests for Lab 07. Do not edit this file.\n\nEach problem has its own file: lab07_p1.py ... lab07_p8.py.\nKeep them in the same folder as this file.\n\nRun all problems:      python test_lab07.py\nRun one problem only:  python test_lab07.py 3\n\"\"\"\n\nimport copy\nimport importlib\nimport math\nimport sys\nimport traceback\n\n\n# (function name, list of (arguments, expected return value))\nPROBLEMS = [\n    (\"find_buckets\", [\n        (([37, 50, 12], 7,), [2, 1, 5]),\n        (([10, 21, 32], 10,), [0, 1, 2]),\n        (([8, 15], 7,), [1, 1]),\n        (([], 5,), []),\n        (([0, 7, 14], 7,), [0, 0, 0]),\n        (([3], 11,), [3]),\n        (([5, 4, 3, 2, 1], 1,), [0, 0, 0, 0, 0]),\n        (([123, 456, 789], 100,), [23, 56, 89]),\n    ]),\n    (\"count_collisions\", [\n        (([15, 22, 6], 7,), 1),\n        (([15, 22, 8], 7,), 2),\n        (([1, 2, 3], 7,), 0),\n        (([], 7,), 0),\n        (([5, 10, 15, 20], 5,), 3),\n        (([7], 1,), 0),\n        (([7, 8, 9], 1,), 2),\n        (([12, 32, 45, 5, 60, 2], 10,), 3),\n        (([0, 11, 1, 12], 11,), 2),\n    ]),\n    (\"common_letter\", [\n        ((\"Banana\",), \"a\"),\n        ((\"Hello World\",), \"l\"),\n        ((\"tea\",), \"a\"),\n        ((\"\",), \"\"),\n        ((\"z\",), 'z'),\n        ((\"   \",), ''),\n        ((\"bB aA\",), 'a'),\n        ((\"Data Structures\",), 't'),\n        ((\"zzz yyy x\",), 'y'),\n        ((\"zebra zoo oz\",), 'o'),\n    ]),\n    (\"in_both\", [\n        (([\"Yellow\", \"Halo\", \"Creep\"], [\"Creep\", \"Yellow\"],), [\"Yellow\", \"Creep\"]),\n        (([\"Halo\", \"Halo\"], [\"Halo\"],), [\"Halo\"]),\n        (([\"Halo\"], [\"Creep\"],), []),\n        (([], [\"Creep\"],), []),\n        (([\"a\", \"b\", \"a\", \"c\"], [\"c\", \"a\", \"a\"],), ['a', 'c']),\n        (([\"c\", \"b\", \"a\"], [\"a\", \"b\", \"c\"],), ['c', 'b', 'a']),\n        (([\"a\"], [],), []),\n        (([3, 1, 2, 3], [3, 2, 9],), [3, 2]),\n    ]),\n    (\"missing_card\", [\n        (([\"AS\", \"KS\", \"QS\"], [\"QS\", \"AS\"],), \"KS\"),\n        (([\"2H\", \"3H\", \"4H\", \"5H\"], [\"5H\", \"4H\", \"3H\"],), \"2H\"),\n        (([\"AS\"], [],), \"AS\"),\n        (([\"AS\", \"AH\", \"AD\", \"AC\"], [\"AC\", \"AD\", \"AS\"],), 'AH'),\n        (([\"JD\", \"QD\", \"KD\"], [\"QD\", \"JD\"],), 'KD'),\n        (([\"2C\", \"3C\"], [\"3C\"],), '2C'),\n        (([\"10S\", \"10H\", \"9S\", \"9H\", \"8S\"], [\"8S\", \"9H\", \"10H\", \"10S\"],), '9S'),\n    ]),\n    (\"count_pairs\", [\n        (([1, 2, 3], [4, 5, 6], 7,), 3),\n        (([2, 2], [5, 5, 5], 7,), 6),\n        (([1, 2], [3, 4], 10,), 0),\n        (([], [1], 1,), 0),\n        (([5], [5], 10,), 1),\n        (([0, 0], [0], 0,), 2),\n        (([-3, 4, 10], [3, -4, -10], 0,), 3),\n        (([1, 1, 2, 3], [3, 2, 2, 1], 4,), 5),\n        (([1, 2, 3], [], 3,), 0),\n    ]),\n    (\"make_table\", [\n        (([12, 30, 7], 5,), [[30], [], [12, 7], [], []]),\n        (([4, 4, 6], 2,), [[4, 6], []]),\n        (([], 3,), [[], [], []]),\n        (([5, 10, 15, 5], 5,), [[5, 10, 15], [], [], [], []]),\n        (([1, 2, 3], 1,), [[1, 2, 3]]),\n        (([9, 8, 7, 6], 4,), [[8], [9], [6], [7]]),\n        (([22, 12, 7, 12, 19], 5,), [[], [], [22, 12, 7], [], [19]]),\n    ]),\n    (\"first_single\", [\n        ((\"level\",), \"v\"),\n        ((\"banana\",), \"b\"),\n        ((\"aabb\",), \"\"),\n        ((\"\",), \"\"),\n        ((\"z\",), 'z'),\n        ((\"swiss\",), 'w'),\n        ((\"abcabd\",), 'c'),\n        ((\"aabbc\",), 'c'),\n        ((\"programming\",), 'p'),\n    ]),\n]\n\n\ndef same(expected, got):\n    \"\"\"True if `got` is an acceptable answer for `expected`.\"\"\"\n    if expected is None:  # a free place in the array\n        return got is None\n    if isinstance(expected, bool):\n        return isinstance(got, bool) and got == expected\n    if isinstance(expected, str):\n        return isinstance(got, str) and got == expected\n    if isinstance(expected, (list, tuple)):\n        return (type(got) is type(expected) and len(got) == len(expected)\n                and all(same(e, g) for e, g in zip(expected, got)))\n    if isinstance(expected, dict):\n        return (isinstance(got, dict) and set(got) == set(expected)\n                and all(same(expected[k], got[k]) for k in expected))\n    if isinstance(got, (bool, str, list, tuple, dict)) or got is None:\n        return False\n    if isinstance(got, (int, float)):\n        return math.isclose(got, expected, rel_tol=1e-9, abs_tol=1e-9)\n    return False\n\n\ndef call_text(name, args):\n    return \"%s(%s)\" % (name, \", \".join(repr(a) for a in args))\n\n\ndef load(number):\n    \"\"\"Import lab07_pN.py. Returns (module, None), or (None, reason).\n\n    reason is None when the file does not exist (the student has not written it yet).\n    A problem with a broken file does not stop the other problems.\n    \"\"\"\n    module_name = \"lab07_p%d\" % number\n    sys.modules.pop(module_name, None)\n    try:\n        return importlib.import_module(module_name), None\n    except ModuleNotFoundError as error:\n        if error.name == module_name:\n            return None, None\n        return None, \"%s: %s\" % (type(error).__name__, error)\n    except Exception as error:  # a syntax error, or a crash while the file loads\n        line = \"\"\n        if not isinstance(error, SyntaxError):\n            frames = [f for f in traceback.extract_tb(error.__traceback__)\n                      if f.filename.endswith(module_name + \".py\")]\n            if frames:\n                line = \" (%s.py, line %d)\" % (module_name, frames[-1].lineno)\n        return None, \"%s: %s%s\" % (type(error).__name__, error, line)\n\n\ndef check(number, name, cases):\n    title = \"Problem %d: %s\" % (number, name)\n    module, problem = load(number)\n    if module is None and problem is None:\n        print(\"%-24s NO FILE  (lab07_p%d.py not found in this folder)\" % (title, number))\n        return False\n    if module is None:\n        print(\"%-24s FAIL     (could not load lab07_p%d.py)\" % (title, number))\n        print(\"    \" + problem)\n        return False\n    func = getattr(module, name, None)\n    if func is None:\n        print(\"%-24s MISSING  (no function named %s in lab07_p%d.py)\" % (title, name, number))\n        return False\n\n    failures = []\n    all_none = True\n    starts = []  # how many failures there were before each case (to know which cases failed)\n    for args, expected in cases:\n        starts.append(len(failures))\n        try:\n            got = func(*copy.deepcopy(args))\n        except Exception as error:\n            all_none = False\n            failures.append(\"%s -> crashed: %s: %s\"\n                            % (call_text(name, args), type(error).__name__, error))\n            continue\n        if got is not None:\n            all_none = False\n        if not same(expected, got):\n            failures.append(\"%s -> expected %r, got %r\"\n                            % (call_text(name, args), expected, got))\n\n    starts.append(len(failures))\n    marks = \"\".join(\"x\" if starts[i + 1] > starts[i] else \".\" for i in range(len(cases)))\n    if all_none:\n        print(\"%-24s NOT DONE (returns None - did you forget `return`?)\" % title)\n        return False\n    if failures:\n        print(\"%-24s FAIL     (%d/%d cases pass)\"\n              % (title, len(cases) - len(failures), len(cases)))\n        print(\"    cases: %s  (. = pass, x = wrong)\" % marks)\n        for line in failures:\n            print(\"    \" + line)\n        return False\n    print(\"%-24s PASS     (%d/%d cases)\" % (title, len(cases), len(cases)))\n    return True\n\n\ndef main():\n    chosen = range(1, len(PROBLEMS) + 1)\n    if len(sys.argv) > 1:\n        try:\n            only = int(sys.argv[1])\n        except ValueError:\n            only = 0\n        if not 1 <= only <= len(PROBLEMS):\n            print(\"Usage: python test_lab07.py [problem number 1-%d]\" % len(PROBLEMS))\n            sys.exit(2)\n        chosen = [only]\n\n    score = 0\n    for number in chosen:\n        name, cases = PROBLEMS[number - 1]\n        if check(number, name, cases):\n            score += 1\n    print(\"-\" * 40)\n    print(\"Score: %d/%d\" % (score, len(chosen)))\n\n\nif __name__ == \"__main__\":\n    main()\n",
   "notebook": false
  },
  "lab08": {
   "id": "lab08",
   "title": "Lab 08 — Sorting",
   "intro": "<p><b>Goal:<\/b> put things in order, and use the order to solve problems.<\/p>\n<p>Like the other labs, you will <b>not<\/b> use <code>input()<\/code>. Each problem is a <b>function<\/b>: it gets its values from its <b>parameters<\/b> and gives the answer back with <b><code>return<\/code><\/b>. A test file calls your functions and checks the answers.<\/p>\n<blockquote><p>Before this lab: the Python guide pages of Module 8 (bubble, selection, insertion and merge sort).<\/p><\/blockquote>\n<blockquote><p>This is <b>Lab 08 on this website<\/b>. It is not the course's Lab 6 notebook, where you write bubble, selection and insertion sort yourself. You still do those.<\/p><\/blockquote>\n<h2>How to work<\/h2>\n<p>Each problem has its own file: <code>lab08_p1.py<\/code> for problem 1, <code>lab08_p2.py<\/code> for problem 2, and so on.<\/p>\n<ol><li>Open a problem on the website and press <b>Download lab08_pN.py<\/b>. Open it in IDLE or VS Code.<\/li><li>Do the example by hand first. Write the list on small pieces of paper and move them.<\/li><li>Write the Python. Keep the file name.<\/li><li><p>Run the tests. <b>On the website:<\/b> on the same problem page, press <b>Upload<\/b> and choose your file. The tests run by themselves. <b>On your computer:<\/b> put your files in the same folder as <code>test_lab08.py<\/code>, then run:<\/p>\n<pre><code>python test_lab08.py        # all problems you have files for\npython test_lab08.py 4      # only problem 4<\/code><\/pre><\/li><li>Read every <code>FAIL<\/code> line. It shows the call, the expected answer and your answer. Fix your file and upload it again.<\/li><\/ol>\n<h3>Rules<\/h3>\n<ul><li>No <code>input()<\/code>. No <code>print()<\/code> for the answer — use <code>return<\/code>.<\/li><li>Problems 1, 5, 6 and 8: do not use <code>sort()<\/code> or <code>sorted()<\/code>. One walk through the list is enough. The tests check it. In all other problems you may use them (guide page \"Python's own sort\").<\/li><li>Do not change the list you get, unless the problem says so. <code>sorted(nums)<\/code> makes a new list. <code>nums.sort()<\/code> changes the old one.<\/li><li>Keep the function names exactly as written.<\/li><li>Do not edit <code>test_lab08.py<\/code>.<\/li><\/ul>\n<h3>What to submit<\/h3>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Problem<\/th><th>Submit<\/th><\/tr><\/thead><tbody><tr><td>1–6<\/td><td><code>lab08_p1.py<\/code> … <code>lab08_p6.py<\/code>, uploaded on each problem page<\/td><\/tr><tr><td>7–8 (optional)<\/td><td>only if you want more practice<\/td><\/tr><\/tbody><\/table><\/div>",
   "problems": [
    {
     "num": 1,
     "title": "Wrong Neighbours",
     "when": "",
     "stars": 1.0,
     "speed": false,
     "ta": false,
     "fn": "wrong_neighbours",
     "params": [
      "nums"
     ],
     "html": "<p>Two neighbours are <b>wrong<\/b> when the left one is bigger than the right one. Count the wrong neighbours in <code>nums<\/code>. A sorted list has 0.<\/p>\n<pre><code class=\"lang-python\">def wrong_neighbours(nums):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>wrong_neighbours([1, 5, 3, 4])<\/code><\/td><td><code>1<\/code><\/td><\/tr><tr><td><code>wrong_neighbours([4, 3, 2, 1])<\/code><\/td><td><code>3<\/code><\/td><\/tr><tr><td><code>wrong_neighbours([1, 2, 2, 3])<\/code><\/td><td><code>0<\/code><\/td><\/tr><tr><td><code>wrong_neighbours([])<\/code><\/td><td><code>0<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<p>In the first example only 5 and 3 are wrong. In the third example 2 and 2 are equal, and that is fine.<\/p>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>This is the \"compare\" part of bubble sort, without the swap. How many pairs of neighbours does a list with 4 numbers have? Draw them: (0,1), (1,2), (2,3).<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<ol><li>Start a counter at 0.<\/li><li>Loop over the index <code>i<\/code> of the <b>left<\/b> neighbour. The right neighbour is at <code>i + 1<\/code>.<\/li><li>If the left one is bigger, add 1 to the counter.<\/li><li>Return the counter after the loop.<\/li><\/ol>\n<\/details>\n<details><summary>Hint 3 — watch out<\/summary>\n<p><code>IndexError<\/code>? The last number has no right neighbour, so the loop must stop one place earlier: <code>range(len(nums) - 1)<\/code>.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "[1, 5, 3, 4]"
       ],
       "expect": "1"
      },
      {
       "args": [
        "[4, 3, 2, 1]"
       ],
       "expect": "3"
      },
      {
       "args": [
        "[1, 2, 2, 3]"
       ],
       "expect": "0"
      },
      {
       "args": [
        "[]"
       ],
       "expect": "0"
      },
      {
       "args": [
        "[7]"
       ],
       "expect": "0"
      },
      {
       "args": [
        "[2, 1, 2, 1, 2]"
       ],
       "expect": "2"
      },
      {
       "args": [
        "[-1, -5, 0]"
       ],
       "expect": "1"
      },
      {
       "args": [
        "[3, 3, 3]"
       ],
       "expect": "0"
      },
      {
       "args": [
        "[10, 1, 2, 3, 0]"
       ],
       "expect": "2"
      }
     ]
    },
    {
     "num": 2,
     "title": "Rank the Scores",
     "when": "",
     "stars": 2.0,
     "speed": false,
     "ta": false,
     "fn": "ranks",
     "params": [
      "scores"
     ],
     "html": "<p>After a game, everybody wants to know their place. The highest score gets rank <code>1<\/code>. Return a list with the rank of every score, <b>in the same order as <code>scores<\/code><\/b>.<\/p>\n<p>Equal scores get the same rank. The rank is 1 + the number of people who have <b>more<\/b> points.<\/p>\n<pre><code class=\"lang-python\">def ranks(scores):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>ranks([50, 90, 70])<\/code><\/td><td><code>[3, 1, 2]<\/code><\/td><\/tr><tr><td><code>ranks([80, 80, 60])<\/code><\/td><td><code>[1, 1, 3]<\/code><\/td><\/tr><tr><td><code>ranks([5])<\/code><\/td><td><code>[1]<\/code><\/td><\/tr><tr><td><code>ranks([])<\/code><\/td><td><code>[]<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<p>In the second example two people share rank 1. The third person has two people in front, so the rank is 3, not 2.<\/p>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Sort the scores from big to small and write them down: 90, 70, 50. Now you can read the rank of each score from its place in this line.<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<ol><li>Make a new list, sorted from big to small. Do not change <code>scores<\/code>: you need its order for the answer.<\/li><li>Go through the old list. For each score, find its <b>first<\/b> place in the sorted list.<\/li><li>The rank is this place + 1, because the first index is 0.<\/li><\/ol>\n<\/details>\n<details><summary>Hint 3 — watch out<\/summary>\n<p><code>some_list.index(x)<\/code> gives the first place of <code>x<\/code>. This is good for equal scores: both find the same place. For [80, 80, 60], the places are 0, 0 and 2.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "[50, 90, 70]"
       ],
       "expect": "[3, 1, 2]"
      },
      {
       "args": [
        "[80, 80, 60]"
       ],
       "expect": "[1, 1, 3]"
      },
      {
       "args": [
        "[5]"
       ],
       "expect": "[1]"
      },
      {
       "args": [
        "[]"
       ],
       "expect": "[]"
      },
      {
       "args": [
        "[1, 2, 3, 4]"
       ],
       "expect": "[4, 3, 2, 1]"
      },
      {
       "args": [
        "[9, 9, 9]"
       ],
       "expect": "[1, 1, 1]"
      },
      {
       "args": [
        "[10, 30, 20, 30, 10]"
       ],
       "expect": "[4, 1, 3, 1, 4]"
      },
      {
       "args": [
        "[0, -5, 3]"
       ],
       "expect": "[2, 3, 1]"
      }
     ]
    },
    {
     "num": 3,
     "title": "The Middle Score",
     "when": "",
     "stars": 2.0,
     "speed": false,
     "ta": false,
     "fn": "median",
     "params": [
      "nums"
     ],
     "html": "<p>The <b>median<\/b> is the number in the middle, when all numbers stand in order.<\/p>\n<ul><li>Odd number of items: return the one in the middle.<\/li><li>Even number of items: there are two in the middle. Return their average (add them and divide by 2).<\/li><\/ul>\n<p><code>nums<\/code> has at least one number. Do not change it.<\/p>\n<pre><code class=\"lang-python\">def median(nums):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>median([7, 1, 5])<\/code><\/td><td><code>5<\/code><\/td><\/tr><tr><td><code>median([4, 1, 3, 2])<\/code><\/td><td><code>2.5<\/code><\/td><\/tr><tr><td><code>median([10])<\/code><\/td><td><code>10<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<p>In order the first list is 1, <b>5<\/b>, 7. The second list is 1, <b>2, 3<\/b>, 4, and (2 + 3) / 2 is 2.5.<\/p>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>First put the numbers in order. Then write the indexes under them. For 5 numbers the middle index is 2, for 7 numbers it is 3. How do you calculate it from the length?<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<ol><li>Make a sorted copy.<\/li><li><code>middle = len(nums) // 2<\/code>.<\/li><li>Is the length odd? Then the number at <code>middle<\/code> is the answer.<\/li><li>Is it even? Then <code>middle<\/code> is the <b>right<\/b> one of the two. The other one is just before it.<\/li><\/ol>\n<\/details>\n<details><summary>Hint 3 — watch out<\/summary>\n<p>Try it with 4 numbers: <code>4 // 2<\/code> is 2. The indexes are 0, 1, 2, 3 and the two in the middle are 1 and 2. For the average use <code>/<\/code>, not <code>//<\/code>.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "[7, 1, 5]"
       ],
       "expect": "5"
      },
      {
       "args": [
        "[4, 1, 3, 2]"
       ],
       "expect": "2.5"
      },
      {
       "args": [
        "[10]"
       ],
       "expect": "10"
      },
      {
       "args": [
        "[1, 2]"
       ],
       "expect": "1.5"
      },
      {
       "args": [
        "[5, 5, 5, 5]"
       ],
       "expect": "5.0"
      },
      {
       "args": [
        "[9, -3, 0, 4, 4]"
       ],
       "expect": "4"
      },
      {
       "args": [
        "[100, 1, 50, 2, 75, 3]"
       ],
       "expect": "26.5"
      }
     ]
    },
    {
     "num": 4,
     "title": "Short Words First",
     "when": "",
     "stars": 2.0,
     "speed": false,
     "ta": false,
     "fn": "short_first",
     "params": [
      "words"
     ],
     "html": "<p>Return a new list with the words in order of their <b>length<\/b>, the shortest first. Words with the same length stand in the order of the <b>alphabet<\/b>. All words are in small letters.<\/p>\n<pre><code class=\"lang-python\">def short_first(words):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>short_first([\"pear\", \"fig\", \"kiwi\"])<\/code><\/td><td><code>[\"fig\", \"kiwi\", \"pear\"]<\/code><\/td><\/tr><tr><td><code>short_first([\"bb\", \"a\", \"ab\"])<\/code><\/td><td><code>[\"a\", \"ab\", \"bb\"]<\/code><\/td><\/tr><tr><td><code>short_first([])<\/code><\/td><td><code>[]<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p><code>sorted(words)<\/code> sorts by the alphabet. <code>sorted(words, key=len)<\/code> sorts by the length. Here you need both. What happens if you do one after the other?<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>Way A: sort two times. Python's sort is <b>stable<\/b>: equal items keep their old order. So which sort must come last, the important one or the other one?<\/p>\n<p>Way B: write a small function that gives back a tuple with two things: first the length, then the word. Use it as <code>key<\/code>.<\/p>\n<\/details>\n<details><summary>Hint 3 — watch out<\/summary>\n<p>Python compares tuples from the left. <code>(3, \"fig\")<\/code> comes before <code>(4, \"kiwi\")<\/code> because 3 &lt; 4. When the first items are equal, it compares the second items.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "['pear', 'fig', 'kiwi']"
       ],
       "expect": "['fig', 'kiwi', 'pear']"
      },
      {
       "args": [
        "['bb', 'a', 'ab']"
       ],
       "expect": "['a', 'ab', 'bb']"
      },
      {
       "args": [
        "[]"
       ],
       "expect": "[]"
      },
      {
       "args": [
        "['z', 'y', 'x']"
       ],
       "expect": "['x', 'y', 'z']"
      },
      {
       "args": [
        "['tree', 'bee', 'ant', 'seed', 'o']"
       ],
       "expect": "['o', 'ant', 'bee', 'seed', 'tree']"
      },
      {
       "args": [
        "['same', 'same']"
       ],
       "expect": "['same', 'same']"
      },
      {
       "args": [
        "['queue', 'stack', 'graph', 'heap']"
       ],
       "expect": "['heap', 'graph', 'queue', 'stack']"
      }
     ]
    },
    {
     "num": 5,
     "title": "Three Colours",
     "when": "",
     "stars": 2.5,
     "speed": false,
     "ta": false,
     "fn": "three_colours",
     "params": [
      "balls"
     ],
     "html": "<p>A box holds red, white and blue balls. Return a new list with all the red ones first (<code>\"R\"<\/code>), then the white ones (<code>\"W\"<\/code>), then the blue ones (<code>\"B\"<\/code>).<\/p>\n<p>Do <b>not<\/b> use <code>sort()<\/code> or <code>sorted()<\/code>. You can do it with one walk through the list.<\/p>\n<pre><code class=\"lang-python\">def three_colours(balls):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>three_colours([\"B\", \"R\", \"W\", \"R\"])<\/code><\/td><td><code>[\"R\", \"R\", \"W\", \"B\"]<\/code><\/td><\/tr><tr><td><code>three_colours([\"W\", \"W\"])<\/code><\/td><td><code>[\"W\", \"W\"]<\/code><\/td><\/tr><tr><td><code>three_colours([])<\/code><\/td><td><code>[]<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Imagine that you do this with real balls and three empty boxes. You never compare two balls. What do you do with each ball?<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>There are two good ways:<\/p>\n<ul><li>Three empty lists. Put every ball into the list of its colour. Join the three lists at the end.<\/li><li>Three counters. Count every colour. Then build the answer: <code>[\"R\"] * reds<\/code> makes a list with this many <code>\"R\"<\/code>.<\/li><\/ul>\n<\/details>\n<details><summary>Hint 3 — watch out<\/summary>\n<p>The alphabet does not help here: B &lt; R &lt; W, but we want R, W, B.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "['B', 'R', 'W', 'R']"
       ],
       "expect": "['R', 'R', 'W', 'B']"
      },
      {
       "args": [
        "['W', 'W']"
       ],
       "expect": "['W', 'W']"
      },
      {
       "args": [
        "[]"
       ],
       "expect": "[]"
      },
      {
       "args": [
        "['B', 'W', 'R']"
       ],
       "expect": "['R', 'W', 'B']"
      },
      {
       "args": [
        "['R']"
       ],
       "expect": "['R']"
      },
      {
       "args": [
        "['B', 'B', 'R', 'W', 'B', 'R', 'W']"
       ],
       "expect": "['R', 'R', 'W', 'W', 'B', 'B', 'B']"
      },
      {
       "args": [
        "['W', 'R', 'W', 'R']"
       ],
       "expect": "['R', 'R', 'W', 'W']"
      }
     ]
    },
    {
     "num": 6,
     "title": "Squares in Order",
     "when": "",
     "stars": 3.0,
     "speed": false,
     "ta": false,
     "fn": "sorted_squares",
     "params": [
      "nums"
     ],
     "html": "<p><code>nums<\/code> is <b>sorted<\/b>, but it can have negative numbers. Return a sorted list with the <b>square<\/b> of every number (the square of 3 is 3 × 3 = 9).<\/p>\n<p>Do <b>not<\/b> use <code>sort()<\/code> or <code>sorted()<\/code>. The order of <code>nums<\/code> helps you.<\/p>\n<pre><code class=\"lang-python\">def sorted_squares(nums):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>sorted_squares([-4, -1, 0, 3])<\/code><\/td><td><code>[0, 1, 9, 16]<\/code><\/td><\/tr><tr><td><code>sorted_squares([1, 2, 3])<\/code><\/td><td><code>[1, 4, 9]<\/code><\/td><\/tr><tr><td><code>sorted_squares([-3, -2])<\/code><\/td><td><code>[4, 9]<\/code><\/td><\/tr><tr><td><code>sorted_squares([])<\/code><\/td><td><code>[]<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<p>Just squaring gives 16, 1, 0, 9. This is not sorted, because (-4) × (-4) is 16.<\/p>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Write the squares under <code>[-4, -1, 0, 3]<\/code>: 16, 1, 0, 9. Where can the <b>biggest<\/b> square be? Only at two places. Which ones?<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>Put one finger on the first number and one finger on the last. Which of the two squares is bigger? Write it down. Which finger has to move now, and in which direction? Go on until every number is used. This is merging, from the outside to the inside.<\/p>\n<\/details>\n<details><summary>Hint 3 — watch out<\/summary>\n<p>You find the biggest square <b>first<\/b>, but it must stand <b>last<\/b> in the answer. So collect the squares from big to small, and turn the list around at the end with <code>result[::-1]<\/code>. Check the last number: when both fingers are on it, is it still added?<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "[-4, -1, 0, 3]"
       ],
       "expect": "[0, 1, 9, 16]"
      },
      {
       "args": [
        "[1, 2, 3]"
       ],
       "expect": "[1, 4, 9]"
      },
      {
       "args": [
        "[-3, -2]"
       ],
       "expect": "[4, 9]"
      },
      {
       "args": [
        "[]"
       ],
       "expect": "[]"
      },
      {
       "args": [
        "[-7, -3, 2, 3, 11]"
       ],
       "expect": "[4, 9, 9, 49, 121]"
      },
      {
       "args": [
        "[-5]"
       ],
       "expect": "[25]"
      },
      {
       "args": [
        "[-2, 2]"
       ],
       "expect": "[4, 4]"
      },
      {
       "args": [
        "[0, 0, 1]"
       ],
       "expect": "[0, 0, 1]"
      },
      {
       "args": [
        "[-10, -9, -8, 1]"
       ],
       "expect": "[1, 64, 81, 100]"
      }
     ]
    },
    {
     "num": 7,
     "title": "Closest to Home",
     "when": "optional",
     "stars": 2.5,
     "speed": false,
     "ta": false,
     "fn": "closest_first",
     "params": [
      "points"
     ],
     "html": "<p>Every point is a tuple <code>(x, y)<\/code>. Home is <code>(0, 0)<\/code>. Return a new list, the point closest to home first. The same distance: keep the old order.<\/p>\n<p>The distance is √(x² + y²). You do not need the root: if x² + y² is smaller, the root is smaller too.<\/p>\n<pre><code class=\"lang-python\">def closest_first(points):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>closest_first([(3, 4), (1, 1), (0, 2)])<\/code><\/td><td><code>[(1, 1), (0, 2), (3, 4)]<\/code><\/td><\/tr><tr><td><code>closest_first([(0, 5), (5, 0)])<\/code><\/td><td><code>[(0, 5), (5, 0)]<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Which number do you want to sort by? Calculate it for the three points of the first example.<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>Write a small function that gets one point and returns x² + y². Give this function to <code>sorted<\/code> as <code>key<\/code>, without brackets: <code>key=far<\/code>, not <code>key=far()<\/code>.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "[(3, 4), (1, 1), (0, 2)]"
       ],
       "expect": "[(1, 1), (0, 2), (3, 4)]"
      },
      {
       "args": [
        "[(0, 5), (5, 0)]"
       ],
       "expect": "[(0, 5), (5, 0)]"
      },
      {
       "args": [
        "[(5, 0), (0, 5)]"
       ],
       "expect": "[(5, 0), (0, 5)]"
      },
      {
       "args": [
        "[]"
       ],
       "expect": "[]"
      },
      {
       "args": [
        "[(-1, 0), (0, 0), (2, -2)]"
       ],
       "expect": "[(0, 0), (-1, 0), (2, -2)]"
      },
      {
       "args": [
        "[(10, 10), (-3, 1), (1, -3), (2, 2)]"
       ],
       "expect": "[(2, 2), (-3, 1), (1, -3), (10, 10)]"
      }
     ]
    },
    {
     "num": 8,
     "title": "Merge the Queues",
     "when": "optional",
     "stars": 3.0,
     "speed": false,
     "ta": false,
     "fn": "merge_queues",
     "params": [
      "first",
      "second"
     ],
     "html": "<p>In Lab 05 you merged two lists. This time you write down <b>where<\/b> each one came from.<\/p>\n<p>Two queues of people stand in front of a door. Everybody has a ticket number, and each queue is already <b>sorted<\/b>. Let them in through one door, the smallest number first.<\/p>\n<p>Return a list of strings that says <b>who comes from where<\/b>: <code>\"1\"<\/code> when the next person comes from the first queue, <code>\"2\"<\/code> when they come from the second. Equal numbers: the first queue goes first. Do not use <code>sort()<\/code> or <code>sorted()<\/code>.<\/p>\n<pre><code class=\"lang-python\">def merge_queues(first, second):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>merge_queues([2, 7], [3, 5])<\/code><\/td><td><code>[\"1\", \"2\", \"2\", \"1\"]<\/code><\/td><\/tr><tr><td><code>merge_queues([4], [4])<\/code><\/td><td><code>[\"1\", \"2\"]<\/code><\/td><\/tr><tr><td><code>merge_queues([], [1, 2])<\/code><\/td><td><code>[\"2\", \"2\"]<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<p>In the first example the order is 2 (first queue), 3, 5 (second queue), 7 (first queue).<\/p>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Only the first person of each queue can be next. Look at the guide page \"Merge sort\".<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>Keep one index for each queue. While both queues have people: compare the two in front, write down <code>\"1\"<\/code> or <code>\"2\"<\/code>, and move this index. When one queue is empty, everybody in the other queue goes in.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "[2, 7]",
        "[3, 5]"
       ],
       "expect": "['1', '2', '2', '1']"
      },
      {
       "args": [
        "[4]",
        "[4]"
       ],
       "expect": "['1', '2']"
      },
      {
       "args": [
        "[]",
        "[1, 2]"
       ],
       "expect": "['2', '2']"
      },
      {
       "args": [
        "[1, 2, 3]",
        "[]"
       ],
       "expect": "['1', '1', '1']"
      },
      {
       "args": [
        "[5, 6]",
        "[1, 2]"
       ],
       "expect": "['2', '2', '1', '1']"
      },
      {
       "args": [
        "[1, 1, 3]",
        "[1, 2, 9, 10]"
       ],
       "expect": "['1', '1', '2', '2', '1', '2', '2']"
      },
      {
       "args": [
        "[]",
        "[]"
       ],
       "expect": "[]"
      }
     ]
    }
   ],
   "starters": {
    "1": "\"\"\"\nLab 08, Problem 1 - Wrong Neighbours\n\nWrite the body of the function below. Save this file as lab08_p1.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab08.py 1\n\"\"\"\n\n\ndef wrong_neighbours(nums):\n    \"\"\"Return how many times a number is bigger than its right neighbour.\n\n    wrong_neighbours([1, 5, 3, 4]) -> 1\n    \"\"\"\n",
    "2": "\"\"\"\nLab 08, Problem 2 - Rank the Scores\n\nWrite the body of the function below. Save this file as lab08_p2.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab08.py 2\n\"\"\"\n\n\ndef ranks(scores):\n    \"\"\"Return the rank of every score (1 = the highest), in the old order.\n\n    ranks([50, 90, 70]) -> [3, 1, 2]\n    \"\"\"\n",
    "3": "\"\"\"\nLab 08, Problem 3 - The Middle Score\n\nWrite the body of the function below. Save this file as lab08_p3.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab08.py 3\n\"\"\"\n\n\ndef median(nums):\n    \"\"\"Return the median: the middle number, or the average of the two middle numbers.\n\n    median([7, 1, 5]) -> 5\n    \"\"\"\n",
    "4": "\"\"\"\nLab 08, Problem 4 - Short Words First\n\nWrite the body of the function below. Save this file as lab08_p4.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab08.py 4\n\"\"\"\n\n\ndef short_first(words):\n    \"\"\"Return the words from short to long. Same length: by the alphabet.\n\n    short_first([\"pear\", \"fig\", \"kiwi\"]) -> [\"fig\", \"kiwi\", \"pear\"]\n    \"\"\"\n",
    "5": "\"\"\"\nLab 08, Problem 5 - Three Colours\n\nWrite the body of the function below. Save this file as lab08_p5.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab08.py 5\n\"\"\"\n\n\ndef three_colours(balls):\n    \"\"\"Return the balls in the order R, W, B (without sort or sorted).\n\n    three_colours([\"B\", \"R\", \"W\", \"R\"]) -> [\"R\", \"R\", \"W\", \"B\"]\n    \"\"\"\n",
    "6": "\"\"\"\nLab 08, Problem 6 - Squares in Order\n\nWrite the body of the function below. Save this file as lab08_p6.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab08.py 6\n\"\"\"\n\n\ndef sorted_squares(nums):\n    \"\"\"Return the squares of a sorted list, in order (without sort or sorted).\n\n    sorted_squares([-4, -1, 0, 3]) -> [0, 1, 9, 16]\n    \"\"\"\n",
    "7": "\"\"\"\nLab 08, Problem 7 - Closest to Home\n\nWrite the body of the function below. Save this file as lab08_p7.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab08.py 7\n\"\"\"\n\n\ndef closest_first(points):\n    \"\"\"Return the points in the order of their distance from (0, 0).\n\n    closest_first([(3, 4), (1, 1), (0, 2)]) -> [(1, 1), (0, 2), (3, 4)]\n    \"\"\"\n",
    "8": "\"\"\"\nLab 08, Problem 8 - Merge the Queues\n\nWrite the body of the function below. Save this file as lab08_p8.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab08.py 8\n\"\"\"\n\n\ndef merge_queues(first, second):\n    \"\"\"Return \"1\" or \"2\" for every person: which queue they come from.\n\n    merge_queues([2, 7], [3, 5]) -> [\"1\", \"2\", \"2\", \"1\"]\n    \"\"\"\n"
   },
   "test": "\"\"\"\nTests for Lab 08. Do not edit this file.\n\nEach problem has its own file: lab08_p1.py ... lab08_p8.py.\nKeep them in the same folder as this file.\n\nRun all problems:      python test_lab08.py\nRun one problem only:  python test_lab08.py 3\n\"\"\"\n\nimport copy\nimport importlib\nimport math\nimport sys\nimport traceback\n\n\n# (function name, list of (arguments, expected return value))\n\n\nPROBLEMS = [\n    (\"wrong_neighbours\", [\n        (([1, 5, 3, 4],), 1),\n        (([4, 3, 2, 1],), 3),\n        (([1, 2, 2, 3],), 0),\n        (([],), 0),\n        (([7],), 0),\n        (([2, 1, 2, 1, 2],), 2),\n        (([-1, -5, 0],), 1),\n        (([3, 3, 3],), 0),\n        (([10, 1, 2, 3, 0],), 2),\n    ]),\n    (\"ranks\", [\n        (([50, 90, 70],), [3, 1, 2]),\n        (([80, 80, 60],), [1, 1, 3]),\n        (([5],), [1]),\n        (([],), []),\n        (([1, 2, 3, 4],), [4, 3, 2, 1]),\n        (([9, 9, 9],), [1, 1, 1]),\n        (([10, 30, 20, 30, 10],), [4, 1, 3, 1, 4]),\n        (([0, -5, 3],), [2, 3, 1]),\n    ]),\n    (\"median\", [\n        (([7, 1, 5],), 5),\n        (([4, 1, 3, 2],), 2.5),\n        (([10],), 10),\n        (([1, 2],), 1.5),\n        (([5, 5, 5, 5],), 5.0),\n        (([9, -3, 0, 4, 4],), 4),\n        (([100, 1, 50, 2, 75, 3],), 26.5),\n    ]),\n    (\"short_first\", [\n        (([\"pear\", \"fig\", \"kiwi\"],), [\"fig\", \"kiwi\", \"pear\"]),\n        (([\"bb\", \"a\", \"ab\"],), [\"a\", \"ab\", \"bb\"]),\n        (([],), []),\n        (([\"z\", \"y\", \"x\"],), ['x', 'y', 'z']),\n        (([\"tree\", \"bee\", \"ant\", \"seed\", \"o\"],), ['o', 'ant', 'bee', 'seed', 'tree']),\n        (([\"same\", \"same\"],), ['same', 'same']),\n        (([\"queue\", \"stack\", \"graph\", \"heap\"],), ['heap', 'graph', 'queue', 'stack']),\n    ]),\n    (\"three_colours\", [\n        (([\"B\", \"R\", \"W\", \"R\"],), [\"R\", \"R\", \"W\", \"B\"]),\n        (([\"W\", \"W\"],), [\"W\", \"W\"]),\n        (([],), []),\n        (([\"B\", \"W\", \"R\"],), ['R', 'W', 'B']),\n        (([\"R\"],), ['R']),\n        (([\"B\", \"B\", \"R\", \"W\", \"B\", \"R\", \"W\"],), ['R', 'R', 'W', 'W', 'B', 'B', 'B']),\n        (([\"W\", \"R\", \"W\", \"R\"],), ['R', 'R', 'W', 'W']),\n    ]),\n    (\"sorted_squares\", [\n        (([-4, -1, 0, 3],), [0, 1, 9, 16]),\n        (([1, 2, 3],), [1, 4, 9]),\n        (([-3, -2],), [4, 9]),\n        (([],), []),\n        (([-7, -3, 2, 3, 11],), [4, 9, 9, 49, 121]),\n        (([-5],), [25]),\n        (([-2, 2],), [4, 4]),\n        (([0, 0, 1],), [0, 0, 1]),\n        (([-10, -9, -8, 1],), [1, 64, 81, 100]),\n    ]),\n    (\"closest_first\", [\n        (([(3, 4), (1, 1), (0, 2)],), [(1, 1), (0, 2), (3, 4)]),\n        (([(0, 5), (5, 0)],), [(0, 5), (5, 0)]),\n        (([(5, 0), (0, 5)],), [(5, 0), (0, 5)]),\n        (([],), []),\n        (([(-1, 0), (0, 0), (2, -2)],), [(0, 0), (-1, 0), (2, -2)]),\n        (([(10, 10), (-3, 1), (1, -3), (2, 2)],), [(2, 2), (-3, 1), (1, -3), (10, 10)]),\n    ]),\n    (\"merge_queues\", [\n        (([2, 7], [3, 5],), [\"1\", \"2\", \"2\", \"1\"]),\n        (([4], [4],), [\"1\", \"2\"]),\n        (([], [1, 2],), [\"2\", \"2\"]),\n        (([1, 2, 3], [],), ['1', '1', '1']),\n        (([5, 6], [1, 2],), ['2', '2', '1', '1']),\n        (([1, 1, 3], [1, 2, 9, 10],), ['1', '1', '2', '2', '1', '2', '2']),\n        (([], [],), []),\n    ]),\n]\n\n\n# Extra things the test checks: function name -> what is not allowed.\nRULES = {'three_colours': 'no sort', 'sorted_squares': 'no sort', 'merge_queues': 'no sort'}\n\n\nclass NoSort(list):\n    \"\"\"A normal list, but .sort() stops your program.\"\"\"\n\n    def sort(self, *args, **kwargs):\n        raise AssertionError(\"do not use sort() or sorted() in this problem\")\n\n\ndef no_sorted(*args, **kwargs):\n    raise AssertionError(\"do not use sort() or sorted() in this problem\")\n\n\ndef nodes_of(node):\n    \"\"\"All nodes of a list, each one once.\"\"\"\n    found = []\n    while hasattr(node, \"next\") and not any(node is n for n in found):\n        found.append(node)\n        node = node.next\n    return found\n\n\ndef same(expected, got):\n    \"\"\"True if `got` is an acceptable answer for `expected`.\"\"\"\n    if expected is None:  # a free place in the array\n        return got is None\n    if isinstance(expected, bool):\n        return isinstance(got, bool) and got == expected\n    if isinstance(expected, str):\n        return isinstance(got, str) and got == expected\n    if isinstance(expected, (list, tuple)):\n        return (type(got) is type(expected) and len(got) == len(expected)\n                and all(same(e, g) for e, g in zip(expected, got)))\n    if isinstance(expected, dict):\n        return (isinstance(got, dict) and set(got) == set(expected)\n                and all(same(expected[k], got[k]) for k in expected))\n    if isinstance(expected, int) and isinstance(got, float):\n        return False\n    if isinstance(got, (bool, str, list, tuple, dict)) or got is None:\n        return False\n    if isinstance(got, (int, float)):\n        return math.isclose(got, expected, rel_tol=1e-9, abs_tol=1e-9)\n    return False\n\n\ndef call_text(name, args):\n    return \"%s(%s)\" % (name, \", \".join(repr(a) for a in args))\n\n\ndef load(number):\n    \"\"\"Import lab08_pN.py. Returns (module, None), or (None, reason).\n\n    reason is None when the file does not exist (the student has not written it yet).\n    A problem with a broken file does not stop the other problems.\n    \"\"\"\n    module_name = \"lab08_p%d\" % number\n    sys.modules.pop(module_name, None)\n    try:\n        return importlib.import_module(module_name), None\n    except ModuleNotFoundError as error:\n        if error.name == module_name:\n            return None, None\n        return None, \"%s: %s\" % (type(error).__name__, error)\n    except Exception as error:  # a syntax error, or a crash while the file loads\n        line = \"\"\n        if not isinstance(error, SyntaxError):\n            frames = [f for f in traceback.extract_tb(error.__traceback__)\n                      if f.filename.endswith(module_name + \".py\")]\n            if frames:\n                line = \" (%s.py, line %d)\" % (module_name, frames[-1].lineno)\n        return None, \"%s: %s%s\" % (type(error).__name__, error, line)\n\n\ndef check(number, name, cases):\n    title = \"Problem %d: %s\" % (number, name)\n    module, problem = load(number)\n    if module is None and problem is None:\n        print(\"%-24s NO FILE  (lab08_p%d.py not found in this folder)\" % (title, number))\n        return False\n    if module is None:\n        print(\"%-24s FAIL     (could not load lab08_p%d.py)\" % (title, number))\n        print(\"    \" + problem)\n        return False\n    func = getattr(module, name, None)\n    if func is None:\n        print(\"%-24s MISSING  (no function named %s in lab08_p%d.py)\" % (title, name, number))\n        return False\n\n    failures = []\n    all_none = True\n    starts = []  # how many failures there were before each case (to know which cases failed)\n    for args, expected in cases:\n        starts.append(len(failures))\n        try:\n            values = list(copy.deepcopy(args))\n            if RULES.get(name) == \"no sort\":\n                module.sorted = no_sorted\n                values = [NoSort(v) if isinstance(v, list) else v for v in values]\n            got = func(*values)\n            got = list(got) if isinstance(got, NoSort) else got\n        except RecursionError:\n            all_none = False\n            failures.append(\"%s -> your function calls itself again and again and never stops. Which case must stop it?\"\n                            % call_text(name, args))\n            continue\n        except Exception as error:\n            all_none = False\n            failures.append(\"%s -> crashed: %s: %s\"\n                            % (call_text(name, args), type(error).__name__, error))\n            continue\n        if got is not None:\n            all_none = False\n        if values != list(args):\n            failures.append(\"%s -> you changed the list you got. Work on a copy, for example list(...)\"\n                            % call_text(name, args))\n            continue\n        if not same(expected, got):\n            failures.append(\"%s -> expected %r, got %r\"\n                            % (call_text(name, args), expected, got))\n\n    starts.append(len(failures))\n    marks = \"\".join(\"x\" if starts[i + 1] > starts[i] else \".\" for i in range(len(cases)))\n    if all_none:\n        print(\"%-24s NOT DONE (returns None - did you forget `return`?)\" % title)\n        return False\n    if failures:\n        print(\"%-24s FAIL     (%d/%d cases pass)\"\n              % (title, len(cases) - len(failures), len(cases)))\n        print(\"    cases: %s  (. = pass, x = wrong)\" % marks)\n        for line in failures:\n            print(\"    \" + line)\n        return False\n    print(\"%-24s PASS     (%d/%d cases)\" % (title, len(cases), len(cases)))\n    return True\n\n\ndef main():\n    chosen = range(1, len(PROBLEMS) + 1)\n    if len(sys.argv) > 1:\n        try:\n            only = int(sys.argv[1])\n        except ValueError:\n            only = 0\n        if not 1 <= only <= len(PROBLEMS):\n            print(\"Usage: python test_lab08.py [problem number 1-%d]\" % len(PROBLEMS))\n            sys.exit(2)\n        chosen = [only]\n\n    score = 0\n    for number in chosen:\n        name, cases = PROBLEMS[number - 1]\n        if check(number, name, cases):\n            score += 1\n    print(\"-\" * 40)\n    print(\"Score: %d/%d\" % (score, len(chosen)))\n\n\nif __name__ == \"__main__\":\n    main()\n",
   "notebook": false
  },
  "lab09": {
   "id": "lab09",
   "title": "Lab 09 — Linked Lists",
   "intro": "<p><b>Goal:<\/b> walk along nodes, and change a list by changing its arrows.<\/p>\n<p>Like the other labs, you will <b>not<\/b> use <code>input()<\/code>. Each problem is a <b>function<\/b>: it gets its values from its <b>parameters<\/b> and gives the answer back with <b><code>return<\/code><\/b>. A test file calls your functions and checks the answers.<\/p>\n<blockquote><p>Before this lab: the Python guide pages of Module 9 (nodes, walking, insert, delete).<\/p><\/blockquote>\n<blockquote><p>This is <b>Lab 09 on this website<\/b>. It is not the course's Lab 7 notebook, where you write the methods of a linked list class. You still do those.<\/p><\/blockquote>\n<h2>The nodes in this lab<\/h2>\n<p>Every file has the class <code>Node<\/code> at the top. Do not change it.<\/p>\n<pre><code class=\"lang-python\">class Node:\n    def __init__(self, value, next=None):\n        self.value = value\n        self.next = next<\/code><\/pre>\n<ul><li>Your function gets <code>head<\/code>: the <b>first node<\/b> of the list. It is not a Python list, so <code>len(head)<\/code> and <code>head[0]<\/code> do not work.<\/li><li>An empty list is <code>None<\/code>.<\/li><li>In the tables, <code>(3 -&gt; 1 -&gt; 2)<\/code> means three nodes, and <code>head<\/code> is the node with the 3. The test makes these nodes for you.<\/li><li>\"Return the list\" means: return its <b>first node<\/b>.<\/li><li><code>(3 -&gt; 1 -&gt; 2)<\/code> is a picture. You cannot type it in Python. To try your function yourself, build the nodes by hand: <code>head = Node(3, Node(1, Node(2)))<\/code>.<\/li><\/ul>\n<h2>How to work<\/h2>\n<p>Each problem has its own file: <code>lab09_p1.py<\/code> for problem 1, <code>lab09_p2.py<\/code> for problem 2, and so on.<\/p>\n<ol><li>Open a problem on the website and press <b>Download lab09_pN.py<\/b>. Open it in IDLE or VS Code.<\/li><li>Do the example by hand first. Draw the boxes and arrows. Put your finger on the head and move it, one arrow at a time.<\/li><li>Write the Python. Keep the file name.<\/li><li><p>Run the tests. <b>On the website:<\/b> on the same problem page, press <b>Upload<\/b> and choose your file. The tests run by themselves. <b>On your computer:<\/b> put your files in the same folder as <code>test_lab09.py<\/code>, then run:<\/p>\n<pre><code>python test_lab09.py        # all problems you have files for\npython test_lab09.py 4      # only problem 4<\/code><\/pre><\/li><li>Read every <code>FAIL<\/code> line. It shows the call, the expected answer and your answer. Fix your file and upload it again.<\/li><\/ol>\n<h3>Rules<\/h3>\n<ul><li>No <code>input()<\/code>. No <code>print()<\/code> for the answer — use <code>return<\/code>.<\/li><li>Work with the nodes. Do not copy the values into a Python list first (only problem 3 starts with one).<\/li><li>Before you write <code>node.next<\/code> or <code>node.value<\/code>, ask: can <code>node<\/code> be <code>None<\/code> here?<\/li><li>Keep the function names exactly as written.<\/li><li>Do not edit <code>test_lab09.py<\/code>.<\/li><\/ul>\n<h3>What to submit<\/h3>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Problem<\/th><th>Submit<\/th><\/tr><\/thead><tbody><tr><td>1–6<\/td><td><code>lab09_p1.py<\/code> … <code>lab09_p6.py<\/code>, uploaded on each problem page<\/td><\/tr><tr><td>7–8 (optional)<\/td><td>only if you want more practice<\/td><\/tr><\/tbody><\/table><\/div>",
   "problems": [
    {
     "num": 1,
     "title": "Add Them Up",
     "when": "",
     "stars": 1.0,
     "speed": false,
     "ta": false,
     "fn": "add_up",
     "params": [
      "head"
     ],
     "html": "<p>Return the sum of all values in the list. An empty list has the sum <code>0<\/code>.<\/p>\n<pre><code class=\"lang-python\">def add_up(head):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>add_up((3 -&gt; 1 -&gt; 2))<\/code><\/td><td><code>6<\/code><\/td><\/tr><tr><td><code>add_up((5))<\/code><\/td><td><code>5<\/code><\/td><\/tr><tr><td><code>add_up(None)<\/code><\/td><td><code>0<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Put your finger on the first node. Say the number. Follow the arrow. Say the new sum. When do you stop?<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<ol><li>A variable for the sum starts at 0.<\/li><li><code>current<\/code> starts at <code>head<\/code>.<\/li><li>While <code>current<\/code> is not <code>None<\/code>: add its value, then move <code>current<\/code> to the next node.<\/li><li>Return the sum after the loop.<\/li><\/ol>\n<\/details>\n<details><summary>Hint 3 — watch out<\/summary>\n<p>If the website says TIMEOUT, or the test on your computer never stops (press Ctrl+C), your loop never ends. Did you write the line that moves <code>current<\/code>? Is it <b>inside<\/b> the loop?<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "(3 -> 1 -> 2)"
       ],
       "expect": "6"
      },
      {
       "args": [
        "(5)"
       ],
       "expect": "5"
      },
      {
       "args": [
        "None"
       ],
       "expect": "0"
      },
      {
       "args": [
        "(1 -> 1 -> 1 -> 1)"
       ],
       "expect": "4"
      },
      {
       "args": [
        "(-4 -> 4)"
       ],
       "expect": "0"
      },
      {
       "args": [
        "(10 -> 20 -> 30 -> 40 -> 50)"
       ],
       "expect": "150"
      }
     ]
    },
    {
     "num": 2,
     "title": "The Biggest Value",
     "when": "",
     "stars": 1.5,
     "speed": false,
     "ta": false,
     "fn": "biggest",
     "params": [
      "head"
     ],
     "html": "<p>Return the biggest value in the list. If the list is empty, return <code>None<\/code>. The numbers can all be negative.<\/p>\n<pre><code class=\"lang-python\">def biggest(head):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>biggest((3 -&gt; 9 -&gt; 2))<\/code><\/td><td><code>9<\/code><\/td><\/tr><tr><td><code>biggest((-5 -&gt; -2 -&gt; -8))<\/code><\/td><td><code>-2<\/code><\/td><\/tr><tr><td><code>biggest(None)<\/code><\/td><td><code>None<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>It is the same walk as in problem 1. What do you remember on the way, instead of the sum?<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<ol><li>First deal with the empty list.<\/li><li>Remember the value of the <b>first<\/b> node as the biggest so far.<\/li><li>Walk. If a value is bigger, remember this one instead.<\/li><\/ol>\n<\/details>\n<details><summary>Hint 3 — watch out<\/summary>\n<p>Do not start with 0. In <code>(-5 -&gt; -2 -&gt; -8)<\/code> the answer is -2, but 0 is bigger than all of them.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "(3 -> 9 -> 2)"
       ],
       "expect": "9"
      },
      {
       "args": [
        "(-5 -> -2 -> -8)"
       ],
       "expect": "-2"
      },
      {
       "args": [
        "None"
       ],
       "expect": "None"
      },
      {
       "args": [
        "(7)"
       ],
       "expect": "7"
      },
      {
       "args": [
        "(1 -> 2 -> 3 -> 4)"
       ],
       "expect": "4"
      },
      {
       "args": [
        "(4 -> 3 -> 2 -> 1)"
       ],
       "expect": "4"
      },
      {
       "args": [
        "(6 -> 6)"
       ],
       "expect": "6"
      }
     ]
    },
    {
     "num": 3,
     "title": "From List to Nodes",
     "when": "",
     "stars": 2.0,
     "speed": false,
     "ta": false,
     "fn": "make_nodes",
     "params": [
      "values"
     ],
     "html": "<p><code>values<\/code> is a normal Python list. Make a linked list with the same values in the same order, and return its first node. For <code>[]<\/code> return <code>None<\/code>.<\/p>\n<pre><code class=\"lang-python\">def make_nodes(values):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>make_nodes([4, 7, 1])<\/code><\/td><td><code>(4 -&gt; 7 -&gt; 1)<\/code><\/td><\/tr><tr><td><code>make_nodes([\"a\"])<\/code><\/td><td><code>(\"a\")<\/code><\/td><\/tr><tr><td><code>make_nodes([])<\/code><\/td><td><code>None<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>You can only add at the front quickly. If you add 4, then 7, then 1 at the front, in which order do they stand?<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>Way A, from the back: start with <code>head = None<\/code>. Take the <b>last<\/b> value first. Make a node that points to the old head. This node is the new head.<\/p>\n<p>Way B, from the front: remember the last node you made. Every new node goes behind it.<\/p>\n<\/details>\n<details><summary>Hint 3 — watch out<\/summary>\n<p>A list in the wrong order, <code>(1 -&gt; 7 -&gt; 4)<\/code>, means that you went through the values from the front but added at the front too. <code>reversed(values)<\/code> goes through a list from the back.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "[4, 7, 1]"
       ],
       "expect": "(4 -> 7 -> 1)"
      },
      {
       "args": [
        "['a']"
       ],
       "expect": "('a')"
      },
      {
       "args": [
        "[]"
       ],
       "expect": "None"
      },
      {
       "args": [
        "[1, 2, 3, 4, 5]"
       ],
       "expect": "(1 -> 2 -> 3 -> 4 -> 5)"
      },
      {
       "args": [
        "[0, 0]"
       ],
       "expect": "(0 -> 0)"
      },
      {
       "args": [
        "['x', 'y', 'z']"
       ],
       "expect": "('x' -> 'y' -> 'z')"
      }
     ]
    },
    {
     "num": 4,
     "title": "Join Two Lists",
     "when": "",
     "stars": 2.0,
     "speed": false,
     "ta": false,
     "fn": "join",
     "params": [
      "first",
      "second"
     ],
     "html": "<p>Put the second list behind the first one, and return the first node of the whole list. Do not make new nodes: change <b>one<\/b> arrow. Both lists can be empty.<\/p>\n<pre><code class=\"lang-python\">def join(first, second):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>join((1 -&gt; 2), (8 -&gt; 9))<\/code><\/td><td><code>(1 -&gt; 2 -&gt; 8 -&gt; 9)<\/code><\/td><\/tr><tr><td><code>join(None, (5))<\/code><\/td><td><code>(5)<\/code><\/td><\/tr><tr><td><code>join((3), None)<\/code><\/td><td><code>(3)<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Draw both lists. Which one arrow do you change? Where does it point now, and where must it point after?<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<ol><li>If the first list is empty, the answer is easy.<\/li><li>Walk to the <b>last node<\/b> of the first list.<\/li><li>Let its arrow point to the head of the second list.<\/li><li>Return the head of the first list.<\/li><\/ol>\n<\/details>\n<details><summary>Hint 3 — watch out<\/summary>\n<p>In problem 1 you walked until <code>current<\/code> was <code>None<\/code>. That is one step too far here: <code>None<\/code> has no arrow. Stop <b>on<\/b> the last node. How do you know that a node is the last one? Its <code>next<\/code> is <code>None<\/code>.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "(1 -> 2)",
        "(8 -> 9)"
       ],
       "expect": "(1 -> 2 -> 8 -> 9)"
      },
      {
       "args": [
        "None",
        "(5)"
       ],
       "expect": "(5)"
      },
      {
       "args": [
        "(3)",
        "None"
       ],
       "expect": "(3)"
      },
      {
       "args": [
        "None",
        "None"
       ],
       "expect": "None"
      },
      {
       "args": [
        "(1)",
        "(2)"
       ],
       "expect": "(1 -> 2)"
      },
      {
       "args": [
        "(1 -> 2 -> 3)",
        "(1 -> 2 -> 3)"
       ],
       "expect": "(1 -> 2 -> 3 -> 1 -> 2 -> 3)"
      }
     ]
    },
    {
     "num": 5,
     "title": "Remove the Repeats",
     "when": "",
     "stars": 2.5,
     "speed": false,
     "ta": false,
     "fn": "remove_repeats",
     "params": [
      "head"
     ],
     "html": "<p>The list is <b>sorted<\/b>, so equal values stand side by side. Keep every value only once. Change the arrows and return the head.<\/p>\n<pre><code class=\"lang-python\">def remove_repeats(head):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>remove_repeats((1 -&gt; 1 -&gt; 2 -&gt; 3 -&gt; 3))<\/code><\/td><td><code>(1 -&gt; 2 -&gt; 3)<\/code><\/td><\/tr><tr><td><code>remove_repeats((4 -&gt; 4 -&gt; 4))<\/code><\/td><td><code>(4)<\/code><\/td><\/tr><tr><td><code>remove_repeats(None)<\/code><\/td><td><code>None<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Stand on the first node and look at the next one. Same value? Then that node must go. Look at the guide page \"Delete a node\": what do you do with your own arrow?<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>Walk with <code>current<\/code>. As long as there is a next node, compare the two values:<\/p>\n<ul><li><b>Equal:<\/b> jump over the next node. <b>Stay<\/b> where you are.<\/li><li><b>Different:<\/b> move on to the next node.<\/li><\/ul>\n<\/details>\n<details><summary>Hint 3 — watch out<\/summary>\n<p>Why stay? Try <code>(4 -&gt; 4 -&gt; 4)<\/code>. You jump over the second 4. Now your next node is the third 4, and you still have to look at it. If you move on at once, one 4 stays in the list.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "(1 -> 1 -> 2 -> 3 -> 3)"
       ],
       "expect": "(1 -> 2 -> 3)"
      },
      {
       "args": [
        "(4 -> 4 -> 4)"
       ],
       "expect": "(4)"
      },
      {
       "args": [
        "None"
       ],
       "expect": "None"
      },
      {
       "args": [
        "(1 -> 2 -> 3)"
       ],
       "expect": "(1 -> 2 -> 3)"
      },
      {
       "args": [
        "(7)"
       ],
       "expect": "(7)"
      },
      {
       "args": [
        "(1 -> 1 -> 1 -> 2 -> 2 -> 5)"
       ],
       "expect": "(1 -> 2 -> 5)"
      },
      {
       "args": [
        "(-1 -> -1 -> 0 -> 0)"
       ],
       "expect": "(-1 -> 0)"
      }
     ]
    },
    {
     "num": 6,
     "title": "Keep Every Second Node",
     "when": "",
     "stars": 2.5,
     "speed": false,
     "ta": false,
     "fn": "every_second",
     "params": [
      "head"
     ],
     "html": "<p>Keep the 1st, 3rd, 5th … node and take the others out. Change the arrows and return the head.<\/p>\n<pre><code class=\"lang-python\">def every_second(head):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>every_second((1 -&gt; 2 -&gt; 3 -&gt; 4 -&gt; 5))<\/code><\/td><td><code>(1 -&gt; 3 -&gt; 5)<\/code><\/td><\/tr><tr><td><code>every_second((1 -&gt; 2 -&gt; 3 -&gt; 4))<\/code><\/td><td><code>(1 -&gt; 3)<\/code><\/td><\/tr><tr><td><code>every_second((9))<\/code><\/td><td><code>(9)<\/code><\/td><\/tr><tr><td><code>every_second(None)<\/code><\/td><td><code>None<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Draw five nodes. Cross out the 2nd and the 4th. Now draw the arrows that jump over them. Which nodes change their arrow?<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>Stand on a node that stays. Is there a next node? Let your arrow jump over it. Then move <code>current<\/code> along its <b>new<\/b> arrow: this is the next node that stays. Do it again.<\/p>\n<\/details>\n<details><summary>Hint 3 — watch out<\/summary>\n<p>After the jump, <code>current.next<\/code> can be <code>None<\/code> (when the number of nodes is even). So the loop has to ask two things before every round: am I on a node? Is there a node behind me?<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "(1 -> 2 -> 3 -> 4 -> 5)"
       ],
       "expect": "(1 -> 3 -> 5)"
      },
      {
       "args": [
        "(1 -> 2 -> 3 -> 4)"
       ],
       "expect": "(1 -> 3)"
      },
      {
       "args": [
        "(9)"
       ],
       "expect": "(9)"
      },
      {
       "args": [
        "None"
       ],
       "expect": "None"
      },
      {
       "args": [
        "(1 -> 2)"
       ],
       "expect": "(1)"
      },
      {
       "args": [
        "(5 -> 5 -> 5 -> 5 -> 5 -> 5)"
       ],
       "expect": "(5 -> 5 -> 5)"
      },
      {
       "args": [
        "('a' -> 'b' -> 'c')"
       ],
       "expect": "('a' -> 'c')"
      }
     ]
    },
    {
     "num": 7,
     "title": "Turn It Around",
     "when": "optional",
     "stars": 3.5,
     "speed": false,
     "ta": false,
     "fn": "turn_around",
     "params": [
      "head"
     ],
     "html": "<p>Turn all arrows around, so the last node is the first. Return the new head. Do not make new nodes.<\/p>\n<pre><code class=\"lang-python\">def turn_around(head):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>turn_around((1 -&gt; 2 -&gt; 3))<\/code><\/td><td><code>(3 -&gt; 2 -&gt; 1)<\/code><\/td><\/tr><tr><td><code>turn_around((7))<\/code><\/td><td><code>(7)<\/code><\/td><\/tr><tr><td><code>turn_around(None)<\/code><\/td><td><code>None<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Draw 1 → 2 → 3. Turn the arrow of the 1 around: it must point to <code>None<\/code>. But now, how do you get to the 2? You need to remember it <b>before<\/b> you turn the arrow.<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>Use three names: the node <b>before<\/b> you (it starts as <code>None<\/code>), the node you are <b>on<\/b>, and the node <b>after<\/b> you. In every round:<\/p>\n<ol><li>Remember the node after you.<\/li><li>Turn your arrow: it points to the node before you.<\/li><li>Everybody moves one step: \"before\" becomes the node you are on, and you go to the node you remembered.<\/li><\/ol>\n<\/details>\n<details><summary>Hint 3 — watch out<\/summary>\n<p>When the loop stops, you are on <code>None<\/code>. So you cannot return that one. Which of the three names is on the last real node?<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "(1 -> 2 -> 3)"
       ],
       "expect": "(3 -> 2 -> 1)"
      },
      {
       "args": [
        "(7)"
       ],
       "expect": "(7)"
      },
      {
       "args": [
        "None"
       ],
       "expect": "None"
      },
      {
       "args": [
        "(1 -> 2)"
       ],
       "expect": "(2 -> 1)"
      },
      {
       "args": [
        "(1 -> 2 -> 3 -> 4 -> 5 -> 6)"
       ],
       "expect": "(6 -> 5 -> 4 -> 3 -> 2 -> 1)"
      }
     ]
    },
    {
     "num": 8,
     "title": "Is There a Loop?",
     "when": "optional",
     "stars": 3.5,
     "speed": false,
     "ta": false,
     "fn": "has_loop",
     "params": [
      "head"
     ],
     "html": "<p>Sometimes a wrong arrow points <b>back<\/b> to an earlier node. Then a walk never ends. Return <code>True<\/code> if the list has such a loop, else <code>False<\/code>.<\/p>\n<p>Two nodes with the same <b>value<\/b> are not a loop. It must be the same <b>node<\/b>.<\/p>\n<pre><code class=\"lang-python\">def has_loop(head):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>has_loop((1 -&gt; 2 -&gt; 3 -&gt; back to 2))<\/code><\/td><td><code>True<\/code><\/td><\/tr><tr><td><code>has_loop((1 -&gt; 2 -&gt; 3))<\/code><\/td><td><code>False<\/code><\/td><\/tr><tr><td><code>has_loop((5 -&gt; 5))<\/code><\/td><td><code>False<\/code><\/td><\/tr><tr><td><code>has_loop(None)<\/code><\/td><td><code>False<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>You walk through a forest. How do you notice that you walk in a circle? You see a tree that you have seen before.<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>Way A: keep a <code>set<\/code> of the nodes you have seen (the nodes, not the values). If the next node is in the set, there is a loop.<\/p>\n<p>Way B, without extra memory: two walkers start at the head. One takes 1 step at a time, the other one takes 2. In a loop the fast one meets the slow one again. Without a loop the fast one reaches <code>None<\/code>.<\/p>\n<\/details>\n<details><summary>Hint 3 — watch out<\/summary>\n<p>For way B, the fast walker takes two steps, so check two things before every round: <code>fast is not None and fast.next is not None<\/code>. Compare nodes with <code>is<\/code>: <code>slow is fast<\/code>.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "(1 -> 2 -> 3 -> back to 2)"
       ],
       "expect": "True"
      },
      {
       "args": [
        "(1 -> 2 -> 3)"
       ],
       "expect": "False"
      },
      {
       "args": [
        "(5 -> 5)"
       ],
       "expect": "False"
      },
      {
       "args": [
        "None"
       ],
       "expect": "False"
      },
      {
       "args": [
        "(1 -> back to 1)"
       ],
       "expect": "True"
      },
      {
       "args": [
        "(1 -> 2 -> 3 -> 4 -> 5 -> 6 -> back to 6)"
       ],
       "expect": "True"
      },
      {
       "args": [
        "(1 -> 2 -> 1 -> 2)"
       ],
       "expect": "False"
      },
      {
       "args": [
        "(7 -> 8 -> back to 7)"
       ],
       "expect": "True"
      }
     ]
    }
   ],
   "starters": {
    "1": "\"\"\"\nLab 09, Problem 1 - Add Them Up\n\nWrite the body of the function below. Save this file as lab09_p1.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab09.py 1\n\"\"\"\n\n\nclass Node:\n    \"\"\"One node: a value and an arrow to the next node. Do not change this class.\"\"\"\n\n    def __init__(self, value, next=None):\n        self.value = value\n        self.next = next\n\n\ndef add_up(head):\n    \"\"\"Return the sum of all values.\n\n    add_up((3 -> 1 -> 2)) -> 6\n    \"\"\"\n",
    "2": "\"\"\"\nLab 09, Problem 2 - The Biggest Value\n\nWrite the body of the function below. Save this file as lab09_p2.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab09.py 2\n\"\"\"\n\n\nclass Node:\n    \"\"\"One node: a value and an arrow to the next node. Do not change this class.\"\"\"\n\n    def __init__(self, value, next=None):\n        self.value = value\n        self.next = next\n\n\ndef biggest(head):\n    \"\"\"Return the biggest value, or None for an empty list.\n\n    biggest((3 -> 9 -> 2)) -> 9\n    \"\"\"\n",
    "3": "\"\"\"\nLab 09, Problem 3 - From List to Nodes\n\nWrite the body of the function below. Save this file as lab09_p3.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab09.py 3\n\"\"\"\n\n\nclass Node:\n    \"\"\"One node: a value and an arrow to the next node. Do not change this class.\"\"\"\n\n    def __init__(self, value, next=None):\n        self.value = value\n        self.next = next\n\n\ndef make_nodes(values):\n    \"\"\"Return the first node of a linked list with these values.\n\n    make_nodes([4, 7, 1]) -> (4 -> 7 -> 1)\n    \"\"\"\n",
    "4": "\"\"\"\nLab 09, Problem 4 - Join Two Lists\n\nWrite the body of the function below. Save this file as lab09_p4.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab09.py 4\n\"\"\"\n\n\nclass Node:\n    \"\"\"One node: a value and an arrow to the next node. Do not change this class.\"\"\"\n\n    def __init__(self, value, next=None):\n        self.value = value\n        self.next = next\n\n\ndef join(first, second):\n    \"\"\"Join the second list to the end of the first. Return the first node.\n\n    join((1 -> 2), (8 -> 9)) -> (1 -> 2 -> 8 -> 9)\n    \"\"\"\n",
    "5": "\"\"\"\nLab 09, Problem 5 - Remove the Repeats\n\nWrite the body of the function below. Save this file as lab09_p5.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab09.py 5\n\"\"\"\n\n\nclass Node:\n    \"\"\"One node: a value and an arrow to the next node. Do not change this class.\"\"\"\n\n    def __init__(self, value, next=None):\n        self.value = value\n        self.next = next\n\n\ndef remove_repeats(head):\n    \"\"\"Keep every value of a sorted list only once. Return the head.\n\n    remove_repeats((1 -> 1 -> 2 -> 3 -> 3)) -> (1 -> 2 -> 3)\n    \"\"\"\n",
    "6": "\"\"\"\nLab 09, Problem 6 - Keep Every Second Node\n\nWrite the body of the function below. Save this file as lab09_p6.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab09.py 6\n\"\"\"\n\n\nclass Node:\n    \"\"\"One node: a value and an arrow to the next node. Do not change this class.\"\"\"\n\n    def __init__(self, value, next=None):\n        self.value = value\n        self.next = next\n\n\ndef every_second(head):\n    \"\"\"Keep the 1st, 3rd, 5th ... node. Return the head.\n\n    every_second((1 -> 2 -> 3 -> 4 -> 5)) -> (1 -> 3 -> 5)\n    \"\"\"\n",
    "7": "\"\"\"\nLab 09, Problem 7 - Turn It Around\n\nWrite the body of the function below. Save this file as lab09_p7.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab09.py 7\n\"\"\"\n\n\nclass Node:\n    \"\"\"One node: a value and an arrow to the next node. Do not change this class.\"\"\"\n\n    def __init__(self, value, next=None):\n        self.value = value\n        self.next = next\n\n\ndef turn_around(head):\n    \"\"\"Turn the list around. Return the new head.\n\n    turn_around((1 -> 2 -> 3)) -> (3 -> 2 -> 1)\n    \"\"\"\n",
    "8": "\"\"\"\nLab 09, Problem 8 - Is There a Loop?\n\nWrite the body of the function below. Save this file as lab09_p8.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab09.py 8\n\"\"\"\n\n\nclass Node:\n    \"\"\"One node: a value and an arrow to the next node. Do not change this class.\"\"\"\n\n    def __init__(self, value, next=None):\n        self.value = value\n        self.next = next\n\n\ndef has_loop(head):\n    \"\"\"Return True if an arrow points back to an earlier node.\n\n    has_loop((1 -> 2 -> 3 -> back to 2)) -> True\n    \"\"\"\n"
   },
   "test": "\"\"\"\nTests for Lab 09. Do not edit this file.\n\nEach problem has its own file: lab09_p1.py ... lab09_p8.py.\nKeep them in the same folder as this file.\n\nRun all problems:      python test_lab09.py\nRun one problem only:  python test_lab09.py 3\n\"\"\"\n\nimport copy\nimport importlib\nimport math\nimport sys\nimport traceback\n\n\n# (function name, list of (arguments, expected return value))\n\n\nclass LIST:\n    \"\"\"Values that the test turns into linked nodes, made with YOUR Node class. loop=1: the last node points back to node 1.\"\"\"\n\n    def __init__(self, *values, loop=None):\n        self.values, self.loop = list(values), loop\n\n    def __repr__(self):\n        if not self.values:\n            return \"None\"\n        text = \" -> \".join(repr(v) for v in self.values)\n        return \"(%s%s)\" % (text, \"\" if self.loop is None else \" -> back to %r\" % self.values[self.loop])\n\n    def build(self, module):\n        nodes = [module.Node(v) for v in self.values]\n        for a, b in zip(nodes, nodes[1:]):\n            a.next = b\n        if self.loop is not None:\n            nodes[-1].next = nodes[self.loop]\n        return nodes[0] if nodes else None\n\n\ndef flat(got):\n    \"\"\"Read linked nodes back into a LIST. Anything else comes back as it is.\"\"\"\n    values = []\n    while hasattr(got, \"value\") and hasattr(got, \"next\"):\n        values.append(got.value)\n        if len(values) > 1000:\n            return \"a list that never ends (an arrow points back)\"\n        got = got.next\n    return LIST(*values) if got is None else got\n\n\nPROBLEMS = [\n    (\"add_up\", [\n        ((LIST(3, 1, 2),), 6),\n        ((LIST(5),), 5),\n        ((LIST(),), 0),\n        ((LIST(1, 1, 1, 1),), 4),\n        ((LIST(-4, 4),), 0),\n        ((LIST(10, 20, 30, 40, 50),), 150),\n    ]),\n    (\"biggest\", [\n        ((LIST(3, 9, 2),), 9),\n        ((LIST(-5, -2, -8),), -2),\n        ((LIST(),), None),\n        ((LIST(7),), 7),\n        ((LIST(1, 2, 3, 4),), 4),\n        ((LIST(4, 3, 2, 1),), 4),\n        ((LIST(6, 6),), 6),\n    ]),\n    (\"make_nodes\", [\n        (([4, 7, 1],), LIST(4, 7, 1)),\n        (([\"a\"],), LIST(\"a\")),\n        (([],), LIST()),\n        (([1, 2, 3, 4, 5],), LIST(1, 2, 3, 4, 5)),\n        (([0, 0],), LIST(0, 0)),\n        (([\"x\", \"y\", \"z\"],), LIST('x', 'y', 'z')),\n    ]),\n    (\"join\", [\n        ((LIST(1, 2), LIST(8, 9),), LIST(1, 2, 8, 9)),\n        ((LIST(), LIST(5),), LIST(5)),\n        ((LIST(3), LIST(),), LIST(3)),\n        ((LIST(), LIST(),), LIST()),\n        ((LIST(1), LIST(2),), LIST(1, 2)),\n        ((LIST(1, 2, 3), LIST(1, 2, 3),), LIST(1, 2, 3, 1, 2, 3)),\n    ]),\n    (\"remove_repeats\", [\n        ((LIST(1, 1, 2, 3, 3),), LIST(1, 2, 3)),\n        ((LIST(4, 4, 4),), LIST(4)),\n        ((LIST(),), LIST()),\n        ((LIST(1, 2, 3),), LIST(1, 2, 3)),\n        ((LIST(7),), LIST(7)),\n        ((LIST(1, 1, 1, 2, 2, 5),), LIST(1, 2, 5)),\n        ((LIST(-1, -1, 0, 0),), LIST(-1, 0)),\n    ]),\n    (\"every_second\", [\n        ((LIST(1, 2, 3, 4, 5),), LIST(1, 3, 5)),\n        ((LIST(1, 2, 3, 4),), LIST(1, 3)),\n        ((LIST(9),), LIST(9)),\n        ((LIST(),), LIST()),\n        ((LIST(1, 2),), LIST(1)),\n        ((LIST(5, 5, 5, 5, 5, 5),), LIST(5, 5, 5)),\n        ((LIST(\"a\", \"b\", \"c\"),), LIST('a', 'c')),\n    ]),\n    (\"turn_around\", [\n        ((LIST(1, 2, 3),), LIST(3, 2, 1)),\n        ((LIST(7),), LIST(7)),\n        ((LIST(),), LIST()),\n        ((LIST(1, 2),), LIST(2, 1)),\n        ((LIST(1, 2, 3, 4, 5, 6),), LIST(6, 5, 4, 3, 2, 1)),\n    ]),\n    (\"has_loop\", [\n        ((LIST(1, 2, 3, loop=1),), True),\n        ((LIST(1, 2, 3),), False),\n        ((LIST(5, 5),), False),\n        ((LIST(),), False),\n        ((LIST(1, loop=0),), True),\n        ((LIST(1, 2, 3, 4, 5, 6, loop=5),), True),\n        ((LIST(1, 2, 1, 2),), False),\n        ((LIST(7, 8, loop=0),), True),\n    ]),\n]\n\n\n# Extra things the test checks: function name -> what is not allowed.\nRULES = {'join': 'same nodes', 'remove_repeats': 'same nodes', 'every_second': 'same nodes', 'turn_around': 'same nodes'}\n\n\nclass NoSort(list):\n    \"\"\"A normal list, but .sort() stops your program.\"\"\"\n\n    def sort(self, *args, **kwargs):\n        raise AssertionError(\"do not use sort() or sorted() in this problem\")\n\n\ndef no_sorted(*args, **kwargs):\n    raise AssertionError(\"do not use sort() or sorted() in this problem\")\n\n\ndef nodes_of(node):\n    \"\"\"All nodes of a list, each one once.\"\"\"\n    found = []\n    while hasattr(node, \"next\") and not any(node is n for n in found):\n        found.append(node)\n        node = node.next\n    return found\n\n\ndef same(expected, got):\n    \"\"\"True if `got` is an acceptable answer for `expected`.\"\"\"\n    if isinstance(expected, LIST):\n        got = flat(got)\n        return isinstance(got, LIST) and got.values == expected.values\n    if expected is None:\n        return got is None\n    if isinstance(expected, bool):\n        return isinstance(got, bool) and got == expected\n    if isinstance(expected, str):\n        return isinstance(got, str) and got == expected\n    if isinstance(expected, (list, tuple)):\n        return (type(got) is type(expected) and len(got) == len(expected)\n                and all(same(e, g) for e, g in zip(expected, got)))\n    if isinstance(expected, dict):\n        return (isinstance(got, dict) and set(got) == set(expected)\n                and all(same(expected[k], got[k]) for k in expected))\n    if isinstance(expected, int) and isinstance(got, float):\n        return False\n    if isinstance(got, (bool, str, list, tuple, dict)) or got is None:\n        return False\n    if isinstance(got, (int, float)):\n        return math.isclose(got, expected, rel_tol=1e-9, abs_tol=1e-9)\n    return False\n\n\ndef call_text(name, args):\n    return \"%s(%s)\" % (name, \", \".join(repr(a) for a in args))\n\n\ndef load(number):\n    \"\"\"Import lab09_pN.py. Returns (module, None), or (None, reason).\n\n    reason is None when the file does not exist (the student has not written it yet).\n    A problem with a broken file does not stop the other problems.\n    \"\"\"\n    module_name = \"lab09_p%d\" % number\n    sys.modules.pop(module_name, None)\n    try:\n        return importlib.import_module(module_name), None\n    except ModuleNotFoundError as error:\n        if error.name == module_name:\n            return None, None\n        return None, \"%s: %s\" % (type(error).__name__, error)\n    except Exception as error:  # a syntax error, or a crash while the file loads\n        line = \"\"\n        if not isinstance(error, SyntaxError):\n            frames = [f for f in traceback.extract_tb(error.__traceback__)\n                      if f.filename.endswith(module_name + \".py\")]\n            if frames:\n                line = \" (%s.py, line %d)\" % (module_name, frames[-1].lineno)\n        return None, \"%s: %s%s\" % (type(error).__name__, error, line)\n\n\ndef check(number, name, cases):\n    title = \"Problem %d: %s\" % (number, name)\n    module, problem = load(number)\n    if module is None and problem is None:\n        print(\"%-24s NO FILE  (lab09_p%d.py not found in this folder)\" % (title, number))\n        return False\n    if module is None:\n        print(\"%-24s FAIL     (could not load lab09_p%d.py)\" % (title, number))\n        print(\"    \" + problem)\n        return False\n    func = getattr(module, name, None)\n    if func is None:\n        print(\"%-24s MISSING  (no function named %s in lab09_p%d.py)\" % (title, name, number))\n        return False\n\n    if not hasattr(module, \"Node\"):\n        print(\"%-24s FAIL     (keep the class Node of the starter file in lab09_p%d.py)\" % (title, number))\n        return False\n\n    failures = []\n    all_none = True\n    starts = []  # how many failures there were before each case (to know which cases failed)\n    for args, expected in cases:\n        starts.append(len(failures))\n        try:\n            values = [a.build(module) if isinstance(a, LIST) else copy.deepcopy(a) for a in args]\n            before = [n for v in values for n in nodes_of(v)]\n            got = func(*values)\n        except RecursionError:\n            all_none = False\n            failures.append(\"%s -> your function calls itself again and again and never stops. Which case must stop it?\"\n                            % call_text(name, args))\n            continue\n        except Exception as error:\n            all_none = False\n            failures.append(\"%s -> crashed: %s: %s\"\n                            % (call_text(name, args), type(error).__name__, error))\n            continue\n        if got is not None:\n            all_none = False\n        if RULES.get(name) == \"same nodes\" and any(all(n is not b for b in before) for n in nodes_of(got)):\n            failures.append(\"%s -> you made new nodes. Change the arrows of the old ones\"\n                            % call_text(name, args))\n            continue\n        if not same(expected, got):\n            failures.append(\"%s -> expected %r, got %r\"\n                            % (call_text(name, args), expected, flat(got)))\n\n    starts.append(len(failures))\n    marks = \"\".join(\"x\" if starts[i + 1] > starts[i] else \".\" for i in range(len(cases)))\n    if all_none:\n        print(\"%-24s NOT DONE (returns None - did you forget `return`?)\" % title)\n        return False\n    if failures:\n        print(\"%-24s FAIL     (%d/%d cases pass)\"\n              % (title, len(cases) - len(failures), len(cases)))\n        print(\"    cases: %s  (. = pass, x = wrong)\" % marks)\n        for line in failures:\n            print(\"    \" + line)\n        return False\n    print(\"%-24s PASS     (%d/%d cases)\" % (title, len(cases), len(cases)))\n    return True\n\n\ndef main():\n    chosen = range(1, len(PROBLEMS) + 1)\n    if len(sys.argv) > 1:\n        try:\n            only = int(sys.argv[1])\n        except ValueError:\n            only = 0\n        if not 1 <= only <= len(PROBLEMS):\n            print(\"Usage: python test_lab09.py [problem number 1-%d]\" % len(PROBLEMS))\n            sys.exit(2)\n        chosen = [only]\n\n    score = 0\n    for number in chosen:\n        name, cases = PROBLEMS[number - 1]\n        if check(number, name, cases):\n            score += 1\n    print(\"-\" * 40)\n    print(\"Score: %d/%d\" % (score, len(chosen)))\n\n\nif __name__ == \"__main__\":\n    main()\n",
   "notebook": false
  },
  "lab10": {
   "id": "lab10",
   "title": "Lab 10 — Stacks",
   "intro": "<p><b>Goal:<\/b> use a stack when the newest thing must come out first.<\/p>\n<p>Like the other labs, you will <b>not<\/b> use <code>input()<\/code>. Each problem is a <b>function<\/b>: it gets its values from its <b>parameters<\/b> and gives the answer back with <b><code>return<\/code><\/b>. A test file calls your functions and checks the answers.<\/p>\n<blockquote><p>Before this lab: the Python guide pages of Module 10 (push, pop, top).<\/p><\/blockquote>\n<blockquote><p>This is <b>Lab 10 on this website<\/b>. It is not the course's Lab 8 notebook. There you finish a stack class and check brackets. You still do those.<\/p><\/blockquote>\n<h2>How to work<\/h2>\n<p>Each problem has its own file: <code>lab10_p1.py<\/code> for problem 1, <code>lab10_p2.py<\/code> for problem 2, and so on.<\/p>\n<ol><li>Open a problem on the website and press <b>Download lab10_pN.py<\/b>. Open it in IDLE or VS Code.<\/li><li>Do the example by hand first. Draw the stack as a pile, and cross out what you pop.<\/li><li>Write the Python. Keep the file name.<\/li><li><p>Run the tests. <b>On the website:<\/b> on the same problem page, press <b>Upload<\/b> and choose your file. The tests run by themselves. <b>On your computer:<\/b> put your files in the same folder as <code>test_lab10.py<\/code>, then run:<\/p>\n<pre><code>python test_lab10.py        # all problems you have files for\npython test_lab10.py 4      # only problem 4<\/code><\/pre><\/li><li>Read every <code>FAIL<\/code> line. It shows the call, the expected answer and your answer. Fix your file and upload it again.<\/li><\/ol>\n<h3>Rules<\/h3>\n<ul><li>No <code>input()<\/code>. No <code>print()<\/code> for the answer — use <code>return<\/code>.<\/li><li>Use a Python list as your stack, and only its end: <code>append(x)<\/code> to push, <code>pop()<\/code> to pop, <code>stack[-1]<\/code> to look at the top.<\/li><li>Before you pop or look at the top, ask: is the stack empty?<\/li><li>Keep the function names exactly as written.<\/li><li>Do not edit <code>test_lab10.py<\/code>.<\/li><\/ul>\n<h3>What to submit<\/h3>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Problem<\/th><th>Submit<\/th><\/tr><\/thead><tbody><tr><td>1–6<\/td><td><code>lab10_p1.py<\/code> … <code>lab10_p6.py<\/code>, uploaded on each problem page<\/td><\/tr><tr><td>7–8 (optional)<\/td><td>only if you want more practice<\/td><\/tr><\/tbody><\/table><\/div>",
   "problems": [
    {
     "num": 1,
     "title": "Undo",
     "when": "",
     "stars": 1.5,
     "speed": false,
     "ta": false,
     "fn": "undo",
     "params": [
      "actions"
     ],
     "html": "<p>Somebody writes words. The action <code>\"undo\"<\/code> takes away the <b>last word that is still there<\/b>. If there is no word, it does nothing. Return the list of words at the end.<\/p>\n<pre><code class=\"lang-python\">def undo(actions):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>undo([\"hi\", \"you\", \"undo\", \"all\"])<\/code><\/td><td><code>[\"hi\", \"all\"]<\/code><\/td><\/tr><tr><td><code>undo([\"a\", \"b\", \"undo\", \"undo\"])<\/code><\/td><td><code>[]<\/code><\/td><\/tr><tr><td><code>undo([\"undo\", \"x\"])<\/code><\/td><td><code>[\"x\"]<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Play the first example with paper cards. Where do you put a new word? Which word does <code>undo<\/code> take away?<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<ol><li>Start with an empty stack.<\/li><li>Go through the actions.<\/li><li>Is it <code>\"undo\"<\/code>? Pop, but only if there is something on the stack.<\/li><li>If not, push the word.<\/li><li>The stack <b>is<\/b> the answer.<\/li><\/ol>\n<\/details>\n<details><summary>Hint 3 — watch out<\/summary>\n<p><code>IndexError: pop from empty list<\/code>? This happens in the third example: <code>undo<\/code> comes first. Ask if the stack is empty before you pop.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "['hi', 'you', 'undo', 'all']"
       ],
       "expect": "['hi', 'all']"
      },
      {
       "args": [
        "['a', 'b', 'undo', 'undo']"
       ],
       "expect": "[]"
      },
      {
       "args": [
        "['undo', 'x']"
       ],
       "expect": "['x']"
      },
      {
       "args": [
        "[]"
       ],
       "expect": "[]"
      },
      {
       "args": [
        "['undo', 'undo']"
       ],
       "expect": "[]"
      },
      {
       "args": [
        "['a', 'undo', 'b', 'undo', 'c']"
       ],
       "expect": "['c']"
      },
      {
       "args": [
        "['one', 'two', 'three', 'undo', 'undo', 'four']"
       ],
       "expect": "['one', 'four']"
      }
     ]
    },
    {
     "num": 2,
     "title": "Where Am I?",
     "when": "",
     "stars": 2.0,
     "speed": false,
     "ta": false,
     "fn": "where_am_i",
     "params": [
      "steps"
     ],
     "html": "<p>You walk through folders on a computer. You start in the main folder.<\/p>\n<ul><li><code>\"..\"<\/code> = go back one folder. In the main folder nothing happens.<\/li><li><code>\".\"<\/code> = stay here.<\/li><li>Any other text = go into the folder with this name.<\/li><\/ul>\n<p>Return the way from the main folder to where you are, as a text: the names joined with <code>\"/\"<\/code>. In the main folder return <code>\"\"<\/code>.<\/p>\n<pre><code class=\"lang-python\">def where_am_i(steps):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>where_am_i([\"music\", \"rock\", \"..\", \"pop\"])<\/code><\/td><td><code>\"music/pop\"<\/code><\/td><\/tr><tr><td><code>where_am_i([\"a\", \".\", \"b\"])<\/code><\/td><td><code>\"a/b\"<\/code><\/td><\/tr><tr><td><code>where_am_i([\"..\", \"x\", \"..\"])<\/code><\/td><td><code>\"\"<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Which folder do you leave with <code>\"..\"<\/code>? The one you went into last. So what do you keep, and where do you take it away?<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>Three cases, so <code>if<\/code>, <code>elif<\/code>, <code>else<\/code>: go back (pop, if you can), stay (do nothing), go in (push). At the end, join the stack into one text.<\/p>\n<\/details>\n<details><summary>Hint 3 — watch out<\/summary>\n<p><code>\"/\".join(stack)<\/code> puts the items of a list together, with a <code>/<\/code> between them. For an empty list it gives <code>\"\"<\/code>. For \"do nothing\" you can write <code>pass<\/code>.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "['music', 'rock', '..', 'pop']"
       ],
       "expect": "'music/pop'"
      },
      {
       "args": [
        "['a', '.', 'b']"
       ],
       "expect": "'a/b'"
      },
      {
       "args": [
        "['..', 'x', '..']"
       ],
       "expect": "''"
      },
      {
       "args": [
        "[]"
       ],
       "expect": "''"
      },
      {
       "args": [
        "['a', 'b', 'c', '..', '..', '..']"
       ],
       "expect": "''"
      },
      {
       "args": [
        "['home', '.', '.', 'docs', '..', 'pics']"
       ],
       "expect": "'home/pics'"
      },
      {
       "args": [
        "['..', '..', 'a']"
       ],
       "expect": "'a'"
      }
     ]
    },
    {
     "num": 3,
     "title": "Backspace",
     "when": "",
     "stars": 2.0,
     "speed": false,
     "ta": false,
     "fn": "typed",
     "params": [
      "keys"
     ],
     "html": "<p>Somebody types on a keyboard. <code>#<\/code> is the backspace key: it deletes the letter before it. If there is no letter, nothing happens. Return the text on the screen.<\/p>\n<pre><code class=\"lang-python\">def typed(keys):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>typed(\"helo#lo\")<\/code><\/td><td><code>\"hello\"<\/code><\/td><\/tr><tr><td><code>typed(\"ab##c\")<\/code><\/td><td><code>\"c\"<\/code><\/td><\/tr><tr><td><code>typed(\"##a\")<\/code><\/td><td><code>\"a\"<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Type the second example yourself: a, b, back, back, c. After every key, write down what is on the screen. Which letter goes away with a backspace?<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>Go through <code>keys<\/code> one letter at a time. A <code>#<\/code> pops the last letter (if there is one). Every other key is pushed. At the end, join the letters into one text.<\/p>\n<\/details>\n<details><summary>Hint 3 — watch out<\/summary>\n<p><code>\"\".join(stack)<\/code> joins the letters with nothing between them. Do not cut the text with slices again and again: a stack is easier, and faster.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "'helo#lo'"
       ],
       "expect": "'hello'"
      },
      {
       "args": [
        "'ab##c'"
       ],
       "expect": "'c'"
      },
      {
       "args": [
        "'##a'"
       ],
       "expect": "'a'"
      },
      {
       "args": [
        "''"
       ],
       "expect": "''"
      },
      {
       "args": [
        "'###'"
       ],
       "expect": "''"
      },
      {
       "args": [
        "'abc###x#y'"
       ],
       "expect": "'y'"
      },
      {
       "args": [
        "'a#b#c'"
       ],
       "expect": "'c'"
      },
      {
       "args": [
        "'no backspace'"
       ],
       "expect": "'no backspace'"
      }
     ]
    },
    {
     "num": 4,
     "title": "Pairs Go Away",
     "when": "",
     "stars": 2.5,
     "speed": false,
     "ta": false,
     "fn": "pairs_away",
     "params": [
      "text"
     ],
     "html": "<p>In a game, two <b>equal<\/b> letters side by side disappear. Then the letters around them come together, and maybe they make a new pair. Return the text when no pair is left.<\/p>\n<pre><code class=\"lang-python\">def pairs_away(text):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>pairs_away(\"abbaca\")<\/code><\/td><td><code>\"ca\"<\/code><\/td><\/tr><tr><td><code>pairs_away(\"aab\")<\/code><\/td><td><code>\"b\"<\/code><\/td><\/tr><tr><td><code>pairs_away(\"abc\")<\/code><\/td><td><code>\"abc\"<\/code><\/td><\/tr><tr><td><code>pairs_away(\"\")<\/code><\/td><td><code>\"\"<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<p><code>abbaca<\/code>: <code>bb<\/code> goes away, and <code>aaca<\/code> is left. Now <code>aa<\/code> goes away, and <code>ca<\/code> is left.<\/p>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Read the text from left to right and put every letter on a stack. When a new letter comes, which letter is its left neighbour? Even after some pairs went away?<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>For every letter, look at the top of the stack:<\/p>\n<ul><li>The top is the same letter: they are a pair. Pop the top, and do <b>not<\/b> push the new letter.<\/li><li>Something else, or the stack is empty: push the letter.<\/li><\/ul>\n<\/details>\n<details><summary>Hint 3 — watch out<\/summary>\n<p>Why is this enough? When <code>bb<\/code> goes away in <code>abba<\/code>, the top is <code>a<\/code> again. The next letter is <code>a<\/code>: a new pair, without any extra work.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "'abbaca'"
       ],
       "expect": "'ca'"
      },
      {
       "args": [
        "'aab'"
       ],
       "expect": "'b'"
      },
      {
       "args": [
        "'abc'"
       ],
       "expect": "'abc'"
      },
      {
       "args": [
        "''"
       ],
       "expect": "''"
      },
      {
       "args": [
        "'aaa'"
       ],
       "expect": "'a'"
      },
      {
       "args": [
        "'aaaa'"
       ],
       "expect": "''"
      },
      {
       "args": [
        "'abccba'"
       ],
       "expect": "''"
      },
      {
       "args": [
        "'abcddcbx'"
       ],
       "expect": "'ax'"
      },
      {
       "args": [
        "'azxxzy'"
       ],
       "expect": "'ay'"
      }
     ]
    },
    {
     "num": 5,
     "title": "Strange Score",
     "when": "",
     "stars": 2.5,
     "speed": false,
     "ta": false,
     "fn": "total_score",
     "params": [
      "notes"
     ],
     "html": "<p>A game has strange rules for its points. <code>notes<\/code> is a list of texts:<\/p>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Note<\/th><th>What it means<\/th><\/tr><\/thead><tbody><tr><td>a number, like <code>\"5\"<\/code> or <code>\"-2\"<\/code><\/td><td>a new round with this many points<\/td><\/tr><tr><td><code>\"C\"<\/code><\/td><td>cancel: the last round does not count, take it away<\/td><\/tr><tr><td><code>\"D\"<\/code><\/td><td>a new round with two times the points of the last round<\/td><\/tr><tr><td><code>\"+\"<\/code><\/td><td>a new round with the sum of the last <b>two<\/b> rounds<\/td><\/tr><\/tbody><\/table><\/div>\n<p>Return the sum of all rounds at the end. The notes are always possible: there is always a last round when you need one.<\/p>\n<pre><code class=\"lang-python\">def total_score(notes):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>total_score([\"5\", \"2\", \"C\", \"D\", \"+\"])<\/code><\/td><td><code>30<\/code><\/td><\/tr><tr><td><code>total_score([\"4\", \"D\"])<\/code><\/td><td><code>12<\/code><\/td><\/tr><tr><td><code>total_score([\"1\", \"C\"])<\/code><\/td><td><code>0<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<p>The first example: <code>5<\/code> → [5]. <code>2<\/code> → [5, 2]. <code>C<\/code> → [5]. <code>D<\/code> → [5, 10]. <code>+<\/code> → [5, 10, 15]. The sum is 30.<\/p>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Do the first example on paper, one note at a time, and write down the rounds that count. Which rounds do you look at? Always the last ones.<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>Keep the rounds that count on a stack, as numbers. For every note decide: pop (<code>C<\/code>), push the double of the top (<code>D<\/code>), push the sum of the two on the top (<code>+<\/code>), or push the number. At the end add all rounds: <code>sum(stack)<\/code>.<\/p>\n<\/details>\n<details><summary>Hint 3 — watch out<\/summary>\n<p>The notes are <b>texts<\/b>. <code>\"5\"<\/code> is not 5: use <code>int(note)<\/code>. Check for <code>C<\/code>, <code>D<\/code> and <code>+<\/code> first, because <code>int(\"C\")<\/code> crashes. The top is <code>stack[-1]<\/code> and the one below it is <code>stack[-2]<\/code>.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "['5', '2', 'C', 'D', '+']"
       ],
       "expect": "30"
      },
      {
       "args": [
        "['4', 'D']"
       ],
       "expect": "12"
      },
      {
       "args": [
        "['1', 'C']"
       ],
       "expect": "0"
      },
      {
       "args": [
        "['5', '-2', '4', 'C', 'D', '9', '+', '+']"
       ],
       "expect": "27"
      },
      {
       "args": [
        "['7']"
       ],
       "expect": "7"
      },
      {
       "args": [
        "['1', '2', '+', '+']"
       ],
       "expect": "11"
      },
      {
       "args": [
        "['3', 'D', 'C', 'D']"
       ],
       "expect": "9"
      }
     ]
    },
    {
     "num": 6,
     "title": "Back and Forward",
     "when": "",
     "stars": 3.0,
     "speed": false,
     "ta": false,
     "fn": "browse",
     "params": [
      "actions"
     ],
     "html": "<p>You open pages in a browser. You start on the page <code>\"home\"<\/code>.<\/p>\n<ul><li><code>\"back\"<\/code> = go to the page before. If there is none, stay.<\/li><li><code>\"forward\"<\/code> = undo a <code>\"back\"<\/code>. If there is nothing to undo, stay.<\/li><li>Any other text = open this page. After this, <code>\"forward\"<\/code> has nothing to undo any more.<\/li><\/ul>\n<p>Return the page you are on at the end.<\/p>\n<pre><code class=\"lang-python\">def browse(actions):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>browse([\"news\", \"shop\", \"back\"])<\/code><\/td><td><code>\"news\"<\/code><\/td><\/tr><tr><td><code>browse([\"news\", \"shop\", \"back\", \"back\", \"forward\"])<\/code><\/td><td><code>\"news\"<\/code><\/td><\/tr><tr><td><code>browse([\"news\", \"back\", \"maps\", \"forward\"])<\/code><\/td><td><code>\"maps\"<\/code><\/td><\/tr><tr><td><code>browse([\"back\"])<\/code><\/td><td><code>\"home\"<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>One stack is not enough. When you go back, the page you leave must not be lost: <code>forward<\/code> needs it. Where do you put it?<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>Use one variable for the page you are on, and <b>two stacks<\/b>: pages behind you, and pages in front of you.<\/p>\n<ul><li><b>back:<\/b> the current page goes onto the front stack. The new current page comes from the behind stack.<\/li><li><b>forward:<\/b> the same, the other way around.<\/li><li><b>new page:<\/b> the current page goes onto the behind stack, and the front stack becomes empty.<\/li><\/ul>\n<\/details>\n<details><summary>Hint 3 — watch out<\/summary>\n<p>Play the third example: home → news → back → maps. After <code>back<\/code>, news is on the front stack. When you open maps, news must disappear from there.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "['news', 'shop', 'back']"
       ],
       "expect": "'news'"
      },
      {
       "args": [
        "['news', 'shop', 'back', 'back', 'forward']"
       ],
       "expect": "'news'"
      },
      {
       "args": [
        "['news', 'back', 'maps', 'forward']"
       ],
       "expect": "'maps'"
      },
      {
       "args": [
        "['back']"
       ],
       "expect": "'home'"
      },
      {
       "args": [
        "[]"
       ],
       "expect": "'home'"
      },
      {
       "args": [
        "['a', 'b', 'c', 'back', 'back', 'back', 'back', 'forward']"
       ],
       "expect": "'a'"
      },
      {
       "args": [
        "['a', 'forward']"
       ],
       "expect": "'a'"
      },
      {
       "args": [
        "['a', 'b', 'back', 'forward', 'back', 'forward', 'forward']"
       ],
       "expect": "'b'"
      },
      {
       "args": [
        "['a', 'back', 'forward', 'b', 'back']"
       ],
       "expect": "'a'"
      }
     ]
    },
    {
     "num": 7,
     "title": "Calculator Without Brackets",
     "when": "optional",
     "stars": 3.5,
     "speed": false,
     "ta": false,
     "fn": "calculate",
     "params": [
      "tokens"
     ],
     "html": "<p>Some calculators write the operator <b>after<\/b> its two numbers: <code>3 4 +<\/code> means 3 + 4. Then nobody needs brackets: <code>2 3 + 4 *<\/code> means (2 + 3) × 4.<\/p>\n<p><code>tokens<\/code> is a list of texts: whole numbers, <code>\"+\"<\/code>, <code>\"-\"<\/code> and <code>\"*\"<\/code>. Return the result.<\/p>\n<pre><code class=\"lang-python\">def calculate(tokens):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>calculate([\"3\", \"4\", \"+\"])<\/code><\/td><td><code>7<\/code><\/td><\/tr><tr><td><code>calculate([\"2\", \"3\", \"+\", \"4\", \"*\"])<\/code><\/td><td><code>20<\/code><\/td><\/tr><tr><td><code>calculate([\"9\", \"2\", \"-\"])<\/code><\/td><td><code>7<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Read <code>2 3 + 4 *<\/code> from left to right. When you see the <code>+<\/code>, which two numbers does it need? The last two. And its result is a number for the next operator.<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>A number is pushed. An operator pops <b>two<\/b> numbers, calculates, and pushes the result. At the end there is one number on the stack: the answer.<\/p>\n<\/details>\n<details><summary>Hint 3 — watch out<\/summary>\n<p>For <code>9 2 -<\/code> the first pop gives the 2 and the second pop gives the 9. The answer is 9 - 2, not 2 - 9. So give the two pops good names.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "['3', '4', '+']"
       ],
       "expect": "7"
      },
      {
       "args": [
        "['2', '3', '+', '4', '*']"
       ],
       "expect": "20"
      },
      {
       "args": [
        "['9', '2', '-']"
       ],
       "expect": "7"
      },
      {
       "args": [
        "['5']"
       ],
       "expect": "5"
      },
      {
       "args": [
        "['5', '1', '2', '+', '4', '*', '+', '3', '-']"
       ],
       "expect": "14"
      },
      {
       "args": [
        "['-2', '3', '*']"
       ],
       "expect": "-6"
      },
      {
       "args": [
        "['10', '2', '8', '*', '-']"
       ],
       "expect": "-6"
      }
     ]
    },
    {
     "num": 8,
     "title": "Wait for a Warmer Day",
     "when": "optional",
     "stars": 4.0,
     "speed": false,
     "ta": false,
     "fn": "days_to_wait",
     "params": [
      "temps"
     ],
     "html": "<p><code>temps<\/code> has the temperature of every day. For every day, how many days must you wait until it is <b>warmer<\/b>? If no warmer day comes, write <code>0<\/code>.<\/p>\n<pre><code class=\"lang-python\">def days_to_wait(temps):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>days_to_wait([30, 28, 29, 33])<\/code><\/td><td><code>[3, 1, 1, 0]<\/code><\/td><\/tr><tr><td><code>days_to_wait([30, 30])<\/code><\/td><td><code>[0, 0]<\/code><\/td><\/tr><tr><td><code>days_to_wait([25, 24, 23])<\/code><\/td><td><code>[0, 0, 0]<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Two loops give the right answer, but they are O(N²). Think of days that <b>wait<\/b>: a day waits on a stack until a warmer day comes. When a warm day comes, whom does it free first?<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<ol><li>Start with a list full of zeros.<\/li><li>Keep the <b>indexes<\/b> of the waiting days on a stack.<\/li><li>For every new day: while the day on the top is colder than today, pop it. Its answer is today's index minus its own index.<\/li><li>Then today waits too: push its index.<\/li><li>Days that still wait at the end keep the 0.<\/li><\/ol>\n<\/details>\n<details><summary>Hint 3 — watch out<\/summary>\n<p>Use <code>while<\/code>, not <code>if<\/code>: one warm day can free many days. In the first example the 33 frees two days, 29 and 30.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "[30, 28, 29, 33]"
       ],
       "expect": "[3, 1, 1, 0]"
      },
      {
       "args": [
        "[30, 30]"
       ],
       "expect": "[0, 0]"
      },
      {
       "args": [
        "[25, 24, 23]"
       ],
       "expect": "[0, 0, 0]"
      },
      {
       "args": [
        "[]"
       ],
       "expect": "[]"
      },
      {
       "args": [
        "[20, 21, 22]"
       ],
       "expect": "[1, 1, 0]"
      },
      {
       "args": [
        "[73, 74, 75, 71, 69, 72, 76, 73]"
       ],
       "expect": "[1, 1, 4, 2, 1, 1, 0, 0]"
      },
      {
       "args": [
        "[30, 25, 25, 26, 31]"
       ],
       "expect": "[4, 2, 1, 1, 0]"
      }
     ]
    }
   ],
   "starters": {
    "1": "\"\"\"\nLab 10, Problem 1 - Undo\n\nWrite the body of the function below. Save this file as lab10_p1.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab10.py 1\n\"\"\"\n\n\ndef undo(actions):\n    \"\"\"Return the words that are left after all undo actions.\n\n    undo([\"hi\", \"you\", \"undo\", \"all\"]) -> [\"hi\", \"all\"]\n    \"\"\"\n",
    "2": "\"\"\"\nLab 10, Problem 2 - Where Am I?\n\nWrite the body of the function below. Save this file as lab10_p2.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab10.py 2\n\"\"\"\n\n\ndef where_am_i(steps):\n    \"\"\"Return the folder you are in, like \"music/pop\".\n\n    where_am_i([\"music\", \"rock\", \"..\", \"pop\"]) -> \"music/pop\"\n    \"\"\"\n",
    "3": "\"\"\"\nLab 10, Problem 3 - Backspace\n\nWrite the body of the function below. Save this file as lab10_p3.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab10.py 3\n\"\"\"\n\n\ndef typed(keys):\n    \"\"\"Return the text after all backspaces (#).\n\n    typed(\"helo#lo\") -> \"hello\"\n    \"\"\"\n",
    "4": "\"\"\"\nLab 10, Problem 4 - Pairs Go Away\n\nWrite the body of the function below. Save this file as lab10_p4.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab10.py 4\n\"\"\"\n\n\ndef pairs_away(text):\n    \"\"\"Remove pairs of equal neighbours until none is left.\n\n    pairs_away(\"abbaca\") -> \"ca\"\n    \"\"\"\n",
    "5": "\"\"\"\nLab 10, Problem 5 - Strange Score\n\nWrite the body of the function below. Save this file as lab10_p5.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab10.py 5\n\"\"\"\n\n\ndef total_score(notes):\n    \"\"\"Play the notes and return the sum of all rounds.\n\n    total_score([\"5\", \"2\", \"C\", \"D\", \"+\"]) -> 30\n    \"\"\"\n",
    "6": "\"\"\"\nLab 10, Problem 6 - Back and Forward\n\nWrite the body of the function below. Save this file as lab10_p6.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab10.py 6\n\"\"\"\n\n\ndef browse(actions):\n    \"\"\"Return the page you are on after all actions.\n\n    browse([\"news\", \"shop\", \"back\"]) -> \"news\"\n    \"\"\"\n",
    "7": "\"\"\"\nLab 10, Problem 7 - Calculator Without Brackets\n\nWrite the body of the function below. Save this file as lab10_p7.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab10.py 7\n\"\"\"\n\n\ndef calculate(tokens):\n    \"\"\"Calculate an expression with the operator after its numbers.\n\n    calculate([\"3\", \"4\", \"+\"]) -> 7\n    \"\"\"\n",
    "8": "\"\"\"\nLab 10, Problem 8 - Wait for a Warmer Day\n\nWrite the body of the function below. Save this file as lab10_p8.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab10.py 8\n\"\"\"\n\n\ndef days_to_wait(temps):\n    \"\"\"For every day: how many days until a warmer one (0 = never).\n\n    days_to_wait([30, 28, 29, 33]) -> [3, 1, 1, 0]\n    \"\"\"\n"
   },
   "test": "\"\"\"\nTests for Lab 10. Do not edit this file.\n\nEach problem has its own file: lab10_p1.py ... lab10_p8.py.\nKeep them in the same folder as this file.\n\nRun all problems:      python test_lab10.py\nRun one problem only:  python test_lab10.py 3\n\"\"\"\n\nimport copy\nimport importlib\nimport math\nimport sys\nimport traceback\n\n\n# (function name, list of (arguments, expected return value))\n\n\nPROBLEMS = [\n    (\"undo\", [\n        (([\"hi\", \"you\", \"undo\", \"all\"],), [\"hi\", \"all\"]),\n        (([\"a\", \"b\", \"undo\", \"undo\"],), []),\n        (([\"undo\", \"x\"],), [\"x\"]),\n        (([],), []),\n        (([\"undo\", \"undo\"],), []),\n        (([\"a\", \"undo\", \"b\", \"undo\", \"c\"],), ['c']),\n        (([\"one\", \"two\", \"three\", \"undo\", \"undo\", \"four\"],), ['one', 'four']),\n    ]),\n    (\"where_am_i\", [\n        (([\"music\", \"rock\", \"..\", \"pop\"],), \"music/pop\"),\n        (([\"a\", \".\", \"b\"],), \"a/b\"),\n        (([\"..\", \"x\", \"..\"],), \"\"),\n        (([],), ''),\n        (([\"a\", \"b\", \"c\", \"..\", \"..\", \"..\"],), ''),\n        (([\"home\", \".\", \".\", \"docs\", \"..\", \"pics\"],), 'home/pics'),\n        (([\"..\", \"..\", \"a\"],), 'a'),\n    ]),\n    (\"typed\", [\n        ((\"helo#lo\",), \"hello\"),\n        ((\"ab##c\",), \"c\"),\n        ((\"##a\",), \"a\"),\n        ((\"\",), ''),\n        ((\"###\",), ''),\n        ((\"abc###x#y\",), 'y'),\n        ((\"a#b#c\",), 'c'),\n        ((\"no backspace\",), 'no backspace'),\n    ]),\n    (\"pairs_away\", [\n        ((\"abbaca\",), \"ca\"),\n        ((\"aab\",), \"b\"),\n        ((\"abc\",), \"abc\"),\n        ((\"\",), \"\"),\n        ((\"aaa\",), 'a'),\n        ((\"aaaa\",), ''),\n        ((\"abccba\",), ''),\n        ((\"abcddcbx\",), 'ax'),\n        ((\"azxxzy\",), 'ay'),\n    ]),\n    (\"total_score\", [\n        (([\"5\", \"2\", \"C\", \"D\", \"+\"],), 30),\n        (([\"4\", \"D\"],), 12),\n        (([\"1\", \"C\"],), 0),\n        (([\"5\", \"-2\", \"4\", \"C\", \"D\", \"9\", \"+\", \"+\"],), 27),\n        (([\"7\"],), 7),\n        (([\"1\", \"2\", \"+\", \"+\"],), 11),\n        (([\"3\", \"D\", \"C\", \"D\"],), 9),\n    ]),\n    (\"browse\", [\n        (([\"news\", \"shop\", \"back\"],), \"news\"),\n        (([\"news\", \"shop\", \"back\", \"back\", \"forward\"],), \"news\"),\n        (([\"news\", \"back\", \"maps\", \"forward\"],), \"maps\"),\n        (([\"back\"],), \"home\"),\n        (([],), 'home'),\n        (([\"a\", \"b\", \"c\", \"back\", \"back\", \"back\", \"back\", \"forward\"],), 'a'),\n        (([\"a\", \"forward\"],), 'a'),\n        (([\"a\", \"b\", \"back\", \"forward\", \"back\", \"forward\", \"forward\"],), 'b'),\n        (([\"a\", \"back\", \"forward\", \"b\", \"back\"],), 'a'),\n    ]),\n    (\"calculate\", [\n        (([\"3\", \"4\", \"+\"],), 7),\n        (([\"2\", \"3\", \"+\", \"4\", \"*\"],), 20),\n        (([\"9\", \"2\", \"-\"],), 7),\n        (([\"5\"],), 5),\n        (([\"5\", \"1\", \"2\", \"+\", \"4\", \"*\", \"+\", \"3\", \"-\"],), 14),\n        (([\"-2\", \"3\", \"*\"],), -6),\n        (([\"10\", \"2\", \"8\", \"*\", \"-\"],), -6),\n    ]),\n    (\"days_to_wait\", [\n        (([30, 28, 29, 33],), [3, 1, 1, 0]),\n        (([30, 30],), [0, 0]),\n        (([25, 24, 23],), [0, 0, 0]),\n        (([],), []),\n        (([20, 21, 22],), [1, 1, 0]),\n        (([73, 74, 75, 71, 69, 72, 76, 73],), [1, 1, 4, 2, 1, 1, 0, 0]),\n        (([30, 25, 25, 26, 31],), [4, 2, 1, 1, 0]),\n    ]),\n]\n\n\n\ndef same(expected, got):\n    \"\"\"True if `got` is an acceptable answer for `expected`.\"\"\"\n    if expected is None:  # a free place in the array\n        return got is None\n    if isinstance(expected, bool):\n        return isinstance(got, bool) and got == expected\n    if isinstance(expected, str):\n        return isinstance(got, str) and got == expected\n    if isinstance(expected, (list, tuple)):\n        return (type(got) is type(expected) and len(got) == len(expected)\n                and all(same(e, g) for e, g in zip(expected, got)))\n    if isinstance(expected, dict):\n        return (isinstance(got, dict) and set(got) == set(expected)\n                and all(same(expected[k], got[k]) for k in expected))\n    if isinstance(expected, int) and isinstance(got, float):\n        return False\n    if isinstance(got, (bool, str, list, tuple, dict)) or got is None:\n        return False\n    if isinstance(got, (int, float)):\n        return math.isclose(got, expected, rel_tol=1e-9, abs_tol=1e-9)\n    return False\n\n\ndef call_text(name, args):\n    return \"%s(%s)\" % (name, \", \".join(repr(a) for a in args))\n\n\ndef load(number):\n    \"\"\"Import lab10_pN.py. Returns (module, None), or (None, reason).\n\n    reason is None when the file does not exist (the student has not written it yet).\n    A problem with a broken file does not stop the other problems.\n    \"\"\"\n    module_name = \"lab10_p%d\" % number\n    sys.modules.pop(module_name, None)\n    try:\n        return importlib.import_module(module_name), None\n    except ModuleNotFoundError as error:\n        if error.name == module_name:\n            return None, None\n        return None, \"%s: %s\" % (type(error).__name__, error)\n    except Exception as error:  # a syntax error, or a crash while the file loads\n        line = \"\"\n        if not isinstance(error, SyntaxError):\n            frames = [f for f in traceback.extract_tb(error.__traceback__)\n                      if f.filename.endswith(module_name + \".py\")]\n            if frames:\n                line = \" (%s.py, line %d)\" % (module_name, frames[-1].lineno)\n        return None, \"%s: %s%s\" % (type(error).__name__, error, line)\n\n\ndef check(number, name, cases):\n    title = \"Problem %d: %s\" % (number, name)\n    module, problem = load(number)\n    if module is None and problem is None:\n        print(\"%-24s NO FILE  (lab10_p%d.py not found in this folder)\" % (title, number))\n        return False\n    if module is None:\n        print(\"%-24s FAIL     (could not load lab10_p%d.py)\" % (title, number))\n        print(\"    \" + problem)\n        return False\n    func = getattr(module, name, None)\n    if func is None:\n        print(\"%-24s MISSING  (no function named %s in lab10_p%d.py)\" % (title, name, number))\n        return False\n\n    failures = []\n    all_none = True\n    starts = []  # how many failures there were before each case (to know which cases failed)\n    for args, expected in cases:\n        starts.append(len(failures))\n        try:\n            values = list(copy.deepcopy(args))\n            got = func(*values)\n        except RecursionError:\n            all_none = False\n            failures.append(\"%s -> your function calls itself again and again and never stops. Which case must stop it?\"\n                            % call_text(name, args))\n            continue\n        except Exception as error:\n            all_none = False\n            failures.append(\"%s -> crashed: %s: %s\"\n                            % (call_text(name, args), type(error).__name__, error))\n            continue\n        if got is not None:\n            all_none = False\n        if not same(expected, got):\n            failures.append(\"%s -> expected %r, got %r\"\n                            % (call_text(name, args), expected, got))\n\n    starts.append(len(failures))\n    marks = \"\".join(\"x\" if starts[i + 1] > starts[i] else \".\" for i in range(len(cases)))\n    if all_none:\n        print(\"%-24s NOT DONE (returns None - did you forget `return`?)\" % title)\n        return False\n    if failures:\n        print(\"%-24s FAIL     (%d/%d cases pass)\"\n              % (title, len(cases) - len(failures), len(cases)))\n        print(\"    cases: %s  (. = pass, x = wrong)\" % marks)\n        for line in failures:\n            print(\"    \" + line)\n        return False\n    print(\"%-24s PASS     (%d/%d cases)\" % (title, len(cases), len(cases)))\n    return True\n\n\ndef main():\n    chosen = range(1, len(PROBLEMS) + 1)\n    if len(sys.argv) > 1:\n        try:\n            only = int(sys.argv[1])\n        except ValueError:\n            only = 0\n        if not 1 <= only <= len(PROBLEMS):\n            print(\"Usage: python test_lab10.py [problem number 1-%d]\" % len(PROBLEMS))\n            sys.exit(2)\n        chosen = [only]\n\n    score = 0\n    for number in chosen:\n        name, cases = PROBLEMS[number - 1]\n        if check(number, name, cases):\n            score += 1\n    print(\"-\" * 40)\n    print(\"Score: %d/%d\" % (score, len(chosen)))\n\n\nif __name__ == \"__main__\":\n    main()\n",
   "notebook": false
  },
  "lab11": {
   "id": "lab11",
   "title": "Lab 11 — Queues",
   "intro": "<p><b>Goal:<\/b> use a queue when the first thing that came must go first.<\/p>\n<p>Like the other labs, you will <b>not<\/b> use <code>input()<\/code>. Each problem is a <b>function<\/b>: it gets its values from its <b>parameters<\/b> and gives the answer back with <b><code>return<\/code><\/b>. A test file calls your functions and checks the answers.<\/p>\n<blockquote><p>Before this lab: the Python guide pages of Module 11 (enqueue, dequeue, the ring).<\/p><\/blockquote>\n<blockquote><p>This is <b>Lab 11 on this website<\/b>. It is not the course's Lab 8 notebook. There you finish a queue class. You still do those.<\/p><\/blockquote>\n<h2>How to work<\/h2>\n<p>Each problem has its own file: <code>lab11_p1.py<\/code> for problem 1, <code>lab11_p2.py<\/code> for problem 2, and so on.<\/p>\n<ol><li>Open a problem on the website and press <b>Download lab11_pN.py<\/b>. Open it in IDLE or VS Code.<\/li><li>Do the example by hand first. Draw the line of people. Cross out who leaves at the front, and write new ones at the back.<\/li><li>Write the Python. Keep the file name.<\/li><li><p>Run the tests. <b>On the website:<\/b> on the same problem page, press <b>Upload<\/b> and choose your file. The tests run by themselves. <b>On your computer:<\/b> put your files in the same folder as <code>test_lab11.py<\/code>, then run:<\/p>\n<pre><code>python test_lab11.py        # all problems you have files for\npython test_lab11.py 4      # only problem 4<\/code><\/pre><\/li><li>Read every <code>FAIL<\/code> line. It shows the call, the expected answer and your answer. Fix your file and upload it again.<\/li><\/ol>\n<h3>Rules<\/h3>\n<ul><li>No <code>input()<\/code>. No <code>print()<\/code> for the answer — use <code>return<\/code>.<\/li><li>Use <code>deque<\/code> from <code>collections<\/code> as your queue (guide page \"A queue in Python\"): <code>append(x)<\/code> at the back, <code>popleft()<\/code> at the front. A list with <code>pop(0)<\/code> passes the tests too, but it is slow for long queues.<\/li><li>Before you take somebody out, ask: is the queue empty?<\/li><li>Do not change a list you get. <code>deque(names)<\/code> and <code>list(names)<\/code> make a copy, and you can change the copy.<\/li><li>Keep the function names exactly as written.<\/li><li>Do not edit <code>test_lab11.py<\/code>.<\/li><\/ul>\n<h3>What to submit<\/h3>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Problem<\/th><th>Submit<\/th><\/tr><\/thead><tbody><tr><td>1–6<\/td><td><code>lab11_p1.py<\/code> … <code>lab11_p6.py<\/code>, uploaded on each problem page<\/td><\/tr><tr><td>7–8 (optional)<\/td><td>only if you want more practice<\/td><\/tr><\/tbody><\/table><\/div>",
   "problems": [
    {
     "num": 1,
     "title": "Who Is Served?",
     "when": "",
     "stars": 1.5,
     "speed": false,
     "ta": false,
     "fn": "serve",
     "params": [
      "events"
     ],
     "html": "<p>A shop has one line. <code>events<\/code> says what happens: a <b>name<\/b> means that this person joins the line, and <code>\"next\"<\/code> means that the first person is served and leaves. If nobody waits, <code>\"next\"<\/code> does nothing.<\/p>\n<p>Return the names of the served people, in order.<\/p>\n<pre><code class=\"lang-python\">def serve(events):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>serve([\"Ann\", \"Bob\", \"next\", \"Cat\", \"next\"])<\/code><\/td><td><code>[\"Ann\", \"Bob\"]<\/code><\/td><\/tr><tr><td><code>serve([\"next\", \"Ann\"])<\/code><\/td><td><code>[]<\/code><\/td><\/tr><tr><td><code>serve([\"Ann\", \"next\", \"next\"])<\/code><\/td><td><code>[\"Ann\"]<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Play the first example with paper cards. Where do you put a new card? Which card do you take?<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<ol><li>An empty queue for the people who wait, an empty list for the served people.<\/li><li>Go through the events.<\/li><li><code>\"next\"<\/code>: if somebody waits, take the first one out of the queue and add the name to the answer.<\/li><li>A name: this person goes to the back of the queue.<\/li><\/ol>\n<\/details>\n<details><summary>Hint 3 — watch out<\/summary>\n<p>Compare with \"Undo\" in Lab 10. The code looks almost the same. The only difference is <b>which end<\/b> you take from: <code>pop()<\/code> takes the newest, <code>popleft()<\/code> takes the oldest.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "['Ann', 'Bob', 'next', 'Cat', 'next']"
       ],
       "expect": "['Ann', 'Bob']"
      },
      {
       "args": [
        "['next', 'Ann']"
       ],
       "expect": "[]"
      },
      {
       "args": [
        "['Ann', 'next', 'next']"
       ],
       "expect": "['Ann']"
      },
      {
       "args": [
        "[]"
       ],
       "expect": "[]"
      },
      {
       "args": [
        "['A', 'B', 'C', 'next', 'next', 'next', 'next']"
       ],
       "expect": "['A', 'B', 'C']"
      },
      {
       "args": [
        "['A', 'next', 'B', 'next', 'C']"
       ],
       "expect": "['A', 'B']"
      }
     ]
    },
    {
     "num": 2,
     "title": "Hot Potato",
     "when": "",
     "stars": 2.0,
     "speed": false,
     "ta": false,
     "fn": "last_player",
     "params": [
      "names",
      "k"
     ],
     "html": "<p>The players stand in a circle and give a hot potato around. The first player in <code>names<\/code> holds it. The potato moves on <code>k<\/code> times. Who holds it then is <b>out<\/b>. The game goes on with the next player, who now holds the potato. Return the name of the last player.<\/p>\n<pre><code class=\"lang-python\">def last_player(names, k):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>last_player([\"Ann\", \"Bob\", \"Cat\"], 1)<\/code><\/td><td><code>\"Cat\"<\/code><\/td><\/tr><tr><td><code>last_player([\"Ann\", \"Bob\"], 2)<\/code><\/td><td><code>\"Bob\"<\/code><\/td><\/tr><tr><td><code>last_player([\"Ann\"], 5)<\/code><\/td><td><code>\"Ann\"<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<p>First example: Ann gives it to Bob, Bob is out. Now Cat has it and gives it to Ann, Ann is out. Cat is the last one.<\/p>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>A circle is a queue: who gives the potato away goes to the back of the line. Who stands at the front holds the potato.<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<ol><li>Put all names into a queue.<\/li><li>While more than one player is left: <code>k<\/code> times, take the first player out and put them at the back.<\/li><li>Now the player at the front holds the potato: take them out for good.<\/li><li>Return the only one who is left.<\/li><\/ol>\n<\/details>\n<details><summary>Hint 3 — watch out<\/summary>\n<p>Two loops, one inside the other. The outer one asks how many players are left. The inner one moves the potato <code>k<\/code> times. The player who goes out does <b>not<\/b> go to the back.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "['Ann', 'Bob', 'Cat']",
        "1"
       ],
       "expect": "'Cat'"
      },
      {
       "args": [
        "['Ann', 'Bob']",
        "2"
       ],
       "expect": "'Bob'"
      },
      {
       "args": [
        "['Ann']",
        "5"
       ],
       "expect": "'Ann'"
      },
      {
       "args": [
        "['A', 'B', 'C', 'D', 'E']",
        "3"
       ],
       "expect": "'A'"
      },
      {
       "args": [
        "['A', 'B', 'C']",
        "0"
       ],
       "expect": "'C'"
      },
      {
       "args": [
        "['A', 'B', 'C', 'D']",
        "7"
       ],
       "expect": "'C'"
      }
     ]
    },
    {
     "num": 3,
     "title": "Where Is the Front?",
     "when": "",
     "stars": 2.5,
     "speed": false,
     "ta": false,
     "fn": "ring_state",
     "params": [
      "n",
      "actions"
     ],
     "html": "<p>A circular queue has <code>n<\/code> places, with the indexes <code>0<\/code> to <code>n - 1<\/code>. At the start it is empty: <code>front<\/code> is 0, <code>rear<\/code> is 0 and <code>size<\/code> is 0. As in the guide, <code>rear<\/code> is the <b>next free place<\/b>.<\/p>\n<p><code>actions<\/code> is a list of <code>\"in\"<\/code> (enqueue) and <code>\"out\"<\/code> (dequeue). If the queue is full, <code>\"in\"<\/code> does nothing. If it is empty, <code>\"out\"<\/code> does nothing.<\/p>\n<p>Return the list <code>[front, rear, size]<\/code> at the end. You only need these three numbers, not the items.<\/p>\n<pre><code class=\"lang-python\">def ring_state(n, actions):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>ring_state(4, [\"in\", \"in\", \"out\"])<\/code><\/td><td><code>[1, 2, 1]<\/code><\/td><\/tr><tr><td><code>ring_state(2, [\"in\", \"in\", \"in\"])<\/code><\/td><td><code>[0, 0, 2]<\/code><\/td><\/tr><tr><td><code>ring_state(3, [\"out\"])<\/code><\/td><td><code>[0, 0, 0]<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Play the first example in the ring picture of the guide. Which of the three numbers change with an <code>in<\/code>? Which change with an <code>out<\/code>?<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>For <code>\"in\"<\/code>: is there a free place? Then rear goes one step and the size grows. For <code>\"out\"<\/code>: is somebody there? Then front goes one step and the size gets smaller. For one step in the ring, look at the guide page \"A queue in a ring\".<\/p>\n<\/details>\n<details><summary>Hint 3 — watch out<\/summary>\n<p>In the second example, front and rear are both 0 and the queue is full. So never compare front and rear to find out if it is full. Which number tells you?<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "4",
        "['in', 'in', 'out']"
       ],
       "expect": "[1, 2, 1]"
      },
      {
       "args": [
        "2",
        "['in', 'in', 'in']"
       ],
       "expect": "[0, 0, 2]"
      },
      {
       "args": [
        "3",
        "['out']"
       ],
       "expect": "[0, 0, 0]"
      },
      {
       "args": [
        "3",
        "[]"
       ],
       "expect": "[0, 0, 0]"
      },
      {
       "args": [
        "3",
        "['in', 'in', 'in', 'out', 'in']"
       ],
       "expect": "[1, 1, 3]"
      },
      {
       "args": [
        "1",
        "['in', 'out', 'in', 'out']"
       ],
       "expect": "[0, 0, 0]"
      },
      {
       "args": [
        "4",
        "['in', 'out', 'in', 'out', 'in', 'out', 'in', 'in']"
       ],
       "expect": "[3, 1, 2]"
      },
      {
       "args": [
        "5",
        "['in', 'out', 'out', 'out']"
       ],
       "expect": "[1, 1, 0]"
      }
     ]
    },
    {
     "num": 4,
     "title": "Tickets, Please",
     "when": "",
     "stars": 2.5,
     "speed": false,
     "ta": false,
     "fn": "wait_time",
     "params": [
      "tickets",
      "k"
     ],
     "html": "<p>People stand in a line to buy tickets. <code>tickets[i]<\/code> says how many tickets person <code>i<\/code> wants. But everybody can buy only <b>one<\/b> ticket at a time. This takes 1 minute. Who wants more goes to the back of the line again. Who has all tickets leaves.<\/p>\n<p>How many minutes until person <code>k<\/code> has all their tickets?<\/p>\n<pre><code class=\"lang-python\">def wait_time(tickets, k):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>wait_time([2, 3, 2], 2)<\/code><\/td><td><code>6<\/code><\/td><\/tr><tr><td><code>wait_time([5, 1, 1, 1], 0)<\/code><\/td><td><code>8<\/code><\/td><\/tr><tr><td><code>wait_time([1], 0)<\/code><\/td><td><code>1<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Play the first example on paper. The first round takes 3 minutes. What does each person still want after that? The question is about person 2, so you must know who is who, even when they change places.<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<ol><li>Put the <b>numbers of the people<\/b> (0, 1, 2 …) into the queue, not their tickets.<\/li><li>Copy <code>tickets<\/code>, so you can count down.<\/li><li>Every minute: take the first person out, one ticket less for them, one minute more.<\/li><li>Do they still want tickets? Back to the line. If not, and it is person <code>k<\/code>: return the minutes.<\/li><\/ol>\n<\/details>\n<details><summary>Hint 3 — watch out<\/summary>\n<p><code>tickets[person]<\/code> tells you how many tickets this person still wants. Work with a copy (<code>list(tickets)<\/code>), so the list you got does not change.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "[2, 3, 2]",
        "2"
       ],
       "expect": "6"
      },
      {
       "args": [
        "[5, 1, 1, 1]",
        "0"
       ],
       "expect": "8"
      },
      {
       "args": [
        "[1]",
        "0"
       ],
       "expect": "1"
      },
      {
       "args": [
        "[1, 1, 1]",
        "1"
       ],
       "expect": "2"
      },
      {
       "args": [
        "[2, 2]",
        "0"
       ],
       "expect": "3"
      },
      {
       "args": [
        "[3, 1, 4, 1, 5]",
        "4"
       ],
       "expect": "14"
      },
      {
       "args": [
        "[84, 49, 5, 24, 70, 77, 87, 8]",
        "3"
       ],
       "expect": "154"
      }
     ]
    },
    {
     "num": 5,
     "title": "Calls in the Last 10 Minutes",
     "when": "",
     "stars": 2.5,
     "speed": false,
     "ta": false,
     "fn": "recent_calls",
     "params": [
      "times"
     ],
     "html": "<p>A phone writes down the minute of every call, in order. Return a list with one number for every call, in the same order: how many calls came in the <b>last 10 minutes<\/b>, together with this one? A call at minute <code>t<\/code> counts all calls from minute <code>t - 10<\/code> to minute <code>t<\/code>.<\/p>\n<pre><code class=\"lang-python\">def recent_calls(times):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>recent_calls([1, 5, 11, 12])<\/code><\/td><td><code>[1, 2, 3, 3]<\/code><\/td><\/tr><tr><td><code>recent_calls([1, 100])<\/code><\/td><td><code>[1, 1]<\/code><\/td><\/tr><tr><td><code>recent_calls([])<\/code><\/td><td><code>[]<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<p>At minute 11 the calls from minute 1 to 11 count: 1, 5 and 11. At minute 12 the call from minute 1 is too old.<\/p>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Which calls do you still need when a new call comes? Which one gets too old first? The oldest one. Where does it stand in a queue?<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>For every new call:<\/p>\n<ol><li>Put it at the back of the queue.<\/li><li>While the call at the <b>front<\/b> is too old, take it out.<\/li><li>The answer for this call is the size of the queue.<\/li><\/ol>\n<\/details>\n<details><summary>Hint 3 — watch out<\/summary>\n<p>Too old means: smaller than <code>t - 10<\/code>. Use <code>while<\/code>, not <code>if<\/code>: after a long break many old calls must go. You never need to look behind the first one that is still young enough. Why?<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "[1, 5, 11, 12]"
       ],
       "expect": "[1, 2, 3, 3]"
      },
      {
       "args": [
        "[1, 100]"
       ],
       "expect": "[1, 1]"
      },
      {
       "args": [
        "[]"
       ],
       "expect": "[]"
      },
      {
       "args": [
        "[3, 3, 3]"
       ],
       "expect": "[1, 2, 3]"
      },
      {
       "args": [
        "[1, 2, 3, 4, 50]"
       ],
       "expect": "[1, 2, 3, 4, 1]"
      },
      {
       "args": [
        "[10, 20, 30, 31]"
       ],
       "expect": "[1, 2, 2, 2]"
      },
      {
       "args": [
        "[0, 10, 11, 21]"
       ],
       "expect": "[1, 2, 2, 2]"
      }
     ]
    },
    {
     "num": 6,
     "title": "Lunch Time",
     "when": "",
     "stars": 3.0,
     "speed": false,
     "ta": false,
     "fn": "no_lunch",
     "params": [
      "students",
      "plates"
     ],
     "html": "<p>The school has two kinds of lunch: <code>\"rice\"<\/code> and <code>\"noodles\"<\/code>. The students stand in a line, and everybody wants only one kind. The plates stand on a <b>pile<\/b>: <code>plates[0]<\/code> is the top one.<\/p>\n<ul><li>The first student wants the top plate: they take it and leave.<\/li><li>They do not want it: they go to the back of the line.<\/li><li>When <b>nobody<\/b> in the line wants the top plate, it is over.<\/li><\/ul>\n<p>Return how many students get no lunch. There are as many plates as students.<\/p>\n<pre><code class=\"lang-python\">def no_lunch(students, plates):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>no_lunch([\"rice\", \"noodles\"], [\"noodles\", \"rice\"])<\/code><\/td><td><code>0<\/code><\/td><\/tr><tr><td><code>no_lunch([\"rice\", \"rice\"], [\"rice\", \"noodles\"])<\/code><\/td><td><code>1<\/code><\/td><\/tr><tr><td><code>no_lunch([\"noodles\", \"noodles\"], [\"rice\", \"rice\"])<\/code><\/td><td><code>2<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Play the first example. The students are a queue. How do you notice that nobody wants the top plate? Think about how many students went to the back, one after the other.<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<ol><li>Students into a queue. For the plates, one index is enough: it shows which plate is on top.<\/li><li>While there are students, and somebody wants the top plate: take the first student out. Either they take the plate (next plate), or they go to the back.<\/li><li>Return how many students are still in the queue.<\/li><\/ol>\n<\/details>\n<details><summary>Hint 3 — watch out<\/summary>\n<p><code>plates[top] in line<\/code> asks if anybody in the queue wants the top plate. Another way: count how many students went to the back without a break. If this number is as big as the line, everybody said no.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "['rice', 'noodles']",
        "['noodles', 'rice']"
       ],
       "expect": "0"
      },
      {
       "args": [
        "['rice', 'rice']",
        "['rice', 'noodles']"
       ],
       "expect": "1"
      },
      {
       "args": [
        "['noodles', 'noodles']",
        "['rice', 'rice']"
       ],
       "expect": "2"
      },
      {
       "args": [
        "[]",
        "[]"
       ],
       "expect": "0"
      },
      {
       "args": [
        "['rice', 'rice', 'noodles', 'noodles']",
        "['noodles', 'rice', 'noodles', 'rice']"
       ],
       "expect": "0"
      },
      {
       "args": [
        "['rice', 'rice', 'rice', 'noodles', 'noodles', 'rice']",
        "['rice', 'noodles', 'noodles', 'noodles', 'rice', 'rice']"
       ],
       "expect": "3"
      }
     ]
    },
    {
     "num": 7,
     "title": "Throw One, Move One",
     "when": "optional",
     "stars": 2.5,
     "speed": false,
     "ta": false,
     "fn": "card_game",
     "params": [
      "n"
     ],
     "html": "<p>You hold <code>n<\/code> cards with the numbers 1 to <code>n<\/code>. Card 1 is on top. As long as you have two cards or more: <b>throw away<\/b> the top card, then move the new top card <b>to the bottom<\/b>.<\/p>\n<p>Return a list with two things: the list of thrown cards, in order, and the last card.<\/p>\n<pre><code class=\"lang-python\">def card_game(n):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>card_game(4)<\/code><\/td><td><code>[[1, 3, 2], 4]<\/code><\/td><\/tr><tr><td><code>card_game(1)<\/code><\/td><td><code>[[], 1]<\/code><\/td><\/tr><tr><td><code>card_game(2)<\/code><\/td><td><code>[[1], 2]<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Take four real cards and play it. Top and bottom: which end of the queue is which?<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>A queue with the numbers 1 to n. In every round there are two dequeues: the first card goes to the list of thrown cards, the second one goes to the back of the queue.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "4"
       ],
       "expect": "[[1, 3, 2], 4]"
      },
      {
       "args": [
        "1"
       ],
       "expect": "[[], 1]"
      },
      {
       "args": [
        "2"
       ],
       "expect": "[[1], 2]"
      },
      {
       "args": [
        "3"
       ],
       "expect": "[[1, 3], 2]"
      },
      {
       "args": [
        "5"
       ],
       "expect": "[[1, 3, 5, 4], 2]"
      },
      {
       "args": [
        "7"
       ],
       "expect": "[[1, 3, 5, 7, 4, 2], 6]"
      },
      {
       "args": [
        "10"
       ],
       "expect": "[[1, 3, 5, 7, 9, 2, 6, 10, 8], 4]"
      }
     ]
    },
    {
     "num": 8,
     "title": "A Queue from Two Stacks",
     "when": "optional",
     "stars": 3.5,
     "speed": false,
     "ta": false,
     "fn": "two_stacks",
     "params": [
      "actions"
     ],
     "html": "<p>You have no queue, only <b>two stacks<\/b> (Python lists with <code>append()<\/code> and <code>pop()<\/code>, only at the end). Make them work like a queue.<\/p>\n<p><code>actions<\/code> has numbers (enqueue this number) and <code>\"out\"<\/code> (dequeue). Return the list of all numbers that came out, in order. <code>\"out\"<\/code> on an empty queue does nothing.<\/p>\n<pre><code class=\"lang-python\">def two_stacks(actions):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>two_stacks([1, 2, \"out\", 3, \"out\"])<\/code><\/td><td><code>[1, 2]<\/code><\/td><\/tr><tr><td><code>two_stacks([\"out\", 5, \"out\"])<\/code><\/td><td><code>[5]<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>A stack turns the order around. What happens if you pour one stack into another one?<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>New numbers go onto the stack <b>in<\/b>. To take one out, look at the stack <b>out<\/b>. If it is empty, pour everything from <b>in<\/b> to <b>out<\/b>. Now the oldest number is on top of <b>out<\/b>.<\/p>\n<\/details>\n<details><summary>Hint 3 — watch out<\/summary>\n<p>Pour only when <b>out<\/b> is empty. If you pour earlier, new numbers land on top of older ones.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "[1, 2, 'out', 3, 'out']"
       ],
       "expect": "[1, 2]"
      },
      {
       "args": [
        "['out', 5, 'out']"
       ],
       "expect": "[5]"
      },
      {
       "args": [
        "[]"
       ],
       "expect": "[]"
      },
      {
       "args": [
        "[1, 2, 3, 'out', 'out', 'out', 'out']"
       ],
       "expect": "[1, 2, 3]"
      },
      {
       "args": [
        "[1, 'out', 2, 3, 'out', 4, 'out', 'out']"
       ],
       "expect": "[1, 2, 3, 4]"
      }
     ]
    }
   ],
   "starters": {
    "1": "\"\"\"\nLab 11, Problem 1 - Who Is Served?\n\nWrite the body of the function below. Save this file as lab11_p1.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab11.py 1\n\"\"\"\n\n\ndef serve(events):\n    \"\"\"Return the served people. \"next\" serves the first one in the line.\n\n    serve([\"Ann\", \"Bob\", \"next\", \"Cat\", \"next\"]) -> [\"Ann\", \"Bob\"]\n    \"\"\"\n",
    "2": "\"\"\"\nLab 11, Problem 2 - Hot Potato\n\nWrite the body of the function below. Save this file as lab11_p2.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab11.py 2\n\"\"\"\n\n\ndef last_player(names, k):\n    \"\"\"The potato moves k times, then the holder is out. Return the last player.\n\n    last_player([\"Ann\", \"Bob\", \"Cat\"], 1) -> \"Cat\"\n    \"\"\"\n",
    "3": "\"\"\"\nLab 11, Problem 3 - Where Is the Front?\n\nWrite the body of the function below. Save this file as lab11_p3.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab11.py 3\n\"\"\"\n\n\ndef ring_state(n, actions):\n    \"\"\"Return [front, rear, size] of a circular queue after all actions.\n\n    ring_state(4, [\"in\", \"in\", \"out\"]) -> [1, 2, 1]\n    \"\"\"\n",
    "4": "\"\"\"\nLab 11, Problem 4 - Tickets, Please\n\nWrite the body of the function below. Save this file as lab11_p4.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab11.py 4\n\"\"\"\n\n\ndef wait_time(tickets, k):\n    \"\"\"Return after how many minutes person k has all tickets.\n\n    wait_time([2, 3, 2], 2) -> 6\n    \"\"\"\n",
    "5": "\"\"\"\nLab 11, Problem 5 - Calls in the Last 10 Minutes\n\nWrite the body of the function below. Save this file as lab11_p5.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab11.py 5\n\"\"\"\n\n\ndef recent_calls(times):\n    \"\"\"For every call: how many calls from t - 10 to t.\n\n    recent_calls([1, 5, 11, 12]) -> [1, 2, 3, 3]\n    \"\"\"\n",
    "6": "\"\"\"\nLab 11, Problem 6 - Lunch Time\n\nWrite the body of the function below. Save this file as lab11_p6.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab11.py 6\n\"\"\"\n\n\ndef no_lunch(students, plates):\n    \"\"\"Return how many students get no lunch.\n\n    no_lunch([\"rice\", \"noodles\"], [\"noodles\", \"rice\"]) -> 0\n    \"\"\"\n",
    "7": "\"\"\"\nLab 11, Problem 7 - Throw One, Move One\n\nWrite the body of the function below. Save this file as lab11_p7.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab11.py 7\n\"\"\"\n\n\ndef card_game(n):\n    \"\"\"Return [thrown cards in order, last card].\n\n    card_game(4) -> [[1, 3, 2], 4]\n    \"\"\"\n",
    "8": "\"\"\"\nLab 11, Problem 8 - A Queue from Two Stacks\n\nWrite the body of the function below. Save this file as lab11_p8.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab11.py 8\n\"\"\"\n\n\ndef two_stacks(actions):\n    \"\"\"Play the actions with two stacks. Return what came out.\n\n    two_stacks([1, 2, \"out\", 3, \"out\"]) -> [1, 2]\n    \"\"\"\n"
   },
   "test": "\"\"\"\nTests for Lab 11. Do not edit this file.\n\nEach problem has its own file: lab11_p1.py ... lab11_p8.py.\nKeep them in the same folder as this file.\n\nRun all problems:      python test_lab11.py\nRun one problem only:  python test_lab11.py 3\n\"\"\"\n\nimport copy\nimport importlib\nimport math\nimport sys\nimport traceback\n\n\n# (function name, list of (arguments, expected return value))\n\n\nPROBLEMS = [\n    (\"serve\", [\n        (([\"Ann\", \"Bob\", \"next\", \"Cat\", \"next\"],), [\"Ann\", \"Bob\"]),\n        (([\"next\", \"Ann\"],), []),\n        (([\"Ann\", \"next\", \"next\"],), [\"Ann\"]),\n        (([],), []),\n        (([\"A\", \"B\", \"C\", \"next\", \"next\", \"next\", \"next\"],), ['A', 'B', 'C']),\n        (([\"A\", \"next\", \"B\", \"next\", \"C\"],), ['A', 'B']),\n    ]),\n    (\"last_player\", [\n        (([\"Ann\", \"Bob\", \"Cat\"], 1,), \"Cat\"),\n        (([\"Ann\", \"Bob\"], 2,), \"Bob\"),\n        (([\"Ann\"], 5,), \"Ann\"),\n        (([\"A\", \"B\", \"C\", \"D\", \"E\"], 3,), 'A'),\n        (([\"A\", \"B\", \"C\"], 0,), 'C'),\n        (([\"A\", \"B\", \"C\", \"D\"], 7,), 'C'),\n    ]),\n    (\"ring_state\", [\n        ((4, [\"in\", \"in\", \"out\"],), [1, 2, 1]),\n        ((2, [\"in\", \"in\", \"in\"],), [0, 0, 2]),\n        ((3, [\"out\"],), [0, 0, 0]),\n        ((3, [],), [0, 0, 0]),\n        ((3, [\"in\", \"in\", \"in\", \"out\", \"in\"],), [1, 1, 3]),\n        ((1, [\"in\", \"out\", \"in\", \"out\"],), [0, 0, 0]),\n        ((4, [\"in\", \"out\", \"in\", \"out\", \"in\", \"out\", \"in\", \"in\"],), [3, 1, 2]),\n        ((5, [\"in\", \"out\", \"out\", \"out\"],), [1, 1, 0]),\n    ]),\n    (\"wait_time\", [\n        (([2, 3, 2], 2,), 6),\n        (([5, 1, 1, 1], 0,), 8),\n        (([1], 0,), 1),\n        (([1, 1, 1], 1,), 2),\n        (([2, 2], 0,), 3),\n        (([3, 1, 4, 1, 5], 4,), 14),\n        (([84, 49, 5, 24, 70, 77, 87, 8], 3,), 154),\n    ]),\n    (\"recent_calls\", [\n        (([1, 5, 11, 12],), [1, 2, 3, 3]),\n        (([1, 100],), [1, 1]),\n        (([],), []),\n        (([3, 3, 3],), [1, 2, 3]),\n        (([1, 2, 3, 4, 50],), [1, 2, 3, 4, 1]),\n        (([10, 20, 30, 31],), [1, 2, 2, 2]),\n        (([0, 10, 11, 21],), [1, 2, 2, 2]),\n    ]),\n    (\"no_lunch\", [\n        (([\"rice\", \"noodles\"], [\"noodles\", \"rice\"],), 0),\n        (([\"rice\", \"rice\"], [\"rice\", \"noodles\"],), 1),\n        (([\"noodles\", \"noodles\"], [\"rice\", \"rice\"],), 2),\n        (([], [],), 0),\n        (([\"rice\", \"rice\", \"noodles\", \"noodles\"], [\"noodles\", \"rice\", \"noodles\", \"rice\"],), 0),\n        (([\"rice\", \"rice\", \"rice\", \"noodles\", \"noodles\", \"rice\"], [\"rice\", \"noodles\", \"noodles\", \"noodles\", \"rice\", \"rice\"],), 3),\n    ]),\n    (\"card_game\", [\n        ((4,), [[1, 3, 2], 4]),\n        ((1,), [[], 1]),\n        ((2,), [[1], 2]),\n        ((3,), [[1, 3], 2]),\n        ((5,), [[1, 3, 5, 4], 2]),\n        ((7,), [[1, 3, 5, 7, 4, 2], 6]),\n        ((10,), [[1, 3, 5, 7, 9, 2, 6, 10, 8], 4]),\n    ]),\n    (\"two_stacks\", [\n        (([1, 2, \"out\", 3, \"out\"],), [1, 2]),\n        (([\"out\", 5, \"out\"],), [5]),\n        (([],), []),\n        (([1, 2, 3, \"out\", \"out\", \"out\", \"out\"],), [1, 2, 3]),\n        (([1, \"out\", 2, 3, \"out\", 4, \"out\", \"out\"],), [1, 2, 3, 4]),\n    ]),\n]\n\n\n\ndef same(expected, got):\n    \"\"\"True if `got` is an acceptable answer for `expected`.\"\"\"\n    if expected is None:  # a free place in the array\n        return got is None\n    if isinstance(expected, bool):\n        return isinstance(got, bool) and got == expected\n    if isinstance(expected, str):\n        return isinstance(got, str) and got == expected\n    if isinstance(expected, (list, tuple)):\n        return (type(got) is type(expected) and len(got) == len(expected)\n                and all(same(e, g) for e, g in zip(expected, got)))\n    if isinstance(expected, dict):\n        return (isinstance(got, dict) and set(got) == set(expected)\n                and all(same(expected[k], got[k]) for k in expected))\n    if isinstance(expected, int) and isinstance(got, float):\n        return False\n    if isinstance(got, (bool, str, list, tuple, dict)) or got is None:\n        return False\n    if isinstance(got, (int, float)):\n        return math.isclose(got, expected, rel_tol=1e-9, abs_tol=1e-9)\n    return False\n\n\ndef call_text(name, args):\n    return \"%s(%s)\" % (name, \", \".join(repr(a) for a in args))\n\n\ndef load(number):\n    \"\"\"Import lab11_pN.py. Returns (module, None), or (None, reason).\n\n    reason is None when the file does not exist (the student has not written it yet).\n    A problem with a broken file does not stop the other problems.\n    \"\"\"\n    module_name = \"lab11_p%d\" % number\n    sys.modules.pop(module_name, None)\n    try:\n        return importlib.import_module(module_name), None\n    except ModuleNotFoundError as error:\n        if error.name == module_name:\n            return None, None\n        return None, \"%s: %s\" % (type(error).__name__, error)\n    except Exception as error:  # a syntax error, or a crash while the file loads\n        line = \"\"\n        if not isinstance(error, SyntaxError):\n            frames = [f for f in traceback.extract_tb(error.__traceback__)\n                      if f.filename.endswith(module_name + \".py\")]\n            if frames:\n                line = \" (%s.py, line %d)\" % (module_name, frames[-1].lineno)\n        return None, \"%s: %s%s\" % (type(error).__name__, error, line)\n\n\ndef check(number, name, cases):\n    title = \"Problem %d: %s\" % (number, name)\n    module, problem = load(number)\n    if module is None and problem is None:\n        print(\"%-24s NO FILE  (lab11_p%d.py not found in this folder)\" % (title, number))\n        return False\n    if module is None:\n        print(\"%-24s FAIL     (could not load lab11_p%d.py)\" % (title, number))\n        print(\"    \" + problem)\n        return False\n    func = getattr(module, name, None)\n    if func is None:\n        print(\"%-24s MISSING  (no function named %s in lab11_p%d.py)\" % (title, name, number))\n        return False\n\n    failures = []\n    all_none = True\n    starts = []  # how many failures there were before each case (to know which cases failed)\n    for args, expected in cases:\n        starts.append(len(failures))\n        try:\n            values = list(copy.deepcopy(args))\n            got = func(*values)\n        except RecursionError:\n            all_none = False\n            failures.append(\"%s -> your function calls itself again and again and never stops. Which case must stop it?\"\n                            % call_text(name, args))\n            continue\n        except Exception as error:\n            all_none = False\n            failures.append(\"%s -> crashed: %s: %s\"\n                            % (call_text(name, args), type(error).__name__, error))\n            continue\n        if got is not None:\n            all_none = False\n        if values != list(args):\n            failures.append(\"%s -> you changed the list you got. Work on a copy, for example list(...)\"\n                            % call_text(name, args))\n            continue\n        if not same(expected, got):\n            failures.append(\"%s -> expected %r, got %r\"\n                            % (call_text(name, args), expected, got))\n\n    starts.append(len(failures))\n    marks = \"\".join(\"x\" if starts[i + 1] > starts[i] else \".\" for i in range(len(cases)))\n    if all_none:\n        print(\"%-24s NOT DONE (returns None - did you forget `return`?)\" % title)\n        return False\n    if failures:\n        print(\"%-24s FAIL     (%d/%d cases pass)\"\n              % (title, len(cases) - len(failures), len(cases)))\n        print(\"    cases: %s  (. = pass, x = wrong)\" % marks)\n        for line in failures:\n            print(\"    \" + line)\n        return False\n    print(\"%-24s PASS     (%d/%d cases)\" % (title, len(cases), len(cases)))\n    return True\n\n\ndef main():\n    chosen = range(1, len(PROBLEMS) + 1)\n    if len(sys.argv) > 1:\n        try:\n            only = int(sys.argv[1])\n        except ValueError:\n            only = 0\n        if not 1 <= only <= len(PROBLEMS):\n            print(\"Usage: python test_lab11.py [problem number 1-%d]\" % len(PROBLEMS))\n            sys.exit(2)\n        chosen = [only]\n\n    score = 0\n    for number in chosen:\n        name, cases = PROBLEMS[number - 1]\n        if check(number, name, cases):\n            score += 1\n    print(\"-\" * 40)\n    print(\"Score: %d/%d\" % (score, len(chosen)))\n\n\nif __name__ == \"__main__\":\n    main()\n",
   "notebook": false
  },
  "lab12": {
   "id": "lab12",
   "title": "Lab 12 — Trees",
   "intro": "<p><b>Goal:<\/b> solve a problem on a whole tree by asking the left side and the right side.<\/p>\n<p>Like the other labs, you will <b>not<\/b> use <code>input()<\/code>. Each problem is a <b>function<\/b>: it gets its values from its <b>parameters<\/b> and gives the answer back with <b><code>return<\/code><\/b>. A test file calls your functions and checks the answers.<\/p>\n<blockquote><p>Before this lab: the Python guide pages of Module 12 (the words, nodes, traversals).<\/p><\/blockquote>\n<blockquote><p>This is <b>Lab 12 on this website<\/b>. It is not the course's Lab 9 notebook, where you build trees and write the three traversals. You still do those.<\/p><\/blockquote>\n<h2>The nodes in this lab<\/h2>\n<p>Every file has the class <code>Node<\/code> at the top. Do not change it.<\/p>\n<pre><code class=\"lang-python\">class Node:\n    def __init__(self, value, left=None, right=None):\n        self.value = value\n        self.left = left\n        self.right = right<\/code><\/pre>\n<ul><li>Your function gets <code>root<\/code>: the <b>top node<\/b> of the tree. An empty tree is <code>None<\/code>.<\/li><li>In the tables, <code>TREE(...)<\/code> shows the values <b>level by level<\/b>, from left to right. <code>None<\/code> means: no node here.<\/li><\/ul>\n<pre><code>TREE(5, 3, 8, None, 4)          5\n                              /   \\\n                             3     8\n                              \\\n                               4<\/code><\/pre>\n<p>The 3 has no left child, so there is a <code>None<\/code> for it. The 4 is its right child.<\/p>\n<ul><li>A <code>None<\/code> has no children, so nothing is written for them. In <code>TREE(1, None, 2, None, 3)<\/code> the last two values belong to the 2: no left child, and 3 is its right child.<\/li><li><code>TREE(...)<\/code> is a picture. You cannot type it in Python. To try your function yourself, build the nodes by hand: <code>root = Node(5, Node(3, None, Node(4)), Node(8))<\/code>.<\/li><\/ul>\n<h2>How to work<\/h2>\n<p>Each problem has its own file: <code>lab12_p1.py<\/code> for problem 1, <code>lab12_p2.py<\/code> for problem 2, and so on.<\/p>\n<ol><li>Open a problem on the website and press <b>Download lab12_pN.py<\/b>. Open it in IDLE or VS Code.<\/li><li>Do the example by hand first. Draw the tree. Write next to every node what your function gives back for it.<\/li><li>Write the Python. Keep the file name.<\/li><li><p>Run the tests. <b>On the website:<\/b> on the same problem page, press <b>Upload<\/b> and choose your file. The tests run by themselves. <b>On your computer:<\/b> put your files in the same folder as <code>test_lab12.py<\/code>, then run:<\/p>\n<pre><code>python test_lab12.py        # all problems you have files for\npython test_lab12.py 4      # only problem 4<\/code><\/pre><\/li><li>Read every <code>FAIL<\/code> line. It shows the call, the expected answer and your answer. Fix your file and upload it again.<\/li><\/ol>\n<h3>Rules<\/h3>\n<ul><li>No <code>input()<\/code>. No <code>print()<\/code> for the answer — use <code>return<\/code>.<\/li><li>Recursion is the easy way here: ask the left side, ask the right side, then put the two answers together.<\/li><li>Always start with the question: is this node <code>None<\/code>?<\/li><li>Keep the function names exactly as written.<\/li><li>Do not edit <code>test_lab12.py<\/code>.<\/li><\/ul>\n<h3>What to submit<\/h3>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Problem<\/th><th>Submit<\/th><\/tr><\/thead><tbody><tr><td>1–6<\/td><td><code>lab12_p1.py<\/code> … <code>lab12_p6.py<\/code>, uploaded on each problem page<\/td><\/tr><tr><td>7–8 (optional)<\/td><td>only if you want more practice<\/td><\/tr><\/tbody><\/table><\/div>",
   "problems": [
    {
     "num": 1,
     "title": "Count the Leaves",
     "when": "",
     "stars": 1.5,
     "speed": false,
     "ta": false,
     "fn": "count_leaves",
     "params": [
      "root"
     ],
     "html": "<p>A <b>leaf<\/b> is a node without children. Return how many leaves the tree has. An empty tree has 0.<\/p>\n<pre><code class=\"lang-python\">def count_leaves(root):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>count_leaves(TREE(5, 3, 8))<\/code><\/td><td><code>2<\/code><\/td><\/tr><tr><td><code>count_leaves(TREE(5, 3, 8, None, 4))<\/code><\/td><td><code>2<\/code><\/td><\/tr><tr><td><code>count_leaves(TREE(7))<\/code><\/td><td><code>1<\/code><\/td><\/tr><tr><td><code>count_leaves(TREE())<\/code><\/td><td><code>0<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<p>In the second example the leaves are 4 and 8. The 3 is not a leaf, because it has a child.<\/p>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Ask three questions. What is the answer for an empty tree? What is the answer for a leaf? And if the node is not a leaf, whom can you ask?<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>Write three cases: no node, a leaf, any other node. How do you see that a node is a leaf? Look at its two children. For each case, say the answer in your own words before you write it.<\/p>\n<\/details>\n<details><summary>Hint 3 — watch out<\/summary>\n<p>A node that is not a leaf does not count itself. So do not add <code>1 +<\/code> for a node that is not a leaf. That is the difference to counting all nodes.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "TREE(5, 3, 8)"
       ],
       "expect": "2"
      },
      {
       "args": [
        "TREE(5, 3, 8, None, 4)"
       ],
       "expect": "2"
      },
      {
       "args": [
        "TREE(7)"
       ],
       "expect": "1"
      },
      {
       "args": [
        "TREE()"
       ],
       "expect": "0"
      },
      {
       "args": [
        "TREE(1, 2, 3, 4, 5, 6, 7)"
       ],
       "expect": "4"
      },
      {
       "args": [
        "TREE(1, None, 2, None, 3)"
       ],
       "expect": "1"
      },
      {
       "args": [
        "TREE(1, 2)"
       ],
       "expect": "1"
      }
     ]
    },
    {
     "num": 2,
     "title": "The Biggest Value in a Tree",
     "when": "",
     "stars": 2.0,
     "speed": false,
     "ta": false,
     "fn": "biggest",
     "params": [
      "root"
     ],
     "html": "<p>Return the biggest value in the tree. The tree has <b>at least one<\/b> node. The numbers can be negative, and they are not in any order.<\/p>\n<pre><code class=\"lang-python\">def biggest(root):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>biggest(TREE(5, 3, 8))<\/code><\/td><td><code>8<\/code><\/td><\/tr><tr><td><code>biggest(TREE(-5, -9, -7))<\/code><\/td><td><code>-5<\/code><\/td><\/tr><tr><td><code>biggest(TREE(4))<\/code><\/td><td><code>4<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>The biggest value of the whole tree is one of three numbers. Which three?<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<ol><li>Start with your own value as the best so far.<\/li><li>Is there a left side? Ask for its biggest value. Is it bigger than your best? Remember it.<\/li><li>Do the same with the right side.<\/li><li>Return the best.<\/li><\/ol>\n<\/details>\n<details><summary>Hint 3 — watch out<\/summary>\n<p>An empty side has no biggest value. If you return 0 for it, <code>TREE(-5, -9, -7)<\/code> gives 0, and that is wrong. So only ask a side that is not <code>None<\/code>.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "TREE(5, 3, 8)"
       ],
       "expect": "8"
      },
      {
       "args": [
        "TREE(-5, -9, -7)"
       ],
       "expect": "-5"
      },
      {
       "args": [
        "TREE(4)"
       ],
       "expect": "4"
      },
      {
       "args": [
        "TREE(1, 2, 3, 4, 9, 6, 7)"
       ],
       "expect": "9"
      },
      {
       "args": [
        "TREE(1, None, 2, None, 3)"
       ],
       "expect": "3"
      },
      {
       "args": [
        "TREE(-1, -2)"
       ],
       "expect": "-1"
      },
      {
       "args": [
        "TREE(3, 3, 3)"
       ],
       "expect": "3"
      }
     ]
    },
    {
     "num": 3,
     "title": "Is It in There?",
     "when": "",
     "stars": 2.0,
     "speed": false,
     "ta": false,
     "fn": "contains",
     "params": [
      "root",
      "target"
     ],
     "html": "<p>Return <code>True<\/code> if one of the nodes has the value <code>target<\/code>, else <code>False<\/code>. The values are <b>not<\/b> in any order, so you have to look on both sides.<\/p>\n<pre><code class=\"lang-python\">def contains(root, target):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>contains(TREE(5, 3, 8, None, 4), 4)<\/code><\/td><td><code>True<\/code><\/td><\/tr><tr><td><code>contains(TREE(5, 3, 8), 7)<\/code><\/td><td><code>False<\/code><\/td><\/tr><tr><td><code>contains(TREE(), 1)<\/code><\/td><td><code>False<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>For an empty tree the answer is clear. For a node: when can you say <code>True<\/code> at once? If not, whom do you ask?<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>In two cases you know the answer at once. Which two? In every other case you must ask the smaller trees. How many of them? And when is the answer of the whole tree <code>True<\/code>?<\/p>\n<\/details>\n<details><summary>Hint 3 — watch out<\/summary>\n<p>Do not write <code>return contains(root.left, target)<\/code> alone: then nobody ever looks at the right side. <code>a or b<\/code> is <code>True<\/code> when one of them is <code>True<\/code>.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "TREE(5, 3, 8, None, 4)",
        "4"
       ],
       "expect": "True"
      },
      {
       "args": [
        "TREE(5, 3, 8)",
        "7"
       ],
       "expect": "False"
      },
      {
       "args": [
        "TREE()",
        "1"
       ],
       "expect": "False"
      },
      {
       "args": [
        "TREE(1, 2, 3, 4, 5, 6, 7)",
        "7"
       ],
       "expect": "True"
      },
      {
       "args": [
        "TREE(1, 2, 3, 4, 5, 6, 7)",
        "1"
       ],
       "expect": "True"
      },
      {
       "args": [
        "TREE(9, 1, 9)",
        "0"
       ],
       "expect": "False"
      },
      {
       "args": [
        "TREE(1, None, 2, None, 3)",
        "3"
       ],
       "expect": "True"
      }
     ]
    },
    {
     "num": 4,
     "title": "How Many Levels?",
     "when": "",
     "stars": 2.0,
     "speed": false,
     "ta": false,
     "fn": "levels",
     "params": [
      "root"
     ],
     "html": "<p>Return how many <b>levels<\/b> the tree has. An empty tree has 0 levels, and a tree with only a root has 1.<\/p>\n<pre><code class=\"lang-python\">def levels(root):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>levels(TREE(5, 3, 8))<\/code><\/td><td><code>2<\/code><\/td><\/tr><tr><td><code>levels(TREE(5, 3, 8, None, 4))<\/code><\/td><td><code>3<\/code><\/td><\/tr><tr><td><code>levels(TREE(1))<\/code><\/td><td><code>1<\/code><\/td><\/tr><tr><td><code>levels(TREE())<\/code><\/td><td><code>0<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>You stand at the root. The left side says \"I have 2 levels\", the right side says \"I have 1\". How many does the whole tree have?<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<ol><li>Empty tree: 0.<\/li><li>Ask both sides for their levels.<\/li><li>The <b>bigger<\/b> answer counts. Add 1 for your own level.<\/li><\/ol>\n<\/details>\n<details><summary>Hint 3 — watch out<\/summary>\n<p>Do not add the two answers: that would count nodes, not levels. <code>max(a, b)<\/code> gives the bigger one of two numbers.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "TREE(5, 3, 8)"
       ],
       "expect": "2"
      },
      {
       "args": [
        "TREE(5, 3, 8, None, 4)"
       ],
       "expect": "3"
      },
      {
       "args": [
        "TREE(1)"
       ],
       "expect": "1"
      },
      {
       "args": [
        "TREE()"
       ],
       "expect": "0"
      },
      {
       "args": [
        "TREE(1, None, 2, None, 3, None, 4)"
       ],
       "expect": "4"
      },
      {
       "args": [
        "TREE(1, 2, 3, 4, 5, 6, 7)"
       ],
       "expect": "3"
      },
      {
       "args": [
        "TREE(1, 2, 3, None, None, 4, None, 5)"
       ],
       "expect": "4"
      }
     ]
    },
    {
     "num": 5,
     "title": "Twins",
     "when": "",
     "stars": 2.5,
     "speed": false,
     "ta": false,
     "fn": "same_tree",
     "params": [
      "first",
      "second"
     ],
     "html": "<p>Return <code>True<\/code> if the two trees are the same: the same shape, and the same value in every place.<\/p>\n<pre><code class=\"lang-python\">def same_tree(first, second):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>same_tree(TREE(1, 2, 3), TREE(1, 2, 3))<\/code><\/td><td><code>True<\/code><\/td><\/tr><tr><td><code>same_tree(TREE(1, 2), TREE(1, None, 2))<\/code><\/td><td><code>False<\/code><\/td><\/tr><tr><td><code>same_tree(TREE(1, 2, 3), TREE(1, 3, 2))<\/code><\/td><td><code>False<\/code><\/td><\/tr><tr><td><code>same_tree(TREE(), TREE())<\/code><\/td><td><code>True<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<p>In the second example the 2 is once a left child and once a right child. This is not the same tree.<\/p>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Walk through both trees at the same time, with one finger on each. At every place you compare the two fingers. What can be under them? Two nodes, one node, or nothing.<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>First deal with the missing nodes. What do you return if <b>both<\/b> are missing? What if only <b>one<\/b> is missing? Only then compare the two values. If they are equal, you are not finished: which two pairs of smaller trees must you still check?<\/p>\n<\/details>\n<details><summary>Hint 3 — watch out<\/summary>\n<p>Ask about <code>None<\/code> first. If you compare the values first, <code>None.value<\/code> crashes. After the case \"both are missing\", <code>first is None or second is None<\/code> means that exactly one is missing.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "TREE(1, 2, 3)",
        "TREE(1, 2, 3)"
       ],
       "expect": "True"
      },
      {
       "args": [
        "TREE(1, 2)",
        "TREE(1, None, 2)"
       ],
       "expect": "False"
      },
      {
       "args": [
        "TREE(1, 2, 3)",
        "TREE(1, 3, 2)"
       ],
       "expect": "False"
      },
      {
       "args": [
        "TREE()",
        "TREE()"
       ],
       "expect": "True"
      },
      {
       "args": [
        "TREE(1, 1)",
        "TREE(1, None, 1)"
       ],
       "expect": "False"
      },
      {
       "args": [
        "TREE()",
        "TREE(1)"
       ],
       "expect": "False"
      },
      {
       "args": [
        "TREE(1, 2, 3, 4)",
        "TREE(1, 2, 3, 5)"
       ],
       "expect": "False"
      },
      {
       "args": [
        "TREE(1, 2, 3, None, 4)",
        "TREE(1, 2, 3, None, 4)"
       ],
       "expect": "True"
      },
      {
       "args": [
        "TREE(1, 2, 3, 4)",
        "TREE(1, 2, 3)"
       ],
       "expect": "False"
      }
     ]
    },
    {
     "num": 6,
     "title": "Sum on Every Level",
     "when": "",
     "stars": 3.0,
     "speed": false,
     "ta": false,
     "fn": "level_sums",
     "params": [
      "root"
     ],
     "html": "<p>Return a list with the sum of the values on every level, from the top to the bottom. An empty tree gives <code>[]<\/code>.<\/p>\n<pre><code class=\"lang-python\">def level_sums(root):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>level_sums(TREE(5, 3, 8, None, 4))<\/code><\/td><td><code>[5, 11, 4]<\/code><\/td><\/tr><tr><td><code>level_sums(TREE(1))<\/code><\/td><td><code>[1]<\/code><\/td><\/tr><tr><td><code>level_sums(TREE())<\/code><\/td><td><code>[]<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Which walk visits a tree level by level? Look at the last try box of the guide page \"Level by level\". At the start of every round, what is in the queue?<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>Use the loop in a loop from the guide. The outer loop does one level in every round. Before the inner loop, start a sum at 0. In the inner loop, add the value of every node you take out. After the inner loop, write the sum into the answer.<\/p>\n<\/details>\n<details><summary>Hint 3 — watch out<\/summary>\n<p><code>for i in range(len(line))<\/code> works, even if the queue grows in the loop: Python calculates <code>len(line)<\/code> only once, at the start. That is exactly one level.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "TREE(5, 3, 8, None, 4)"
       ],
       "expect": "[5, 11, 4]"
      },
      {
       "args": [
        "TREE(1)"
       ],
       "expect": "[1]"
      },
      {
       "args": [
        "TREE()"
       ],
       "expect": "[]"
      },
      {
       "args": [
        "TREE(1, 2, 3, 4, 5, 6, 7)"
       ],
       "expect": "[1, 5, 22]"
      },
      {
       "args": [
        "TREE(1, None, 2, None, 3)"
       ],
       "expect": "[1, 2, 3]"
      },
      {
       "args": [
        "TREE(0, -1, 1)"
       ],
       "expect": "[0, 0]"
      }
     ]
    },
    {
     "num": 7,
     "title": "In the Mirror",
     "when": "optional",
     "stars": 2.5,
     "speed": false,
     "ta": false,
     "fn": "mirror",
     "params": [
      "root"
     ],
     "html": "<p>Turn the tree around like in a mirror: at <b>every<\/b> node, the left side and the right side change places. Return the root.<\/p>\n<pre><code class=\"lang-python\">def mirror(root):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>mirror(TREE(5, 3, 8))<\/code><\/td><td><code>TREE(5, 8, 3)<\/code><\/td><\/tr><tr><td><code>mirror(TREE(1, 2, None, 3))<\/code><\/td><td><code>TREE(1, None, 2, None, 3)<\/code><\/td><\/tr><tr><td><code>mirror(TREE())<\/code><\/td><td><code>TREE()<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>At one node it is a swap, like in Module 8. And what must happen inside the two sides?<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<ol><li>Empty tree: return <code>None<\/code>.<\/li><li>Swap the left and the right child.<\/li><li>Turn around the left side, and turn around the right side.<\/li><li>Return the root.<\/li><\/ol>\n<\/details>",
     "cases": [
      {
       "args": [
        "TREE(5, 3, 8)"
       ],
       "expect": "TREE(5, 8, 3)"
      },
      {
       "args": [
        "TREE(1, 2, None, 3)"
       ],
       "expect": "TREE(1, None, 2, None, 3)"
      },
      {
       "args": [
        "TREE()"
       ],
       "expect": "TREE()"
      },
      {
       "args": [
        "TREE(1)"
       ],
       "expect": "TREE(1)"
      },
      {
       "args": [
        "TREE(1, 2, 3, 4, 5, 6, 7)"
       ],
       "expect": "TREE(1, 3, 2, 7, 6, 5, 4)"
      }
     ]
    },
    {
     "num": 8,
     "title": "A Way with This Sum",
     "when": "optional",
     "stars": 3.0,
     "speed": false,
     "ta": false,
     "fn": "has_path",
     "params": [
      "root",
      "target"
     ],
     "html": "<p>Walk from the root down to a <b>leaf<\/b> and add all values on the way. Is there a way with the sum <code>target<\/code>? Return <code>True<\/code> or <code>False<\/code>. An empty tree has no way.<\/p>\n<pre><code class=\"lang-python\">def has_path(root, target):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>has_path(TREE(5, 3, 8, None, 4), 12)<\/code><\/td><td><code>True<\/code><\/td><\/tr><tr><td><code>has_path(TREE(5, 3, 8, None, 4), 8)<\/code><\/td><td><code>False<\/code><\/td><\/tr><tr><td><code>has_path(TREE(), 0)<\/code><\/td><td><code>False<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<p>5 + 3 + 4 = 12. But 5 + 3 = 8 is not a way to a leaf: the 3 has a child.<\/p>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Do not add on the way down. <b>Take away:<\/b> you need 12, and the root gives you 5. How much must the rest of the way give?<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<ol><li>Empty: <code>False<\/code>.<\/li><li>A leaf: is its value exactly what is still missing?<\/li><li>Otherwise: ask the left side <b>or<\/b> the right side for the rest, <code>target - root.value<\/code>.<\/li><\/ol>\n<\/details>",
     "cases": [
      {
       "args": [
        "TREE(5, 3, 8, None, 4)",
        "12"
       ],
       "expect": "True"
      },
      {
       "args": [
        "TREE(5, 3, 8, None, 4)",
        "8"
       ],
       "expect": "False"
      },
      {
       "args": [
        "TREE()",
        "0"
       ],
       "expect": "False"
      },
      {
       "args": [
        "TREE(5, 3, 8, None, 4)",
        "13"
       ],
       "expect": "True"
      },
      {
       "args": [
        "TREE(1, 2)",
        "1"
       ],
       "expect": "False"
      },
      {
       "args": [
        "TREE(-2, None, -3)",
        "-5"
       ],
       "expect": "True"
      },
      {
       "args": [
        "TREE(7)",
        "7"
       ],
       "expect": "True"
      }
     ]
    }
   ],
   "starters": {
    "1": "\"\"\"\nLab 12, Problem 1 - Count the Leaves\n\nWrite the body of the function below. Save this file as lab12_p1.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab12.py 1\n\"\"\"\n\n\nclass Node:\n    \"\"\"One node: a value and up to two children. Do not change this class.\"\"\"\n\n    def __init__(self, value, left=None, right=None):\n        self.value = value\n        self.left = left\n        self.right = right\n\n\ndef count_leaves(root):\n    \"\"\"Return how many nodes have no children.\n\n    count_leaves(TREE(5, 3, 8)) -> 2\n    \"\"\"\n",
    "2": "\"\"\"\nLab 12, Problem 2 - The Biggest Value in a Tree\n\nWrite the body of the function below. Save this file as lab12_p2.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab12.py 2\n\"\"\"\n\n\nclass Node:\n    \"\"\"One node: a value and up to two children. Do not change this class.\"\"\"\n\n    def __init__(self, value, left=None, right=None):\n        self.value = value\n        self.left = left\n        self.right = right\n\n\ndef biggest(root):\n    \"\"\"Return the biggest value. The tree has at least one node.\n\n    biggest(TREE(5, 3, 8)) -> 8\n    \"\"\"\n",
    "3": "\"\"\"\nLab 12, Problem 3 - Is It in There?\n\nWrite the body of the function below. Save this file as lab12_p3.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab12.py 3\n\"\"\"\n\n\nclass Node:\n    \"\"\"One node: a value and up to two children. Do not change this class.\"\"\"\n\n    def __init__(self, value, left=None, right=None):\n        self.value = value\n        self.left = left\n        self.right = right\n\n\ndef contains(root, target):\n    \"\"\"Return True if target is in the tree.\n\n    contains(TREE(5, 3, 8, None, 4), 4) -> True\n    \"\"\"\n",
    "4": "\"\"\"\nLab 12, Problem 4 - How Many Levels?\n\nWrite the body of the function below. Save this file as lab12_p4.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab12.py 4\n\"\"\"\n\n\nclass Node:\n    \"\"\"One node: a value and up to two children. Do not change this class.\"\"\"\n\n    def __init__(self, value, left=None, right=None):\n        self.value = value\n        self.left = left\n        self.right = right\n\n\ndef levels(root):\n    \"\"\"Return the number of levels.\n\n    levels(TREE(5, 3, 8)) -> 2\n    \"\"\"\n",
    "5": "\"\"\"\nLab 12, Problem 5 - Twins\n\nWrite the body of the function below. Save this file as lab12_p5.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab12.py 5\n\"\"\"\n\n\nclass Node:\n    \"\"\"One node: a value and up to two children. Do not change this class.\"\"\"\n\n    def __init__(self, value, left=None, right=None):\n        self.value = value\n        self.left = left\n        self.right = right\n\n\ndef same_tree(first, second):\n    \"\"\"Return True if both trees have the same shape and values.\n\n    same_tree(TREE(1, 2, 3), TREE(1, 2, 3)) -> True\n    \"\"\"\n",
    "6": "\"\"\"\nLab 12, Problem 6 - Sum on Every Level\n\nWrite the body of the function below. Save this file as lab12_p6.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab12.py 6\n\"\"\"\n\n\nclass Node:\n    \"\"\"One node: a value and up to two children. Do not change this class.\"\"\"\n\n    def __init__(self, value, left=None, right=None):\n        self.value = value\n        self.left = left\n        self.right = right\n\n\ndef level_sums(root):\n    \"\"\"Return the sum of every level, from top to bottom.\n\n    level_sums(TREE(5, 3, 8, None, 4)) -> [5, 11, 4]\n    \"\"\"\n",
    "7": "\"\"\"\nLab 12, Problem 7 - In the Mirror\n\nWrite the body of the function below. Save this file as lab12_p7.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab12.py 7\n\"\"\"\n\n\nclass Node:\n    \"\"\"One node: a value and up to two children. Do not change this class.\"\"\"\n\n    def __init__(self, value, left=None, right=None):\n        self.value = value\n        self.left = left\n        self.right = right\n\n\ndef mirror(root):\n    \"\"\"Swap left and right at every node. Return the root.\n\n    mirror(TREE(5, 3, 8)) -> TREE(5, 8, 3)\n    \"\"\"\n",
    "8": "\"\"\"\nLab 12, Problem 8 - A Way with This Sum\n\nWrite the body of the function below. Save this file as lab12_p8.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab12.py 8\n\"\"\"\n\n\nclass Node:\n    \"\"\"One node: a value and up to two children. Do not change this class.\"\"\"\n\n    def __init__(self, value, left=None, right=None):\n        self.value = value\n        self.left = left\n        self.right = right\n\n\ndef has_path(root, target):\n    \"\"\"Return True if a way from the root to a leaf has this sum.\n\n    has_path(TREE(5, 3, 8, None, 4), 12) -> True\n    \"\"\"\n"
   },
   "test": "\"\"\"\nTests for Lab 12. Do not edit this file.\n\nEach problem has its own file: lab12_p1.py ... lab12_p8.py.\nKeep them in the same folder as this file.\n\nRun all problems:      python test_lab12.py\nRun one problem only:  python test_lab12.py 3\n\"\"\"\n\nimport copy\nimport importlib\nimport math\nimport sys\nimport traceback\n\n\n# (function name, list of (arguments, expected return value))\n\n\nclass TREE:\n    \"\"\"Values that the test turns into tree nodes, made with YOUR Node class.\n\n    The values stand level by level, from left to right. None = there is no node.\n    \"\"\"\n\n    def __init__(self, *values):\n        self.values = list(values)\n\n    def __repr__(self):\n        return \"TREE(%s)\" % \", \".join(repr(v) for v in self.values)\n\n    def build(self, module):\n        if not self.values:\n            return None\n        root = module.Node(self.values[0])\n        line, rest = [root], self.values[1:]\n        while rest:\n            node = line.pop(0)\n            for side in (\"left\", \"right\"):\n                value = rest.pop(0) if rest else None\n                if value is not None:\n                    child = module.Node(value)\n                    setattr(node, side, child)\n                    line.append(child)\n        return root\n\n\ndef flat(got):\n    \"\"\"Read tree nodes back into a TREE. Anything else comes back as it is.\"\"\"\n    if not (hasattr(got, \"left\") and hasattr(got, \"right\")):\n        return TREE() if got is None else got\n    values, line = [], [got]\n    while line:\n        node = line.pop(0)\n        values.append(None if node is None else node.value)\n        if len(values) > 1000:\n            return \"a tree that never ends (a node is its own child)\"\n        if node is not None:\n            line += [node.left, node.right]\n    while values and values[-1] is None:\n        values.pop()\n    return TREE(*values)\n\n\nPROBLEMS = [\n    (\"count_leaves\", [\n        ((TREE(5, 3, 8),), 2),\n        ((TREE(5, 3, 8, None, 4),), 2),\n        ((TREE(7),), 1),\n        ((TREE(),), 0),\n        ((TREE(1, 2, 3, 4, 5, 6, 7),), 4),\n        ((TREE(1, None, 2, None, 3),), 1),\n        ((TREE(1, 2),), 1),\n    ]),\n    (\"biggest\", [\n        ((TREE(5, 3, 8),), 8),\n        ((TREE(-5, -9, -7),), -5),\n        ((TREE(4),), 4),\n        ((TREE(1, 2, 3, 4, 9, 6, 7),), 9),\n        ((TREE(1, None, 2, None, 3),), 3),\n        ((TREE(-1, -2),), -1),\n        ((TREE(3, 3, 3),), 3),\n    ]),\n    (\"contains\", [\n        ((TREE(5, 3, 8, None, 4), 4,), True),\n        ((TREE(5, 3, 8), 7,), False),\n        ((TREE(), 1,), False),\n        ((TREE(1, 2, 3, 4, 5, 6, 7), 7,), True),\n        ((TREE(1, 2, 3, 4, 5, 6, 7), 1,), True),\n        ((TREE(9, 1, 9), 0,), False),\n        ((TREE(1, None, 2, None, 3), 3,), True),\n    ]),\n    (\"levels\", [\n        ((TREE(5, 3, 8),), 2),\n        ((TREE(5, 3, 8, None, 4),), 3),\n        ((TREE(1),), 1),\n        ((TREE(),), 0),\n        ((TREE(1, None, 2, None, 3, None, 4),), 4),\n        ((TREE(1, 2, 3, 4, 5, 6, 7),), 3),\n        ((TREE(1, 2, 3, None, None, 4, None, 5),), 4),\n    ]),\n    (\"same_tree\", [\n        ((TREE(1, 2, 3), TREE(1, 2, 3),), True),\n        ((TREE(1, 2), TREE(1, None, 2),), False),\n        ((TREE(1, 2, 3), TREE(1, 3, 2),), False),\n        ((TREE(), TREE(),), True),\n        ((TREE(1, 1), TREE(1, None, 1),), False),\n        ((TREE(), TREE(1),), False),\n        ((TREE(1, 2, 3, 4), TREE(1, 2, 3, 5),), False),\n        ((TREE(1, 2, 3, None, 4), TREE(1, 2, 3, None, 4),), True),\n        ((TREE(1, 2, 3, 4), TREE(1, 2, 3),), False),\n    ]),\n    (\"level_sums\", [\n        ((TREE(5, 3, 8, None, 4),), [5, 11, 4]),\n        ((TREE(1),), [1]),\n        ((TREE(),), []),\n        ((TREE(1, 2, 3, 4, 5, 6, 7),), [1, 5, 22]),\n        ((TREE(1, None, 2, None, 3),), [1, 2, 3]),\n        ((TREE(0, -1, 1),), [0, 0]),\n    ]),\n    (\"mirror\", [\n        ((TREE(5, 3, 8),), TREE(5, 8, 3)),\n        ((TREE(1, 2, None, 3),), TREE(1, None, 2, None, 3)),\n        ((TREE(),), TREE()),\n        ((TREE(1),), TREE(1)),\n        ((TREE(1, 2, 3, 4, 5, 6, 7),), TREE(1, 3, 2, 7, 6, 5, 4)),\n    ]),\n    (\"has_path\", [\n        ((TREE(5, 3, 8, None, 4), 12,), True),\n        ((TREE(5, 3, 8, None, 4), 8,), False),\n        ((TREE(), 0,), False),\n        ((TREE(5, 3, 8, None, 4), 13,), True),\n        ((TREE(1, 2), 1,), False),\n        ((TREE(-2, None, -3), -5,), True),\n        ((TREE(7), 7,), True),\n    ]),\n]\n\n\n\ndef same(expected, got):\n    \"\"\"True if `got` is an acceptable answer for `expected`.\"\"\"\n    if isinstance(expected, TREE):\n        got = flat(got)\n        return isinstance(got, TREE) and got.values == expected.values\n    if expected is None:\n        return got is None\n    if isinstance(expected, bool):\n        return isinstance(got, bool) and got == expected\n    if isinstance(expected, str):\n        return isinstance(got, str) and got == expected\n    if isinstance(expected, (list, tuple)):\n        return (type(got) is type(expected) and len(got) == len(expected)\n                and all(same(e, g) for e, g in zip(expected, got)))\n    if isinstance(expected, dict):\n        return (isinstance(got, dict) and set(got) == set(expected)\n                and all(same(expected[k], got[k]) for k in expected))\n    if isinstance(expected, int) and isinstance(got, float):\n        return False\n    if isinstance(got, (bool, str, list, tuple, dict)) or got is None:\n        return False\n    if isinstance(got, (int, float)):\n        return math.isclose(got, expected, rel_tol=1e-9, abs_tol=1e-9)\n    return False\n\n\ndef call_text(name, args):\n    return \"%s(%s)\" % (name, \", \".join(repr(a) for a in args))\n\n\ndef load(number):\n    \"\"\"Import lab12_pN.py. Returns (module, None), or (None, reason).\n\n    reason is None when the file does not exist (the student has not written it yet).\n    A problem with a broken file does not stop the other problems.\n    \"\"\"\n    module_name = \"lab12_p%d\" % number\n    sys.modules.pop(module_name, None)\n    try:\n        return importlib.import_module(module_name), None\n    except ModuleNotFoundError as error:\n        if error.name == module_name:\n            return None, None\n        return None, \"%s: %s\" % (type(error).__name__, error)\n    except Exception as error:  # a syntax error, or a crash while the file loads\n        line = \"\"\n        if not isinstance(error, SyntaxError):\n            frames = [f for f in traceback.extract_tb(error.__traceback__)\n                      if f.filename.endswith(module_name + \".py\")]\n            if frames:\n                line = \" (%s.py, line %d)\" % (module_name, frames[-1].lineno)\n        return None, \"%s: %s%s\" % (type(error).__name__, error, line)\n\n\ndef check(number, name, cases):\n    title = \"Problem %d: %s\" % (number, name)\n    module, problem = load(number)\n    if module is None and problem is None:\n        print(\"%-24s NO FILE  (lab12_p%d.py not found in this folder)\" % (title, number))\n        return False\n    if module is None:\n        print(\"%-24s FAIL     (could not load lab12_p%d.py)\" % (title, number))\n        print(\"    \" + problem)\n        return False\n    func = getattr(module, name, None)\n    if func is None:\n        print(\"%-24s MISSING  (no function named %s in lab12_p%d.py)\" % (title, name, number))\n        return False\n\n    if not hasattr(module, \"Node\"):\n        print(\"%-24s FAIL     (keep the class Node of the starter file in lab12_p%d.py)\" % (title, number))\n        return False\n\n    failures = []\n    all_none = True\n    starts = []  # how many failures there were before each case (to know which cases failed)\n    for args, expected in cases:\n        starts.append(len(failures))\n        try:\n            values = [a.build(module) if isinstance(a, TREE) else copy.deepcopy(a) for a in args]\n            got = func(*values)\n        except RecursionError:\n            all_none = False\n            failures.append(\"%s -> your function calls itself again and again and never stops. Which case must stop it?\"\n                            % call_text(name, args))\n            continue\n        except Exception as error:\n            all_none = False\n            failures.append(\"%s -> crashed: %s: %s\"\n                            % (call_text(name, args), type(error).__name__, error))\n            continue\n        if got is not None:\n            all_none = False\n        if not same(expected, got):\n            failures.append(\"%s -> expected %r, got %r\"\n                            % (call_text(name, args), expected, flat(got)))\n\n    starts.append(len(failures))\n    marks = \"\".join(\"x\" if starts[i + 1] > starts[i] else \".\" for i in range(len(cases)))\n    if all_none:\n        print(\"%-24s NOT DONE (returns None - did you forget `return`?)\" % title)\n        return False\n    if failures:\n        print(\"%-24s FAIL     (%d/%d cases pass)\"\n              % (title, len(cases) - len(failures), len(cases)))\n        print(\"    cases: %s  (. = pass, x = wrong)\" % marks)\n        for line in failures:\n            print(\"    \" + line)\n        return False\n    print(\"%-24s PASS     (%d/%d cases)\" % (title, len(cases), len(cases)))\n    return True\n\n\ndef main():\n    chosen = range(1, len(PROBLEMS) + 1)\n    if len(sys.argv) > 1:\n        try:\n            only = int(sys.argv[1])\n        except ValueError:\n            only = 0\n        if not 1 <= only <= len(PROBLEMS):\n            print(\"Usage: python test_lab12.py [problem number 1-%d]\" % len(PROBLEMS))\n            sys.exit(2)\n        chosen = [only]\n\n    score = 0\n    for number in chosen:\n        name, cases = PROBLEMS[number - 1]\n        if check(number, name, cases):\n            score += 1\n    print(\"-\" * 40)\n    print(\"Score: %d/%d\" % (score, len(chosen)))\n\n\nif __name__ == \"__main__\":\n    main()\n",
   "notebook": false
  },
  "lab13": {
   "id": "lab13",
   "title": "Lab 13 — Binary Search Trees",
   "intro": "<p><b>Goal:<\/b> use the order in a binary search tree, so you do not have to look at every node.<\/p>\n<p>Like the other labs, you will <b>not<\/b> use <code>input()<\/code>. Each problem is a <b>function<\/b>: it gets its values from its <b>parameters<\/b> and gives the answer back with <b><code>return<\/code><\/b>. A test file calls your functions and checks the answers.<\/p>\n<blockquote><p>Before this lab: the Python guide pages of Module 13 (search, insert, delete, speed).<\/p><\/blockquote>\n<blockquote><p>This is <b>Lab 13 on this website<\/b>. It is not the course's Lab 10 notebook, where you write insert, search, smallest, biggest and delete. You still do those.<\/p><\/blockquote>\n<h2>The nodes in this lab<\/h2>\n<p>Every file has the class <code>Node<\/code> at the top. Do not change it.<\/p>\n<pre><code class=\"lang-python\">class Node:\n    def __init__(self, value, left=None, right=None):\n        self.value = value\n        self.left = left\n        self.right = right<\/code><\/pre>\n<ul><li>Your function gets <code>root<\/code>: the <b>top node<\/b> of the tree. An empty tree is <code>None<\/code>.<\/li><li>In the tables, <code>TREE(...)<\/code> shows the values <b>level by level<\/b>, from left to right. <code>None<\/code> means: no node here.<\/li><\/ul>\n<pre><code>TREE(5, 3, 8, None, 4)          5\n                              /   \\\n                             3     8\n                              \\\n                               4<\/code><\/pre>\n<p>The 3 has no left child, so there is a <code>None<\/code> for it. The 4 is its right child.<\/p>\n<ul><li>A <code>None<\/code> has no children, so nothing is written for them. In <code>TREE(1, None, 2, None, 3)<\/code> the last two values belong to the 2: no left child, and 3 is its right child.<\/li><li><code>TREE(...)<\/code> is a picture. You cannot type it in Python. To try your function yourself, build the nodes by hand: <code>root = Node(5, Node(3, None, Node(4)), Node(8))<\/code>.<\/li><\/ul>\n<p>In this lab every tree is a <b>binary search tree<\/b> (only in problem 6 you have to check it): everything on the left of a node is smaller, everything on the right is bigger, and every number is there only once.<\/p>\n<h2>How to work<\/h2>\n<p>Each problem has its own file: <code>lab13_p1.py<\/code> for problem 1, <code>lab13_p2.py<\/code> for problem 2, and so on.<\/p>\n<ol><li>Open a problem on the website and press <b>Download lab13_pN.py<\/b>. Open it in IDLE or VS Code.<\/li><li>Do the example by hand first. Draw the tree and cross out every side that you do not need.<\/li><li>Write the Python. Keep the file name.<\/li><li><p>Run the tests. <b>On the website:<\/b> on the same problem page, press <b>Upload<\/b> and choose your file. The tests run by themselves. <b>On your computer:<\/b> put your files in the same folder as <code>test_lab13.py<\/code>, then run:<\/p>\n<pre><code>python test_lab13.py        # all problems you have files for\npython test_lab13.py 4      # only problem 4<\/code><\/pre><\/li><li>Read every <code>FAIL<\/code> line. It shows the call, the expected answer and your answer. Fix your file and upload it again.<\/li><\/ol>\n<h3>Rules<\/h3>\n<ul><li>No <code>input()<\/code>. No <code>print()<\/code> for the answer — use <code>return<\/code>.<\/li><li>Use the order. If you can say \"the answer cannot be on this side\", do not go there.<\/li><li>Always ask first: is this node <code>None<\/code>?<\/li><li>The tests for problems 2 to 5 check it: in one test, a side you do not need has <code>STOP<\/code> in it. If your code uses this node, it stops with an error.<\/li><li>Keep the function names exactly as written.<\/li><li>Do not edit <code>test_lab13.py<\/code>.<\/li><\/ul>\n<h3>What to submit<\/h3>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Problem<\/th><th>Submit<\/th><\/tr><\/thead><tbody><tr><td>1–6<\/td><td><code>lab13_p1.py<\/code> … <code>lab13_p6.py<\/code>, uploaded on each problem page<\/td><\/tr><tr><td>7–8 (optional)<\/td><td>only if you want more practice<\/td><\/tr><\/tbody><\/table><\/div>",
   "problems": [
    {
     "num": 1,
     "title": "The Way Down",
     "when": "",
     "stars": 2.0,
     "speed": false,
     "ta": false,
     "fn": "way_down",
     "params": [
      "root",
      "target"
     ],
     "html": "<p>You search for <code>target<\/code>. Return a list with the values of all nodes you look at, from the root down. If <code>target<\/code> is in the tree, it is the last one in the list. If not, the list ends where the search ends.<\/p>\n<pre><code class=\"lang-python\">def way_down(root, target):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>way_down(TREE(50, 30, 70, 20, 40), 40)<\/code><\/td><td><code>[50, 30, 40]<\/code><\/td><\/tr><tr><td><code>way_down(TREE(50, 30, 70, 20, 40), 60)<\/code><\/td><td><code>[50, 70]<\/code><\/td><\/tr><tr><td><code>way_down(TREE(), 5)<\/code><\/td><td><code>[]<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Play it in the guide picture \"Search\". Write down every yellow node.<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<ol><li>Start at the root, with an empty list.<\/li><li>While you are on a node: write its value into the list.<\/li><li>Is it the target? Stop.<\/li><li>Otherwise go to the left or to the right child.<\/li><\/ol>\n<\/details>\n<details><summary>Hint 3 — watch out<\/summary>\n<p>You never go back up and never look at both sides. So a <code>while<\/code> loop is enough, like the walk in a linked list. The difference: at every node you <b>choose<\/b> one of two arrows.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "TREE(50, 30, 70, 20, 40)",
        "40"
       ],
       "expect": "[50, 30, 40]"
      },
      {
       "args": [
        "TREE(50, 30, 70, 20, 40)",
        "60"
       ],
       "expect": "[50, 70]"
      },
      {
       "args": [
        "TREE()",
        "5"
       ],
       "expect": "[]"
      },
      {
       "args": [
        "TREE(50, 30, 70, 20, 40)",
        "50"
       ],
       "expect": "[50]"
      },
      {
       "args": [
        "TREE(10, None, 20, None, 30)",
        "25"
       ],
       "expect": "[10, 20, 30]"
      },
      {
       "args": [
        "TREE(10, 5, 20, 1, 7, 15, 30)",
        "7"
       ],
       "expect": "[10, 5, 7]"
      }
     ]
    },
    {
     "num": 2,
     "title": "How Many Are Smaller?",
     "when": "",
     "stars": 2.5,
     "speed": false,
     "ta": false,
     "fn": "count_smaller",
     "params": [
      "root",
      "limit"
     ],
     "html": "<p>Return how many numbers in the tree are <b>smaller<\/b> than <code>limit<\/code>.<\/p>\n<pre><code class=\"lang-python\">def count_smaller(root, limit):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>count_smaller(TREE(50, 30, 70, 20, 40), 45)<\/code><\/td><td><code>3<\/code><\/td><\/tr><tr><td><code>count_smaller(TREE(50, 30, 70, 20, 40), 20)<\/code><\/td><td><code>0<\/code><\/td><\/tr><tr><td><code>count_smaller(TREE(), 9)<\/code><\/td><td><code>0<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>You stand on 50 and the limit is 45. Does 50 count? Can anything on its right side count? So where do you go?<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>Make two drawings: the node is smaller than the limit, and the node is not smaller. For each drawing write down: does the node count? Can something on its left side count? Can something on its right side count? Only ask the sides where the answer is yes. And what do you return for an empty tree?<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "TREE(50, 30, 70, 20, 40)",
        "45"
       ],
       "expect": "3"
      },
      {
       "args": [
        "TREE(50, 30, 70, 20, 40)",
        "20"
       ],
       "expect": "0"
      },
      {
       "args": [
        "TREE()",
        "9"
       ],
       "expect": "0"
      },
      {
       "args": [
        "TREE(50, 30, STOP, 20, 40)",
        "45"
       ],
       "expect": "3"
      },
      {
       "args": [
        "TREE(50, 30, 70, 20, 40)",
        "100"
       ],
       "expect": "5"
      },
      {
       "args": [
        "TREE(50, 30, 70, 20, 40)",
        "50"
       ],
       "expect": "3"
      },
      {
       "args": [
        "TREE(10, 5, 20, 1, 7, 15, 30)",
        "16"
       ],
       "expect": "5"
      }
     ]
    },
    {
     "num": 3,
     "title": "Sum Between Two Numbers",
     "when": "",
     "stars": 2.5,
     "speed": false,
     "ta": false,
     "fn": "range_sum",
     "params": [
      "root",
      "low",
      "high"
     ],
     "html": "<p>Return the sum of all numbers from <code>low<\/code> to <code>high<\/code> (both count too). Do not go to a side where nothing can be in this range.<\/p>\n<pre><code class=\"lang-python\">def range_sum(root, low, high):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>range_sum(TREE(50, 30, 70, 20, 40), 30, 50)<\/code><\/td><td><code>120<\/code><\/td><\/tr><tr><td><code>range_sum(TREE(50, 30, 70, 20, 40), 60, 65)<\/code><\/td><td><code>0<\/code><\/td><\/tr><tr><td><code>range_sum(TREE(), 1, 9)<\/code><\/td><td><code>0<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<p>First example: 30 + 40 + 50 = 120.<\/p>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>A node can be too small, too big, or in the range. Draw the three cases. Which side do you need in each case?<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>Write the answer for each of your three drawings: too small, too big, in the range. In which drawing do you add the value? How many sides do you ask in each one? And what is the answer for an empty tree?<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "TREE(50, 30, 70, 20, 40)",
        "30",
        "50"
       ],
       "expect": "120"
      },
      {
       "args": [
        "TREE(50, 30, 70, 20, 40)",
        "60",
        "65"
       ],
       "expect": "0"
      },
      {
       "args": [
        "TREE()",
        "1",
        "9"
       ],
       "expect": "0"
      },
      {
       "args": [
        "TREE(50, 30, STOP, 20, 40)",
        "30",
        "45"
       ],
       "expect": "70"
      },
      {
       "args": [
        "TREE(50, 30, 70, 20, 40)",
        "0",
        "100"
       ],
       "expect": "210"
      },
      {
       "args": [
        "TREE(10, 5, 20, 1, 7, 15, 30)",
        "6",
        "15"
       ],
       "expect": "32"
      },
      {
       "args": [
        "TREE(10, 5, 20, 1, 7, 15, 30)",
        "7",
        "7"
       ],
       "expect": "7"
      }
     ]
    },
    {
     "num": 4,
     "title": "The Next Bigger One",
     "when": "",
     "stars": 3.0,
     "speed": false,
     "ta": false,
     "fn": "next_bigger",
     "params": [
      "root",
      "x"
     ],
     "html": "<p>Return the <b>smallest<\/b> number in the tree that is <b>bigger<\/b> than <code>x<\/code>. If there is none, return <code>None<\/code>. <code>x<\/code> does not have to be in the tree.<\/p>\n<pre><code class=\"lang-python\">def next_bigger(root, x):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>next_bigger(TREE(50, 30, 70, 20, 40), 30)<\/code><\/td><td><code>40<\/code><\/td><\/tr><tr><td><code>next_bigger(TREE(50, 30, 70, 20, 40), 41)<\/code><\/td><td><code>50<\/code><\/td><\/tr><tr><td><code>next_bigger(TREE(50, 30, 70, 20, 40), 70)<\/code><\/td><td><code>None<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Walk down and remember the best number so far. You stand on 50 and x is 41. 50 is bigger than 41, so it is a good one. Could there be a better one? On which side?<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<ol><li>Start with no best number (<code>None<\/code>).<\/li><li><p>While you are on a node:<\/p>\n<ul><li>Its value is bigger than x: it is better than the old best. Remember it. A better one can only be on the <b>left<\/b>.<\/li><li>If not: the node and its left side are too small. Go to the <b>right<\/b>.<\/li><\/ul><\/li><li>Return the best.<\/li><\/ol>\n<\/details>\n<details><summary>Hint 3 — watch out<\/summary>\n<p>Why is every new one better than the old one? After 50 you go to the left side of 50. There everything is smaller than 50. So the next good number is closer to x.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "TREE(50, 30, 70, 20, 40)",
        "30"
       ],
       "expect": "40"
      },
      {
       "args": [
        "TREE(50, 30, 70, 20, 40)",
        "41"
       ],
       "expect": "50"
      },
      {
       "args": [
        "TREE(50, 30, 70, 20, 40)",
        "70"
       ],
       "expect": "None"
      },
      {
       "args": [
        "TREE(50, 30, STOP, 20, 40)",
        "30"
       ],
       "expect": "40"
      },
      {
       "args": [
        "TREE(50, 30, 70, 20, 40)",
        "50"
       ],
       "expect": "70"
      },
      {
       "args": [
        "TREE(50, 30, 70, 20, 40)",
        "0"
       ],
       "expect": "20"
      },
      {
       "args": [
        "TREE()",
        "1"
       ],
       "expect": "None"
      },
      {
       "args": [
        "TREE(10, 5, 20, 1, 7, 15, 30)",
        "10"
       ],
       "expect": "15"
      },
      {
       "args": [
        "TREE(10, 5, 20, 1, 7, 15, 30)",
        "7"
       ],
       "expect": "10"
      }
     ]
    },
    {
     "num": 5,
     "title": "The Closest Number",
     "when": "",
     "stars": 3.0,
     "speed": false,
     "ta": false,
     "fn": "closest",
     "params": [
      "root",
      "x"
     ],
     "html": "<p>Return the number in the tree that is closest to <code>x<\/code>. If two numbers are equally close, return the <b>smaller<\/b> one. The tree has at least one node.<\/p>\n<pre><code class=\"lang-python\">def closest(root, x):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>closest(TREE(50, 30, 70, 20, 40), 43)<\/code><\/td><td><code>40<\/code><\/td><\/tr><tr><td><code>closest(TREE(50, 30, 70, 20, 40), 45)<\/code><\/td><td><code>40<\/code><\/td><\/tr><tr><td><code>closest(TREE(50, 30, 70, 20, 40), 99)<\/code><\/td><td><code>70<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<p>45 is 5 away from 40 and 5 away from 50, so the smaller one is the answer.<\/p>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Search for x as usual. The closest number is always one of the nodes on this way. What do you remember while you walk?<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<ol><li>The root is the best so far.<\/li><li>Walk down as if you search for x.<\/li><li>At every node, compare its distance to x with the distance of the best. The distance is <code>abs(value - x)<\/code>.<\/li><li>Closer: this is the new best. The same distance: take the smaller number.<\/li><\/ol>\n<\/details>\n<details><summary>Hint 3 — watch out<\/summary>\n<p><code>abs(...)<\/code> makes every number positive: 40 - 43 is -3, and <code>abs(-3)<\/code> is 3. Without it, a negative distance looks very small.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "TREE(50, 30, 70, 20, 40)",
        "43"
       ],
       "expect": "40"
      },
      {
       "args": [
        "TREE(50, 30, 70, 20, 40)",
        "45"
       ],
       "expect": "40"
      },
      {
       "args": [
        "TREE(50, 30, 70, 20, 40)",
        "99"
       ],
       "expect": "70"
      },
      {
       "args": [
        "TREE(50, 30, STOP, 20, 40)",
        "43"
       ],
       "expect": "40"
      },
      {
       "args": [
        "TREE(5)",
        "100"
       ],
       "expect": "5"
      },
      {
       "args": [
        "TREE(50, 30, 70, 20, 40)",
        "30"
       ],
       "expect": "30"
      },
      {
       "args": [
        "TREE(50, 30, 70, 20, 40)",
        "60"
       ],
       "expect": "50"
      },
      {
       "args": [
        "TREE(10, 5, 20, 1, 7, 15, 30)",
        "26"
       ],
       "expect": "30"
      },
      {
       "args": [
        "TREE(10, 5, 20, 1, 7, 15, 30)",
        "3"
       ],
       "expect": "1"
      }
     ]
    },
    {
     "num": 6,
     "title": "Is It a BST?",
     "when": "",
     "stars": 3.5,
     "speed": false,
     "ta": false,
     "fn": "is_bst",
     "params": [
      "root"
     ],
     "html": "<p>Return <code>True<\/code> if the tree follows the rule of a binary search tree: for <b>every<\/b> node, the <b>whole<\/b> left side is smaller and the <b>whole<\/b> right side is bigger. Equal numbers are not allowed. An empty tree is a BST.<\/p>\n<pre><code class=\"lang-python\">def is_bst(root):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>is_bst(TREE(5, 3, 8))<\/code><\/td><td><code>True<\/code><\/td><\/tr><tr><td><code>is_bst(TREE(5, 8, 3))<\/code><\/td><td><code>False<\/code><\/td><\/tr><tr><td><code>is_bst(TREE(50, 30, 70, 20, 60))<\/code><\/td><td><code>False<\/code><\/td><\/tr><tr><td><code>is_bst(TREE())<\/code><\/td><td><code>True<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<p>In the third example 60 is the right child of 30, and 60 &gt; 30 is fine. But 60 is on the left side of 50, and it is bigger than 50.<\/p>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>It is not enough to compare a node with its two children (look at the third example). What do you know about the numbers when you write down a BST <b>in-order<\/b>?<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>Way A: collect all values in-order in a list. Then check that every number is bigger than the one before it.<\/p>\n<p>Way B: give every node two borders, <code>low<\/code> and <code>high<\/code>. The root has no borders. When you go left, your own value becomes the new <code>high<\/code>. When you go right, it becomes the new <code>low<\/code>. Every node must be between its borders.<\/p>\n<\/details>\n<details><summary>Hint 3 — watch out<\/summary>\n<p>You may write a second function in the same file that helps you, for example <code>def between(node, low, high):<\/code>. For the root, use <code>None<\/code> for \"no border\", and ask for it before you compare.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "TREE(5, 3, 8)"
       ],
       "expect": "True"
      },
      {
       "args": [
        "TREE(5, 8, 3)"
       ],
       "expect": "False"
      },
      {
       "args": [
        "TREE(50, 30, 70, 20, 60)"
       ],
       "expect": "False"
      },
      {
       "args": [
        "TREE()"
       ],
       "expect": "True"
      },
      {
       "args": [
        "TREE(-5, -8, -2)"
       ],
       "expect": "True"
      },
      {
       "args": [
        "TREE(1)"
       ],
       "expect": "True"
      },
      {
       "args": [
        "TREE(5, 5)"
       ],
       "expect": "False"
      },
      {
       "args": [
        "TREE(10, 5, 20, 1, 7, 15, 30)"
       ],
       "expect": "True"
      },
      {
       "args": [
        "TREE(10, 5, 20, None, None, 8, 30)"
       ],
       "expect": "False"
      },
      {
       "args": [
        "TREE(1, None, 2, None, 3)"
       ],
       "expect": "True"
      }
     ]
    },
    {
     "num": 7,
     "title": "Number k from Below",
     "when": "optional",
     "stars": 3.0,
     "speed": false,
     "ta": false,
     "fn": "kth_smallest",
     "params": [
      "root",
      "k"
     ],
     "html": "<p>Return the <code>k<\/code>-th smallest number: for <code>k = 1<\/code> the smallest, for <code>k = 2<\/code> the next one, and so on. <code>k<\/code> is never too big.<\/p>\n<pre><code class=\"lang-python\">def kth_smallest(root, k):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>kth_smallest(TREE(50, 30, 70, 20, 40), 1)<\/code><\/td><td><code>20<\/code><\/td><\/tr><tr><td><code>kth_smallest(TREE(50, 30, 70, 20, 40), 3)<\/code><\/td><td><code>40<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Which walk gives the numbers from small to big?<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>Collect the values in-order in a list and take the right index (k starts at 1, the index starts at 0). To save work, stop when the list has k numbers.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "TREE(50, 30, 70, 20, 40)",
        "1"
       ],
       "expect": "20"
      },
      {
       "args": [
        "TREE(50, 30, 70, 20, 40)",
        "3"
       ],
       "expect": "40"
      },
      {
       "args": [
        "TREE(50, 30, 70, 20, 40)",
        "5"
       ],
       "expect": "70"
      },
      {
       "args": [
        "TREE(7)",
        "1"
       ],
       "expect": "7"
      },
      {
       "args": [
        "TREE(10, 5, 20, 1, 7, 15, 30)",
        "4"
       ],
       "expect": "10"
      }
     ]
    },
    {
     "num": 8,
     "title": "Build a Good Tree",
     "when": "optional",
     "stars": 3.5,
     "speed": false,
     "ta": false,
     "fn": "build_tree",
     "params": [
      "nums"
     ],
     "html": "<p><code>nums<\/code> is sorted, and every number is there once. Build a BST that is as <b>low<\/b> as possible and return its root. For <code>[]<\/code> return <code>None<\/code>.<\/p>\n<p>So that there is only one right answer: the root is the number at index <code>len(nums) // 2<\/code>, and every side follows the same rule.<\/p>\n<pre><code class=\"lang-python\">def build_tree(nums):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>build_tree([1, 2, 3])<\/code><\/td><td><code>TREE(2, 1, 3)<\/code><\/td><\/tr><tr><td><code>build_tree([1, 2])<\/code><\/td><td><code>TREE(2, 1)<\/code><\/td><\/tr><tr><td><code>build_tree([])<\/code><\/td><td><code>TREE()<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>The number in the middle is the root. Which numbers go to the left side? Which ones go to the right side? How do you build <b>them<\/b>?<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<ol><li>Empty list: <code>None<\/code>.<\/li><li>Make a node with the number in the middle.<\/li><li>Its left side is the tree you build from the numbers <b>before<\/b> the middle. Its right side comes from the numbers <b>after<\/b> the middle.<\/li><li>Return the node.<\/li><\/ol>\n<\/details>\n<details><summary>Hint 3 — watch out<\/summary>\n<p><code>nums[:middle]<\/code> is everything before the middle, and <code>nums[middle + 1:]<\/code> is everything after it. The middle itself must not be in one of the two, or the recursion never ends.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "[1, 2, 3]"
       ],
       "expect": "TREE(2, 1, 3)"
      },
      {
       "args": [
        "[1, 2]"
       ],
       "expect": "TREE(2, 1)"
      },
      {
       "args": [
        "[]"
       ],
       "expect": "TREE()"
      },
      {
       "args": [
        "[7]"
       ],
       "expect": "TREE(7)"
      },
      {
       "args": [
        "[1, 2, 3, 4, 5, 6, 7]"
       ],
       "expect": "TREE(4, 2, 6, 1, 3, 5, 7)"
      },
      {
       "args": [
        "[10, 20, 30, 40, 50]"
       ],
       "expect": "TREE(30, 20, 50, 10, None, 40)"
      }
     ]
    }
   ],
   "starters": {
    "1": "\"\"\"\nLab 13, Problem 1 - The Way Down\n\nWrite the body of the function below. Save this file as lab13_p1.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab13.py 1\n\"\"\"\n\n\nclass Node:\n    \"\"\"One node: a value and up to two children. Do not change this class.\"\"\"\n\n    def __init__(self, value, left=None, right=None):\n        self.value = value\n        self.left = left\n        self.right = right\n\n\ndef way_down(root, target):\n    \"\"\"Return the values you look at when you search for target.\n\n    way_down(TREE(50, 30, 70, 20, 40), 40) -> [50, 30, 40]\n    \"\"\"\n",
    "2": "\"\"\"\nLab 13, Problem 2 - How Many Are Smaller?\n\nWrite the body of the function below. Save this file as lab13_p2.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab13.py 2\n\"\"\"\n\n\nclass Node:\n    \"\"\"One node: a value and up to two children. Do not change this class.\"\"\"\n\n    def __init__(self, value, left=None, right=None):\n        self.value = value\n        self.left = left\n        self.right = right\n\n\ndef count_smaller(root, limit):\n    \"\"\"Return how many values are smaller than limit.\n\n    count_smaller(TREE(50, 30, 70, 20, 40), 45) -> 3\n    \"\"\"\n",
    "3": "\"\"\"\nLab 13, Problem 3 - Sum Between Two Numbers\n\nWrite the body of the function below. Save this file as lab13_p3.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab13.py 3\n\"\"\"\n\n\nclass Node:\n    \"\"\"One node: a value and up to two children. Do not change this class.\"\"\"\n\n    def __init__(self, value, left=None, right=None):\n        self.value = value\n        self.left = left\n        self.right = right\n\n\ndef range_sum(root, low, high):\n    \"\"\"Return the sum of all values from low to high.\n\n    range_sum(TREE(50, 30, 70, 20, 40), 30, 50) -> 120\n    \"\"\"\n",
    "4": "\"\"\"\nLab 13, Problem 4 - The Next Bigger One\n\nWrite the body of the function below. Save this file as lab13_p4.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab13.py 4\n\"\"\"\n\n\nclass Node:\n    \"\"\"One node: a value and up to two children. Do not change this class.\"\"\"\n\n    def __init__(self, value, left=None, right=None):\n        self.value = value\n        self.left = left\n        self.right = right\n\n\ndef next_bigger(root, x):\n    \"\"\"Return the smallest value bigger than x, or None.\n\n    next_bigger(TREE(50, 30, 70, 20, 40), 30) -> 40\n    \"\"\"\n",
    "5": "\"\"\"\nLab 13, Problem 5 - The Closest Number\n\nWrite the body of the function below. Save this file as lab13_p5.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab13.py 5\n\"\"\"\n\n\nclass Node:\n    \"\"\"One node: a value and up to two children. Do not change this class.\"\"\"\n\n    def __init__(self, value, left=None, right=None):\n        self.value = value\n        self.left = left\n        self.right = right\n\n\ndef closest(root, x):\n    \"\"\"Return the value closest to x (the smaller one if two are equally close).\n\n    closest(TREE(50, 30, 70, 20, 40), 43) -> 40\n    \"\"\"\n",
    "6": "\"\"\"\nLab 13, Problem 6 - Is It a BST?\n\nWrite the body of the function below. Save this file as lab13_p6.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab13.py 6\n\"\"\"\n\n\nclass Node:\n    \"\"\"One node: a value and up to two children. Do not change this class.\"\"\"\n\n    def __init__(self, value, left=None, right=None):\n        self.value = value\n        self.left = left\n        self.right = right\n\n\ndef is_bst(root):\n    \"\"\"Return True if every left side is smaller and every right side is bigger.\n\n    is_bst(TREE(5, 3, 8)) -> True\n    \"\"\"\n",
    "7": "\"\"\"\nLab 13, Problem 7 - Number k from Below\n\nWrite the body of the function below. Save this file as lab13_p7.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab13.py 7\n\"\"\"\n\n\nclass Node:\n    \"\"\"One node: a value and up to two children. Do not change this class.\"\"\"\n\n    def __init__(self, value, left=None, right=None):\n        self.value = value\n        self.left = left\n        self.right = right\n\n\ndef kth_smallest(root, k):\n    \"\"\"Return the k-th smallest value (k starts at 1).\n\n    kth_smallest(TREE(50, 30, 70, 20, 40), 1) -> 20\n    \"\"\"\n",
    "8": "\"\"\"\nLab 13, Problem 8 - Build a Good Tree\n\nWrite the body of the function below. Save this file as lab13_p8.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab13.py 8\n\"\"\"\n\n\nclass Node:\n    \"\"\"One node: a value and up to two children. Do not change this class.\"\"\"\n\n    def __init__(self, value, left=None, right=None):\n        self.value = value\n        self.left = left\n        self.right = right\n\n\ndef build_tree(nums):\n    \"\"\"Build the lowest BST from sorted numbers. Root = index len(nums) // 2.\n\n    build_tree([1, 2, 3]) -> TREE(2, 1, 3)\n    \"\"\"\n"
   },
   "test": "\"\"\"\nTests for Lab 13. Do not edit this file.\n\nEach problem has its own file: lab13_p1.py ... lab13_p8.py.\nKeep them in the same folder as this file.\n\nRun all problems:      python test_lab13.py\nRun one problem only:  python test_lab13.py 3\n\"\"\"\n\nimport copy\nimport importlib\nimport math\nimport sys\nimport traceback\n\n\n# (function name, list of (arguments, expected return value))\n\n\nclass TREE:\n    \"\"\"Values that the test turns into tree nodes, made with YOUR Node class.\n\n    The values stand level by level, from left to right. None = there is no node.\n    \"\"\"\n\n    def __init__(self, *values):\n        self.values = list(values)\n\n    def __repr__(self):\n        return \"TREE(%s)\" % \", \".join(repr(v) for v in self.values)\n\n    def build(self, module):\n        if not self.values:\n            return None\n        root = module.Node(self.values[0])\n        line, rest = [root], self.values[1:]\n        while rest:\n            node = line.pop(0)\n            for side in (\"left\", \"right\"):\n                value = rest.pop(0) if rest else None\n                if value is not None:\n                    child = module.Node(value)\n                    setattr(node, side, child)\n                    line.append(child)\n        return root\n\n\ndef flat(got):\n    \"\"\"Read tree nodes back into a TREE. Anything else comes back as it is.\"\"\"\n    if not (hasattr(got, \"left\") and hasattr(got, \"right\")):\n        return TREE() if got is None else got\n    values, line = [], [got]\n    while line:\n        node = line.pop(0)\n        values.append(None if node is None else node.value)\n        if len(values) > 1000:\n            return \"a tree that never ends (a node is its own child)\"\n        if node is not None:\n            line += [node.left, node.right]\n    while values and values[-1] is None:\n        values.pop()\n    return TREE(*values)\n\n\nclass _Stop:\n    \"\"\"Stands in a tree on a side that you do not need. Using it stops your program.\"\"\"\n\n    def __repr__(self):\n        return \"STOP\"\n\n    def _no(self, *other):\n        raise AssertionError(\"you went to a side where the answer cannot be. Use the order of the tree\")\n\n    __lt__ = __gt__ = __le__ = __ge__ = __eq__ = __ne__ = _no\n    __add__ = __radd__ = __sub__ = __rsub__ = _no\n\n\nSTOP = _Stop()\n\n\nPROBLEMS = [\n    (\"way_down\", [\n        ((TREE(50, 30, 70, 20, 40), 40,), [50, 30, 40]),\n        ((TREE(50, 30, 70, 20, 40), 60,), [50, 70]),\n        ((TREE(), 5,), []),\n        ((TREE(50, 30, 70, 20, 40), 50,), [50]),\n        ((TREE(10, None, 20, None, 30), 25,), [10, 20, 30]),\n        ((TREE(10, 5, 20, 1, 7, 15, 30), 7,), [10, 5, 7]),\n    ]),\n    (\"count_smaller\", [\n        ((TREE(50, 30, 70, 20, 40), 45,), 3),\n        ((TREE(50, 30, 70, 20, 40), 20,), 0),\n        ((TREE(), 9,), 0),\n        ((TREE(50, 30, STOP, 20, 40), 45,), 3),\n        ((TREE(50, 30, 70, 20, 40), 100,), 5),\n        ((TREE(50, 30, 70, 20, 40), 50,), 3),\n        ((TREE(10, 5, 20, 1, 7, 15, 30), 16,), 5),\n    ]),\n    (\"range_sum\", [\n        ((TREE(50, 30, 70, 20, 40), 30, 50,), 120),\n        ((TREE(50, 30, 70, 20, 40), 60, 65,), 0),\n        ((TREE(), 1, 9,), 0),\n        ((TREE(50, 30, STOP, 20, 40), 30, 45,), 70),\n        ((TREE(50, 30, 70, 20, 40), 0, 100,), 210),\n        ((TREE(10, 5, 20, 1, 7, 15, 30), 6, 15,), 32),\n        ((TREE(10, 5, 20, 1, 7, 15, 30), 7, 7,), 7),\n    ]),\n    (\"next_bigger\", [\n        ((TREE(50, 30, 70, 20, 40), 30,), 40),\n        ((TREE(50, 30, 70, 20, 40), 41,), 50),\n        ((TREE(50, 30, 70, 20, 40), 70,), None),\n        ((TREE(50, 30, STOP, 20, 40), 30,), 40),\n        ((TREE(50, 30, 70, 20, 40), 50,), 70),\n        ((TREE(50, 30, 70, 20, 40), 0,), 20),\n        ((TREE(), 1,), None),\n        ((TREE(10, 5, 20, 1, 7, 15, 30), 10,), 15),\n        ((TREE(10, 5, 20, 1, 7, 15, 30), 7,), 10),\n    ]),\n    (\"closest\", [\n        ((TREE(50, 30, 70, 20, 40), 43,), 40),\n        ((TREE(50, 30, 70, 20, 40), 45,), 40),\n        ((TREE(50, 30, 70, 20, 40), 99,), 70),\n        ((TREE(50, 30, STOP, 20, 40), 43,), 40),\n        ((TREE(5), 100,), 5),\n        ((TREE(50, 30, 70, 20, 40), 30,), 30),\n        ((TREE(50, 30, 70, 20, 40), 60,), 50),\n        ((TREE(10, 5, 20, 1, 7, 15, 30), 26,), 30),\n        ((TREE(10, 5, 20, 1, 7, 15, 30), 3,), 1),\n    ]),\n    (\"is_bst\", [\n        ((TREE(5, 3, 8),), True),\n        ((TREE(5, 8, 3),), False),\n        ((TREE(50, 30, 70, 20, 60),), False),\n        ((TREE(),), True),\n        ((TREE(-5, -8, -2),), True),\n        ((TREE(1),), True),\n        ((TREE(5, 5),), False),\n        ((TREE(10, 5, 20, 1, 7, 15, 30),), True),\n        ((TREE(10, 5, 20, None, None, 8, 30),), False),\n        ((TREE(1, None, 2, None, 3),), True),\n    ]),\n    (\"kth_smallest\", [\n        ((TREE(50, 30, 70, 20, 40), 1,), 20),\n        ((TREE(50, 30, 70, 20, 40), 3,), 40),\n        ((TREE(50, 30, 70, 20, 40), 5,), 70),\n        ((TREE(7), 1,), 7),\n        ((TREE(10, 5, 20, 1, 7, 15, 30), 4,), 10),\n    ]),\n    (\"build_tree\", [\n        (([1, 2, 3],), TREE(2, 1, 3)),\n        (([1, 2],), TREE(2, 1)),\n        (([],), TREE()),\n        (([7],), TREE(7)),\n        (([1, 2, 3, 4, 5, 6, 7],), TREE(4, 2, 6, 1, 3, 5, 7)),\n        (([10, 20, 30, 40, 50],), TREE(30, 20, 50, 10, None, 40)),\n    ]),\n]\n\n\n\ndef same(expected, got):\n    \"\"\"True if `got` is an acceptable answer for `expected`.\"\"\"\n    if isinstance(expected, TREE):\n        got = flat(got)\n        return isinstance(got, TREE) and got.values == expected.values\n    if expected is None:\n        return got is None\n    if isinstance(expected, bool):\n        return isinstance(got, bool) and got == expected\n    if isinstance(expected, str):\n        return isinstance(got, str) and got == expected\n    if isinstance(expected, (list, tuple)):\n        return (type(got) is type(expected) and len(got) == len(expected)\n                and all(same(e, g) for e, g in zip(expected, got)))\n    if isinstance(expected, dict):\n        return (isinstance(got, dict) and set(got) == set(expected)\n                and all(same(expected[k], got[k]) for k in expected))\n    if isinstance(expected, int) and isinstance(got, float):\n        return False\n    if isinstance(got, (bool, str, list, tuple, dict)) or got is None:\n        return False\n    if isinstance(got, (int, float)):\n        return math.isclose(got, expected, rel_tol=1e-9, abs_tol=1e-9)\n    return False\n\n\ndef call_text(name, args):\n    return \"%s(%s)\" % (name, \", \".join(repr(a) for a in args))\n\n\ndef load(number):\n    \"\"\"Import lab13_pN.py. Returns (module, None), or (None, reason).\n\n    reason is None when the file does not exist (the student has not written it yet).\n    A problem with a broken file does not stop the other problems.\n    \"\"\"\n    module_name = \"lab13_p%d\" % number\n    sys.modules.pop(module_name, None)\n    try:\n        return importlib.import_module(module_name), None\n    except ModuleNotFoundError as error:\n        if error.name == module_name:\n            return None, None\n        return None, \"%s: %s\" % (type(error).__name__, error)\n    except Exception as error:  # a syntax error, or a crash while the file loads\n        line = \"\"\n        if not isinstance(error, SyntaxError):\n            frames = [f for f in traceback.extract_tb(error.__traceback__)\n                      if f.filename.endswith(module_name + \".py\")]\n            if frames:\n                line = \" (%s.py, line %d)\" % (module_name, frames[-1].lineno)\n        return None, \"%s: %s%s\" % (type(error).__name__, error, line)\n\n\ndef check(number, name, cases):\n    title = \"Problem %d: %s\" % (number, name)\n    module, problem = load(number)\n    if module is None and problem is None:\n        print(\"%-24s NO FILE  (lab13_p%d.py not found in this folder)\" % (title, number))\n        return False\n    if module is None:\n        print(\"%-24s FAIL     (could not load lab13_p%d.py)\" % (title, number))\n        print(\"    \" + problem)\n        return False\n    func = getattr(module, name, None)\n    if func is None:\n        print(\"%-24s MISSING  (no function named %s in lab13_p%d.py)\" % (title, name, number))\n        return False\n\n    if not hasattr(module, \"Node\"):\n        print(\"%-24s FAIL     (keep the class Node of the starter file in lab13_p%d.py)\" % (title, number))\n        return False\n\n    failures = []\n    all_none = True\n    starts = []  # how many failures there were before each case (to know which cases failed)\n    for args, expected in cases:\n        starts.append(len(failures))\n        try:\n            values = [a.build(module) if isinstance(a, TREE) else copy.deepcopy(a) for a in args]\n            got = func(*values)\n        except RecursionError:\n            all_none = False\n            failures.append(\"%s -> your function calls itself again and again and never stops. Which case must stop it?\"\n                            % call_text(name, args))\n            continue\n        except Exception as error:\n            all_none = False\n            failures.append(\"%s -> crashed: %s: %s\"\n                            % (call_text(name, args), type(error).__name__, error))\n            continue\n        if got is not None:\n            all_none = False\n        if not same(expected, got):\n            failures.append(\"%s -> expected %r, got %r\"\n                            % (call_text(name, args), expected, flat(got)))\n\n    starts.append(len(failures))\n    marks = \"\".join(\"x\" if starts[i + 1] > starts[i] else \".\" for i in range(len(cases)))\n    if all_none:\n        print(\"%-24s NOT DONE (returns None - did you forget `return`?)\" % title)\n        return False\n    if failures:\n        print(\"%-24s FAIL     (%d/%d cases pass)\"\n              % (title, len(cases) - len(failures), len(cases)))\n        print(\"    cases: %s  (. = pass, x = wrong)\" % marks)\n        for line in failures:\n            print(\"    \" + line)\n        return False\n    print(\"%-24s PASS     (%d/%d cases)\" % (title, len(cases), len(cases)))\n    return True\n\n\ndef main():\n    chosen = range(1, len(PROBLEMS) + 1)\n    if len(sys.argv) > 1:\n        try:\n            only = int(sys.argv[1])\n        except ValueError:\n            only = 0\n        if not 1 <= only <= len(PROBLEMS):\n            print(\"Usage: python test_lab13.py [problem number 1-%d]\" % len(PROBLEMS))\n            sys.exit(2)\n        chosen = [only]\n\n    score = 0\n    for number in chosen:\n        name, cases = PROBLEMS[number - 1]\n        if check(number, name, cases):\n            score += 1\n    print(\"-\" * 40)\n    print(\"Score: %d/%d\" % (score, len(chosen)))\n\n\nif __name__ == \"__main__\":\n    main()\n",
   "notebook": false
  },
  "lab14": {
   "id": "lab14",
   "title": "Lab 14 — Graphs",
   "intro": "<p><b>Goal:<\/b> read a graph, and find out what you can reach.<\/p>\n<p>Like the other labs, you will <b>not<\/b> use <code>input()<\/code>. Each problem is a <b>function<\/b>: it gets its values from its <b>parameters<\/b> and gives the answer back with <b><code>return<\/code><\/b>. A test file calls your functions and checks the answers.<\/p>\n<blockquote><p>Before this lab: the Python guide pages of Module 14 (lines between things, BFS, DFS, Dijkstra).<\/p><\/blockquote>\n<blockquote><p>This is <b>Lab 14 on this website<\/b>. It is not the course's Lab 11 notebook, where you write DFS, BFS and Dijkstra. You still do those.<\/p><\/blockquote>\n<h2>The graphs in this lab<\/h2>\n<p>There are no classes here. A graph is a <b>dictionary<\/b>: every node has a list of its neighbours.<\/p>\n<pre><code class=\"lang-python\">graph = {\n    \"A\": [\"B\", \"C\"],\n    \"B\": [\"A\"],\n    \"C\": [\"A\"],\n    \"D\": [],\n}<\/code><\/pre>\n<pre><code>    A --- B\n    |\n    C          D<\/code><\/pre>\n<ul><li><code>graph[\"A\"]<\/code> is the list of neighbours of A.<\/li><li><code>for node in graph:<\/code> goes through all nodes.<\/li><li>If a line goes in both directions, it is in <b>both<\/b> lists: B is in the list of A, and A is in the list of B.<\/li><li>D has no lines, but it is a node too.<\/li><\/ul>\n<h2>How to work<\/h2>\n<p>Each problem has its own file: <code>lab14_p1.py<\/code> for problem 1, <code>lab14_p2.py<\/code> for problem 2, and so on.<\/p>\n<ol><li>Open a problem on the website and press <b>Download lab14_pN.py<\/b>. Open it in IDLE or VS Code.<\/li><li>Do the example by hand first. Draw the graph: circles and lines. Put a tick on every node you have visited.<\/li><li>Write the Python. Keep the file name.<\/li><li><p>Run the tests. <b>On the website:<\/b> on the same problem page, press <b>Upload<\/b> and choose your file. The tests run by themselves. <b>On your computer:<\/b> put your files in the same folder as <code>test_lab14.py<\/code>, then run:<\/p>\n<pre><code>python test_lab14.py        # all problems you have files for\npython test_lab14.py 4      # only problem 4<\/code><\/pre><\/li><li>Read every <code>FAIL<\/code> line. It shows the call, the expected answer and your answer. Fix your file and upload it again.<\/li><\/ol>\n<h3>Rules<\/h3>\n<ul><li>No <code>input()<\/code>. No <code>print()<\/code> for the answer — use <code>return<\/code>.<\/li><li>Before you visit a node, ask: was I here already? A graph can have circles, and without this question your program never ends.<\/li><li>Remember visited nodes in a <code>set<\/code>: <code>seen = set()<\/code>, <code>seen.add(node)<\/code>, <code>node in seen<\/code>.<\/li><li>Keep the function names exactly as written.<\/li><li>Do not edit <code>test_lab14.py<\/code>.<\/li><\/ul>\n<h3>What to submit<\/h3>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Problem<\/th><th>Submit<\/th><\/tr><\/thead><tbody><tr><td>1–6<\/td><td><code>lab14_p1.py<\/code> … <code>lab14_p6.py<\/code>, uploaded on each problem page<\/td><\/tr><tr><td>7–8 (optional)<\/td><td>only if you want more practice<\/td><\/tr><\/tbody><\/table><\/div>",
   "problems": [
    {
     "num": 1,
     "title": "Count the Lines",
     "when": "",
     "stars": 1.5,
     "speed": false,
     "ta": false,
     "fn": "count_lines",
     "params": [
      "graph"
     ],
     "html": "<p><code>graph<\/code> is an undirected graph: every line is in the lists of <b>both<\/b> its nodes. Return how many lines there are.<\/p>\n<pre><code class=\"lang-python\">def count_lines(graph):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>count_lines({\"A\": [\"B\", \"C\"], \"B\": [\"A\"], \"C\": [\"A\"]})<\/code><\/td><td><code>2<\/code><\/td><\/tr><tr><td><code>count_lines({\"A\": [], \"B\": []})<\/code><\/td><td><code>0<\/code><\/td><\/tr><tr><td><code>count_lines({})<\/code><\/td><td><code>0<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Draw the first graph. How many lines do you see? Now count all names in all lists. Why is it not the same number?<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>Add the lengths of all lists. Every line is counted two times, once at each end. What do you do with the sum?<\/p>\n<\/details>\n<details><summary>Hint 3 — watch out<\/summary>\n<p><code>graph.values()<\/code> gives you all the lists. Use <code>//<\/code> to halve, so the answer is a whole number and not <code>2.0<\/code>.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "{'A': ['B', 'C'], 'B': ['A'], 'C': ['A']}"
       ],
       "expect": "2"
      },
      {
       "args": [
        "{'A': [], 'B': []}"
       ],
       "expect": "0"
      },
      {
       "args": [
        "{}"
       ],
       "expect": "0"
      },
      {
       "args": [
        "{'A': ['B'], 'B': ['A']}"
       ],
       "expect": "1"
      },
      {
       "args": [
        "{'A': ['B', 'C', 'D'], 'B': ['A', 'C', 'D'], 'C': ['A', 'B', 'D'], 'D': ['A', 'B', 'C']}"
       ],
       "expect": "6"
      },
      {
       "args": [
        "{'A': ['B'], 'B': ['A'], 'C': ['D'], 'D': ['C'], 'E': []}"
       ],
       "expect": "2"
      }
     ]
    },
    {
     "num": 2,
     "title": "Build the Graph",
     "when": "",
     "stars": 2.0,
     "speed": false,
     "ta": false,
     "fn": "make_graph",
     "params": [
      "nodes",
      "lines"
     ],
     "html": "<p>Make the dictionary of an <b>undirected<\/b> graph. <code>nodes<\/code> is a list of all names. <code>lines<\/code> is a list of pairs: <code>[\"A\", \"B\"]<\/code> is a line between A and B. Every node is a key, even without lines. Put the neighbours into the lists in the order of <code>lines<\/code>.<\/p>\n<pre><code class=\"lang-python\">def make_graph(nodes, lines):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>make_graph([\"A\", \"B\", \"C\"], [[\"A\", \"B\"], [\"A\", \"C\"]])<\/code><\/td><td><code>{\"A\": [\"B\", \"C\"], \"B\": [\"A\"], \"C\": [\"A\"]}<\/code><\/td><\/tr><tr><td><code>make_graph([\"A\", \"B\"], [])<\/code><\/td><td><code>{\"A\": [], \"B\": []}<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Start with all nodes and empty lists. What changes in the dictionary when you read the line A-B? There are <b>two<\/b> changes.<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<ol><li>Give every node an empty list.<\/li><li>For every line with the two ends a and b: put b into the list of a, and put a into the list of b.<\/li><\/ol>\n<\/details>\n<details><summary>Hint 3 — watch out<\/summary>\n<p><code>for a, b in lines:<\/code> takes the two names of a pair at once. Give every node its <b>own<\/b> new list <code>[]<\/code> inside the loop.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "['A', 'B', 'C']",
        "[['A', 'B'], ['A', 'C']]"
       ],
       "expect": "{'A': ['B', 'C'], 'B': ['A'], 'C': ['A']}"
      },
      {
       "args": [
        "['A', 'B']",
        "[]"
       ],
       "expect": "{'A': [], 'B': []}"
      },
      {
       "args": [
        "[]",
        "[]"
       ],
       "expect": "{}"
      },
      {
       "args": [
        "['X', 'Y', 'Z']",
        "[['Z', 'Y'], ['Y', 'X'], ['X', 'Z']]"
       ],
       "expect": "{'X': ['Y', 'Z'], 'Y': ['Z', 'X'], 'Z': ['Y', 'X']}"
      },
      {
       "args": [
        "['A', 'B', 'C', 'D']",
        "[['C', 'A']]"
       ],
       "expect": "{'A': ['C'], 'B': [], 'C': ['A'], 'D': []}"
      }
     ]
    },
    {
     "num": 3,
     "title": "The Famous Person",
     "when": "",
     "stars": 2.5,
     "speed": false,
     "ta": false,
     "fn": "famous",
     "params": [
      "knows"
     ],
     "html": "<p><code>knows<\/code> is a <b>directed<\/b> graph: <code>knows[\"Ann\"]<\/code> is the list of people Ann knows. A famous person is known by <b>everybody else<\/b>, but knows <b>nobody<\/b>. Return the name, or <code>None<\/code> if there is no such person.<\/p>\n<pre><code class=\"lang-python\">def famous(knows):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>famous({\"Ann\": [\"Bob\"], \"Bob\": [], \"Cat\": [\"Ann\", \"Bob\"]})<\/code><\/td><td><code>\"Bob\"<\/code><\/td><\/tr><tr><td><code>famous({\"Ann\": [\"Bob\"], \"Bob\": [\"Ann\"]})<\/code><\/td><td><code>None<\/code><\/td><\/tr><tr><td><code>famous({\"Ann\": [], \"Bob\": []})<\/code><\/td><td><code>None<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<p>With only one person in the graph, this person is famous: there is nobody else.<\/p>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Which list must be empty? And how many arrows must point to the famous person?<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<ol><li>Count for every person how many people know them.<\/li><li>Look for a person with an empty list <b>and<\/b> a count of \"all people minus one\".<\/li><\/ol>\n<\/details>\n<details><summary>Hint 3 — watch out<\/summary>\n<p>For the counting you need a dictionary with 0 for every person at the start. Then go through all lists and add 1 for every name you read.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "{'Ann': ['Bob'], 'Bob': [], 'Cat': ['Ann', 'Bob']}"
       ],
       "expect": "'Bob'"
      },
      {
       "args": [
        "{'Ann': ['Bob'], 'Bob': ['Ann']}"
       ],
       "expect": "None"
      },
      {
       "args": [
        "{'Ann': [], 'Bob': []}"
       ],
       "expect": "None"
      },
      {
       "args": [
        "{'Ann': []}"
       ],
       "expect": "'Ann'"
      },
      {
       "args": [
        "{'A': ['B', 'C'], 'B': ['C'], 'C': []}"
       ],
       "expect": "'C'"
      },
      {
       "args": [
        "{'A': ['C'], 'B': [], 'C': []}"
       ],
       "expect": "None"
      },
      {
       "args": [
        "{'A': ['B'], 'B': ['C'], 'C': ['A']}"
       ],
       "expect": "None"
      }
     ]
    },
    {
     "num": 4,
     "title": "How Long Is the Way?",
     "when": "",
     "stars": 2.5,
     "speed": false,
     "ta": false,
     "fn": "way_length",
     "params": [
      "roads",
      "way"
     ],
     "html": "<p>Now the lines have numbers. <code>roads[\"A\"]<\/code> is a dictionary: the neighbours of A, and how many kilometres it is to them. <code>way<\/code> is a list of nodes that you want to visit in this order.<\/p>\n<p>Return the length of the way. If there is no road between two nodes of the way, return <code>-1<\/code>.<\/p>\n<pre><code class=\"lang-python\">def way_length(roads, way):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>way_length({\"A\": {\"B\": 4, \"C\": 1}, \"B\": {\"D\": 5}, \"C\": {\"B\": 2}, \"D\": {}}, [\"A\", \"C\", \"B\"])<\/code><\/td><td><code>3<\/code><\/td><\/tr><tr><td><code>way_length({\"A\": {\"B\": 4}, \"B\": {}}, [\"B\", \"A\"])<\/code><\/td><td><code>-1<\/code><\/td><\/tr><tr><td><code>way_length({\"A\": {}}, [\"A\"])<\/code><\/td><td><code>0<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<p>In the second example there is a road from A to B, but not from B to A.<\/p>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>The way A, C, B has two steps: from A to C, and from C to B. A way with 5 nodes, how many steps does it have?<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>Go through the steps, with an index. In every step you have a start (<code>way[i]<\/code>) and an end (<code>way[i + 1]<\/code>). Is the end a neighbour of the start? Then add the kilometres. If not, return -1 at once.<\/p>\n<\/details>\n<details><summary>Hint 3 — watch out<\/summary>\n<p><code>roads[\"A\"]<\/code> is a dictionary, so <code>roads[\"A\"][\"C\"]<\/code> is the number of kilometres. Ask with <code>in<\/code> first, or you get a <code>KeyError<\/code>. The last node has no next one: stop the loop one earlier.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "{'A': {'B': 4, 'C': 1}, 'B': {'D': 5}, 'C': {'B': 2}, 'D': {}}",
        "['A', 'C', 'B']"
       ],
       "expect": "3"
      },
      {
       "args": [
        "{'A': {'B': 4}, 'B': {}}",
        "['B', 'A']"
       ],
       "expect": "-1"
      },
      {
       "args": [
        "{'A': {}}",
        "['A']"
       ],
       "expect": "0"
      },
      {
       "args": [
        "{'A': {'B': 4, 'C': 1}, 'B': {'D': 5}, 'C': {'B': 2}, 'D': {}}",
        "['A', 'C', 'B', 'D']"
       ],
       "expect": "8"
      },
      {
       "args": [
        "{'A': {'B': 4, 'C': 1}, 'B': {'D': 5}, 'C': {'B': 2}, 'D': {}}",
        "['A', 'B', 'C']"
       ],
       "expect": "-1"
      },
      {
       "args": [
        "{'X': {'Y': 7}, 'Y': {'X': 7}}",
        "['X', 'Y', 'X', 'Y']"
       ],
       "expect": "21"
      }
     ]
    },
    {
     "num": 5,
     "title": "Can I Get There?",
     "when": "",
     "stars": 3.0,
     "speed": false,
     "ta": false,
     "fn": "can_reach",
     "params": [
      "graph",
      "start",
      "goal"
     ],
     "html": "<p>Return <code>True<\/code> if you can walk along the lines from <code>start<\/code> to <code>goal<\/code>, else <code>False<\/code>. If start and goal are the same node, the answer is <code>True<\/code>. The graph can have cycles.<\/p>\n<pre><code class=\"lang-python\">def can_reach(graph, start, goal):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>can_reach({\"A\": [\"B\"], \"B\": [\"A\", \"C\"], \"C\": [\"B\"], \"D\": []}, \"A\", \"C\")<\/code><\/td><td><code>True<\/code><\/td><\/tr><tr><td><code>can_reach({\"A\": [\"B\"], \"B\": [\"A\", \"C\"], \"C\": [\"B\"], \"D\": []}, \"A\", \"D\")<\/code><\/td><td><code>False<\/code><\/td><\/tr><tr><td><code>can_reach({\"A\": []}, \"A\", \"A\")<\/code><\/td><td><code>True<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Start at <code>start<\/code> and visit everything you can reach. Did you see the goal? Play it on the drawing, and tick every node you visit.<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>You need two things: the nodes you have <b>seen<\/b>, and the nodes you still have to <b>visit<\/b>.<\/p>\n<ol><li>Put the start into both.<\/li><li>As long as there is something to visit: take one node out. Is it the goal?<\/li><li>Look at its neighbours. Whom have you not seen yet? Mark them as seen, and put them on the list to visit.<\/li><li>Nothing left to visit, and no goal? Then you cannot get there.<\/li><\/ol>\n<\/details>\n<details><summary>Hint 3 — watch out<\/summary>\n<p>Take from the end (<code>pop()<\/code>, a stack) or from the front (<code>popleft()<\/code>, a queue): both are right here, because you only ask <b>if<\/b> you can get there. If the website says TIMEOUT, or the test on your computer never stops (press Ctrl+C), you visit the same nodes again and again: check your <code>seen<\/code> set.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "{'A': ['B'], 'B': ['A', 'C'], 'C': ['B'], 'D': []}",
        "'A'",
        "'C'"
       ],
       "expect": "True"
      },
      {
       "args": [
        "{'A': ['B'], 'B': ['A', 'C'], 'C': ['B'], 'D': []}",
        "'A'",
        "'D'"
       ],
       "expect": "False"
      },
      {
       "args": [
        "{'A': []}",
        "'A'",
        "'A'"
       ],
       "expect": "True"
      },
      {
       "args": [
        "{'A': ['B'], 'B': ['C'], 'C': ['A'], 'D': ['A']}",
        "'A'",
        "'D'"
       ],
       "expect": "False"
      },
      {
       "args": [
        "{'A': ['B'], 'B': ['C'], 'C': ['A'], 'D': ['A']}",
        "'D'",
        "'C'"
       ],
       "expect": "True"
      },
      {
       "args": [
        "{'A': ['B', 'C'], 'B': ['D'], 'C': ['D'], 'D': ['E'], 'E': []}",
        "'A'",
        "'E'"
       ],
       "expect": "True"
      },
      {
       "args": [
        "{'A': ['B'], 'B': ['A'], 'C': []}",
        "'C'",
        "'A'"
       ],
       "expect": "False"
      }
     ]
    },
    {
     "num": 6,
     "title": "Rooms and Keys",
     "when": "",
     "stars": 3.0,
     "speed": false,
     "ta": false,
     "fn": "open_all",
     "params": [
      "rooms"
     ],
     "html": "<p>There are <code>n<\/code> rooms, 0 to n - 1. Only room 0 is open. In every room lie some keys: <code>rooms[i]<\/code> is the list of the room numbers whose keys lie in room <code>i<\/code>. Can you open <b>all<\/b> rooms? Return <code>True<\/code> or <code>False<\/code>.<\/p>\n<pre><code class=\"lang-python\">def open_all(rooms):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>open_all([[1], [2], []])<\/code><\/td><td><code>True<\/code><\/td><\/tr><tr><td><code>open_all([[1], [0], [1]])<\/code><\/td><td><code>False<\/code><\/td><\/tr><tr><td><code>open_all([[]])<\/code><\/td><td><code>True<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<p>In the second example nobody finds the key for room 2.<\/p>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Where is the graph? A room is a node. What is an arrow?<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>It is the same walk as in the problem before, but without a goal. Start in room 0 and visit all rooms you can open. At the end, compare how many rooms you have seen with how many there are.<\/p>\n<\/details>\n<details><summary>Hint 3 — watch out<\/summary>\n<p><code>rooms<\/code> is a list, not a dictionary: the room number is the index. So <code>rooms[3]<\/code> gives the keys in room 3.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "[[1], [2], []]"
       ],
       "expect": "True"
      },
      {
       "args": [
        "[[1], [0], [1]]"
       ],
       "expect": "False"
      },
      {
       "args": [
        "[[]]"
       ],
       "expect": "True"
      },
      {
       "args": [
        "[[], [2], [1]]"
       ],
       "expect": "False"
      },
      {
       "args": [
        "[[1, 3], [3, 0, 1], [2], [0]]"
       ],
       "expect": "False"
      },
      {
       "args": [
        "[[2], [], [1]]"
       ],
       "expect": "True"
      },
      {
       "args": [
        "[[0], []]"
       ],
       "expect": "False"
      },
      {
       "args": [
        "[[4], [3], [], [2], [1]]"
       ],
       "expect": "True"
      }
     ]
    },
    {
     "num": 7,
     "title": "The Fewest Steps",
     "when": "optional",
     "stars": 3.5,
     "speed": false,
     "ta": false,
     "fn": "fewest_steps",
     "params": [
      "graph",
      "start",
      "goal"
     ],
     "html": "<p>Return the <b>smallest<\/b> number of lines from <code>start<\/code> to <code>goal<\/code>. The same node: <code>0<\/code>. No way: <code>-1<\/code>.<\/p>\n<pre><code class=\"lang-python\">def fewest_steps(graph, start, goal):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>fewest_steps({\"A\": [\"B\", \"C\"], \"B\": [\"A\", \"D\"], \"C\": [\"A\", \"D\"], \"D\": [\"B\", \"C\", \"E\"], \"E\": [\"D\"]}, \"A\", \"E\")<\/code><\/td><td><code>3<\/code><\/td><\/tr><tr><td><code>fewest_steps({\"A\": [\"B\"], \"B\": [\"A\"], \"C\": []}, \"A\", \"C\")<\/code><\/td><td><code>-1<\/code><\/td><\/tr><tr><td><code>fewest_steps({\"A\": []}, \"A\", \"A\")<\/code><\/td><td><code>0<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Which walk goes ring by ring: BFS or DFS? In which ring is the goal?<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>Use a queue. Remember for every node how many steps it is from the start. A new neighbour has one step more than the node you come from.<\/p>\n<\/details>\n<details><summary>Hint 3 — watch out<\/summary>\n<p>A dictionary <code>steps = {start: 0}<\/code> can do two jobs: it knows the numbers, and <code>other in steps<\/code> tells you if you have seen a node.<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "{'A': ['B', 'C'], 'B': ['A', 'D'], 'C': ['A', 'D'], 'D': ['B', 'C', 'E'], 'E': ['D']}",
        "'A'",
        "'E'"
       ],
       "expect": "3"
      },
      {
       "args": [
        "{'A': ['B'], 'B': ['A'], 'C': []}",
        "'A'",
        "'C'"
       ],
       "expect": "-1"
      },
      {
       "args": [
        "{'A': []}",
        "'A'",
        "'A'"
       ],
       "expect": "0"
      },
      {
       "args": [
        "{'A': ['B', 'C'], 'B': ['A', 'D'], 'C': ['A', 'D'], 'D': ['B', 'C', 'E'], 'E': ['D']}",
        "'B'",
        "'C'"
       ],
       "expect": "2"
      },
      {
       "args": [
        "{'A': ['B', 'E'], 'B': ['C'], 'C': ['D'], 'D': ['E'], 'E': []}",
        "'A'",
        "'E'"
       ],
       "expect": "1"
      }
     ]
    },
    {
     "num": 8,
     "title": "Count the Islands",
     "when": "optional",
     "stars": 4.0,
     "speed": false,
     "ta": false,
     "fn": "count_islands",
     "params": [
      "grid"
     ],
     "html": "<p><code>grid<\/code> is a map: a list of texts. <code>#<\/code> is land and <code>.<\/code> is water. Land that touches up, down, left or right belongs to the same island (not over the corner). Return the number of islands.<\/p>\n<pre><code class=\"lang-python\">def count_islands(grid):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>count_islands([\"##.\", \"...\", \".##\"])<\/code><\/td><td><code>2<\/code><\/td><\/tr><tr><td><code>count_islands([\"#.#\", \".#.\", \"#.#\"])<\/code><\/td><td><code>5<\/code><\/td><\/tr><tr><td><code>count_islands([\"...\"])<\/code><\/td><td><code>0<\/code><\/td><\/tr><tr><td><code>count_islands([])<\/code><\/td><td><code>0<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Where is the graph? Every piece of land is a node, and its neighbours are the four places around it. When do you find a <b>new<\/b> island?<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<ol><li>Go through all places of the map.<\/li><li>Land that you have not seen: a new island, count 1.<\/li><li>From there, walk over the whole island and mark every piece as seen. So it is never counted again.<\/li><\/ol>\n<\/details>\n<details><summary>Hint 3 — watch out<\/summary>\n<p>A place is a pair <code>(row, col)<\/code>, and you can put it into a set. The neighbours are <code>(row + 1, col)<\/code>, <code>(row - 1, col)<\/code>, <code>(row, col + 1)<\/code>, <code>(row, col - 1)<\/code>. Check first that they are on the map: <code>0 &lt;= row &lt; len(grid)<\/code>. Index -1 does not crash, it looks at the other side!<\/p>\n<\/details>",
     "cases": [
      {
       "args": [
        "['##.', '...', '.##']"
       ],
       "expect": "2"
      },
      {
       "args": [
        "['#.#', '.#.', '#.#']"
       ],
       "expect": "5"
      },
      {
       "args": [
        "['...']"
       ],
       "expect": "0"
      },
      {
       "args": [
        "[]"
       ],
       "expect": "0"
      },
      {
       "args": [
        "['#.#', '...', '###']"
       ],
       "expect": "3"
      },
      {
       "args": [
        "['###', '#.#', '###']"
       ],
       "expect": "1"
      },
      {
       "args": [
        "['#']"
       ],
       "expect": "1"
      },
      {
       "args": [
        "['#..#', '#..#', '####']"
       ],
       "expect": "1"
      },
      {
       "args": [
        "['##..', '#..#', '..##']"
       ],
       "expect": "2"
      }
     ]
    }
   ],
   "starters": {
    "1": "\"\"\"\nLab 14, Problem 1 - Count the Lines\n\nWrite the body of the function below. Save this file as lab14_p1.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab14.py 1\n\"\"\"\n\n\ndef count_lines(graph):\n    \"\"\"Return how many lines an undirected graph has.\n\n    count_lines({\"A\": [\"B\", \"C\"], \"B\": [\"A\"], \"C\": [\"A\"]}) -> 2\n    \"\"\"\n",
    "2": "\"\"\"\nLab 14, Problem 2 - Build the Graph\n\nWrite the body of the function below. Save this file as lab14_p2.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab14.py 2\n\"\"\"\n\n\ndef make_graph(nodes, lines):\n    \"\"\"Return the graph as a dictionary: node -> list of neighbours.\n\n    make_graph([\"A\", \"B\", \"C\"], [[\"A\", \"B\"], [\"A\", \"C\"]]) -> {\"A\": [\"B\", \"C\"], \"B\": [\"A\"], \"C\": [\"A\"]}\n    \"\"\"\n",
    "3": "\"\"\"\nLab 14, Problem 3 - The Famous Person\n\nWrite the body of the function below. Save this file as lab14_p3.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab14.py 3\n\"\"\"\n\n\ndef famous(knows):\n    \"\"\"Return who is known by all others and knows nobody, or None.\n\n    famous({\"Ann\": [\"Bob\"], \"Bob\": [], \"Cat\": [\"Ann\", \"Bob\"]}) -> \"Bob\"\n    \"\"\"\n",
    "4": "\"\"\"\nLab 14, Problem 4 - How Long Is the Way?\n\nWrite the body of the function below. Save this file as lab14_p4.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab14.py 4\n\"\"\"\n\n\ndef way_length(roads, way):\n    \"\"\"Return the length of the way, or -1 if a road is missing.\n\n    way_length({\"A\": {\"B\": 4, \"C\": 1}, \"B\": {\"D\": 5}, \"C\": {\"B\": 2}, \"D\": {}}, [\"A\", \"C\", \"B\"]) -> 3\n    \"\"\"\n",
    "5": "\"\"\"\nLab 14, Problem 5 - Can I Get There?\n\nWrite the body of the function below. Save this file as lab14_p5.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab14.py 5\n\"\"\"\n\n\ndef can_reach(graph, start, goal):\n    \"\"\"Return True if there is a way from start to goal.\n\n    can_reach({\"A\": [\"B\"], \"B\": [\"A\", \"C\"], \"C\": [\"B\"], \"D\": []}, \"A\", \"C\") -> True\n    \"\"\"\n",
    "6": "\"\"\"\nLab 14, Problem 6 - Rooms and Keys\n\nWrite the body of the function below. Save this file as lab14_p6.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab14.py 6\n\"\"\"\n\n\ndef open_all(rooms):\n    \"\"\"Return True if you can open every room, starting in room 0.\n\n    open_all([[1], [2], []]) -> True\n    \"\"\"\n",
    "7": "\"\"\"\nLab 14, Problem 7 - The Fewest Steps\n\nWrite the body of the function below. Save this file as lab14_p7.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab14.py 7\n\"\"\"\n\n\ndef fewest_steps(graph, start, goal):\n    \"\"\"Return the smallest number of lines from start to goal, or -1.\n\n    fewest_steps({\"A\": [\"B\", \"C\"], \"B\": [\"A\", \"D\"], \"C\": [\"A\", \"D\"], \"D\": [\"B\", \"C\", \"E\"], \"E\": [\"D\"]}, \"A\", \"E\") -> 3\n    \"\"\"\n",
    "8": "\"\"\"\nLab 14, Problem 8 - Count the Islands\n\nWrite the body of the function below. Save this file as lab14_p8.py.\n- Do NOT use input(). The test file calls your function for you.\n- Do NOT print the answer. Use `return` to send it back.\n\nCheck your work (the test file must be in the same folder):\n    python test_lab14.py 8\n\"\"\"\n\n\ndef count_islands(grid):\n    \"\"\"Return the number of islands (# = land, . = water).\n\n    count_islands([\"##.\", \"...\", \".##\"]) -> 2\n    \"\"\"\n"
   },
   "test": "\"\"\"\nTests for Lab 14. Do not edit this file.\n\nEach problem has its own file: lab14_p1.py ... lab14_p8.py.\nKeep them in the same folder as this file.\n\nRun all problems:      python test_lab14.py\nRun one problem only:  python test_lab14.py 3\n\"\"\"\n\nimport copy\nimport importlib\nimport math\nimport sys\nimport traceback\n\n\n# (function name, list of (arguments, expected return value))\n\n\nPROBLEMS = [\n    (\"count_lines\", [\n        (({\"A\": [\"B\", \"C\"], \"B\": [\"A\"], \"C\": [\"A\"]},), 2),\n        (({\"A\": [], \"B\": []},), 0),\n        (({},), 0),\n        (({\"A\": [\"B\"], \"B\": [\"A\"]},), 1),\n        (({\"A\": [\"B\", \"C\", \"D\"], \"B\": [\"A\", \"C\", \"D\"], \"C\": [\"A\", \"B\", \"D\"], \"D\": [\"A\", \"B\", \"C\"]},), 6),\n        (({\"A\": [\"B\"], \"B\": [\"A\"], \"C\": [\"D\"], \"D\": [\"C\"], \"E\": []},), 2),\n    ]),\n    (\"make_graph\", [\n        (([\"A\", \"B\", \"C\"], [[\"A\", \"B\"], [\"A\", \"C\"]],), {\"A\": [\"B\", \"C\"], \"B\": [\"A\"], \"C\": [\"A\"]}),\n        (([\"A\", \"B\"], [],), {\"A\": [], \"B\": []}),\n        (([], [],), {}),\n        (([\"X\", \"Y\", \"Z\"], [[\"Z\", \"Y\"], [\"Y\", \"X\"], [\"X\", \"Z\"]],), {'X': ['Y', 'Z'], 'Y': ['Z', 'X'], 'Z': ['Y', 'X']}),\n        (([\"A\", \"B\", \"C\", \"D\"], [[\"C\", \"A\"]],), {'A': ['C'], 'B': [], 'C': ['A'], 'D': []}),\n    ]),\n    (\"famous\", [\n        (({\"Ann\": [\"Bob\"], \"Bob\": [], \"Cat\": [\"Ann\", \"Bob\"]},), \"Bob\"),\n        (({\"Ann\": [\"Bob\"], \"Bob\": [\"Ann\"]},), None),\n        (({\"Ann\": [], \"Bob\": []},), None),\n        (({\"Ann\": []},), 'Ann'),\n        (({\"A\": [\"B\", \"C\"], \"B\": [\"C\"], \"C\": []},), 'C'),\n        (({\"A\": [\"C\"], \"B\": [], \"C\": []},), None),\n        (({\"A\": [\"B\"], \"B\": [\"C\"], \"C\": [\"A\"]},), None),\n    ]),\n    (\"way_length\", [\n        (({\"A\": {\"B\": 4, \"C\": 1}, \"B\": {\"D\": 5}, \"C\": {\"B\": 2}, \"D\": {}}, [\"A\", \"C\", \"B\"],), 3),\n        (({\"A\": {\"B\": 4}, \"B\": {}}, [\"B\", \"A\"],), -1),\n        (({\"A\": {}}, [\"A\"],), 0),\n        (({\"A\": {\"B\": 4, \"C\": 1}, \"B\": {\"D\": 5}, \"C\": {\"B\": 2}, \"D\": {}}, [\"A\", \"C\", \"B\", \"D\"],), 8),\n        (({\"A\": {\"B\": 4, \"C\": 1}, \"B\": {\"D\": 5}, \"C\": {\"B\": 2}, \"D\": {}}, [\"A\", \"B\", \"C\"],), -1),\n        (({\"X\": {\"Y\": 7}, \"Y\": {\"X\": 7}}, [\"X\", \"Y\", \"X\", \"Y\"],), 21),\n    ]),\n    (\"can_reach\", [\n        (({\"A\": [\"B\"], \"B\": [\"A\", \"C\"], \"C\": [\"B\"], \"D\": []}, \"A\", \"C\",), True),\n        (({\"A\": [\"B\"], \"B\": [\"A\", \"C\"], \"C\": [\"B\"], \"D\": []}, \"A\", \"D\",), False),\n        (({\"A\": []}, \"A\", \"A\",), True),\n        (({\"A\": [\"B\"], \"B\": [\"C\"], \"C\": [\"A\"], \"D\": [\"A\"]}, \"A\", \"D\",), False),\n        (({\"A\": [\"B\"], \"B\": [\"C\"], \"C\": [\"A\"], \"D\": [\"A\"]}, \"D\", \"C\",), True),\n        (({\"A\": [\"B\", \"C\"], \"B\": [\"D\"], \"C\": [\"D\"], \"D\": [\"E\"], \"E\": []}, \"A\", \"E\",), True),\n        (({\"A\": [\"B\"], \"B\": [\"A\"], \"C\": []}, \"C\", \"A\",), False),\n    ]),\n    (\"open_all\", [\n        (([[1], [2], []],), True),\n        (([[1], [0], [1]],), False),\n        (([[]],), True),\n        (([[], [2], [1]],), False),\n        (([[1, 3], [3, 0, 1], [2], [0]],), False),\n        (([[2], [], [1]],), True),\n        (([[0], []],), False),\n        (([[4], [3], [], [2], [1]],), True),\n    ]),\n    (\"fewest_steps\", [\n        (({\"A\": [\"B\", \"C\"], \"B\": [\"A\", \"D\"], \"C\": [\"A\", \"D\"], \"D\": [\"B\", \"C\", \"E\"], \"E\": [\"D\"]}, \"A\", \"E\",), 3),\n        (({\"A\": [\"B\"], \"B\": [\"A\"], \"C\": []}, \"A\", \"C\",), -1),\n        (({\"A\": []}, \"A\", \"A\",), 0),\n        (({\"A\": [\"B\", \"C\"], \"B\": [\"A\", \"D\"], \"C\": [\"A\", \"D\"], \"D\": [\"B\", \"C\", \"E\"], \"E\": [\"D\"]}, \"B\", \"C\",), 2),\n        (({\"A\": [\"B\", \"E\"], \"B\": [\"C\"], \"C\": [\"D\"], \"D\": [\"E\"], \"E\": []}, \"A\", \"E\",), 1),\n    ]),\n    (\"count_islands\", [\n        (([\"##.\", \"...\", \".##\"],), 2),\n        (([\"#.#\", \".#.\", \"#.#\"],), 5),\n        (([\"...\"],), 0),\n        (([],), 0),\n        (([\"#.#\", \"...\", \"###\"],), 3),\n        (([\"###\", \"#.#\", \"###\"],), 1),\n        (([\"#\"],), 1),\n        (([\"#..#\", \"#..#\", \"####\"],), 1),\n        (([\"##..\", \"#..#\", \"..##\"],), 2),\n    ]),\n]\n\n\n\ndef same(expected, got):\n    \"\"\"True if `got` is an acceptable answer for `expected`.\"\"\"\n    if expected is None:  # a free place in the array\n        return got is None\n    if isinstance(expected, bool):\n        return isinstance(got, bool) and got == expected\n    if isinstance(expected, str):\n        return isinstance(got, str) and got == expected\n    if isinstance(expected, (list, tuple)):\n        return (type(got) is type(expected) and len(got) == len(expected)\n                and all(same(e, g) for e, g in zip(expected, got)))\n    if isinstance(expected, dict):\n        return (isinstance(got, dict) and set(got) == set(expected)\n                and all(same(expected[k], got[k]) for k in expected))\n    if isinstance(expected, int) and isinstance(got, float):\n        return False\n    if isinstance(got, (bool, str, list, tuple, dict)) or got is None:\n        return False\n    if isinstance(got, (int, float)):\n        return math.isclose(got, expected, rel_tol=1e-9, abs_tol=1e-9)\n    return False\n\n\ndef call_text(name, args):\n    return \"%s(%s)\" % (name, \", \".join(repr(a) for a in args))\n\n\ndef load(number):\n    \"\"\"Import lab14_pN.py. Returns (module, None), or (None, reason).\n\n    reason is None when the file does not exist (the student has not written it yet).\n    A problem with a broken file does not stop the other problems.\n    \"\"\"\n    module_name = \"lab14_p%d\" % number\n    sys.modules.pop(module_name, None)\n    try:\n        return importlib.import_module(module_name), None\n    except ModuleNotFoundError as error:\n        if error.name == module_name:\n            return None, None\n        return None, \"%s: %s\" % (type(error).__name__, error)\n    except Exception as error:  # a syntax error, or a crash while the file loads\n        line = \"\"\n        if not isinstance(error, SyntaxError):\n            frames = [f for f in traceback.extract_tb(error.__traceback__)\n                      if f.filename.endswith(module_name + \".py\")]\n            if frames:\n                line = \" (%s.py, line %d)\" % (module_name, frames[-1].lineno)\n        return None, \"%s: %s%s\" % (type(error).__name__, error, line)\n\n\ndef check(number, name, cases):\n    title = \"Problem %d: %s\" % (number, name)\n    module, problem = load(number)\n    if module is None and problem is None:\n        print(\"%-24s NO FILE  (lab14_p%d.py not found in this folder)\" % (title, number))\n        return False\n    if module is None:\n        print(\"%-24s FAIL     (could not load lab14_p%d.py)\" % (title, number))\n        print(\"    \" + problem)\n        return False\n    func = getattr(module, name, None)\n    if func is None:\n        print(\"%-24s MISSING  (no function named %s in lab14_p%d.py)\" % (title, name, number))\n        return False\n\n    failures = []\n    all_none = True\n    starts = []  # how many failures there were before each case (to know which cases failed)\n    for args, expected in cases:\n        starts.append(len(failures))\n        try:\n            values = list(copy.deepcopy(args))\n            got = func(*values)\n        except RecursionError:\n            all_none = False\n            failures.append(\"%s -> your function calls itself again and again and never stops. Which case must stop it?\"\n                            % call_text(name, args))\n            continue\n        except Exception as error:\n            all_none = False\n            failures.append(\"%s -> crashed: %s: %s\"\n                            % (call_text(name, args), type(error).__name__, error))\n            continue\n        if got is not None:\n            all_none = False\n        if not same(expected, got):\n            failures.append(\"%s -> expected %r, got %r\"\n                            % (call_text(name, args), expected, got))\n\n    starts.append(len(failures))\n    marks = \"\".join(\"x\" if starts[i + 1] > starts[i] else \".\" for i in range(len(cases)))\n    if all_none:\n        print(\"%-24s NOT DONE (returns None - did you forget `return`?)\" % title)\n        return False\n    if failures:\n        print(\"%-24s FAIL     (%d/%d cases pass)\"\n              % (title, len(cases) - len(failures), len(cases)))\n        print(\"    cases: %s  (. = pass, x = wrong)\" % marks)\n        for line in failures:\n            print(\"    \" + line)\n        return False\n    print(\"%-24s PASS     (%d/%d cases)\" % (title, len(cases), len(cases)))\n    return True\n\n\ndef main():\n    chosen = range(1, len(PROBLEMS) + 1)\n    if len(sys.argv) > 1:\n        try:\n            only = int(sys.argv[1])\n        except ValueError:\n            only = 0\n        if not 1 <= only <= len(PROBLEMS):\n            print(\"Usage: python test_lab14.py [problem number 1-%d]\" % len(PROBLEMS))\n            sys.exit(2)\n        chosen = [only]\n\n    score = 0\n    for number in chosen:\n        name, cases = PROBLEMS[number - 1]\n        if check(number, name, cases):\n            score += 1\n    print(\"-\" * 40)\n    print(\"Score: %d/%d\" % (score, len(chosen)))\n\n\nif __name__ == \"__main__\":\n    main()\n",
   "notebook": false
  }
 }
};
