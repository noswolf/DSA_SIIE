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
     "html": "<p>A library keeps a list of <code>Book<\/code> objects. Write <b>two<\/b> classes in the same file.<\/p>\n<pre><code class=\"lang-python\">class Library:\n    def __init__(self, name):<\/code><\/pre>\n<pre><code class=\"lang-python\">class Book:\n    def __init__(self, title, year):<\/code><\/pre>\n<p>A new book is available: <code>self.available = True<\/code>.<\/p>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th><code>Book<\/code> method<\/th><th>What it does<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>borrow()<\/code><\/td><td>if the book is available, it is not available any more<\/td><td><code>True<\/code> if it worked, <code>False<\/code> if the book was already out<\/td><\/tr><tr><td><code>give_back()<\/code><\/td><td>the book is available again<\/td><td>nothing<\/td><\/tr><\/tbody><\/table><\/div>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th><code>Library<\/code> method<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>add(book)<\/code><\/td><td>puts <code>book<\/code> in the library, then returns how many books it has<\/td><\/tr><tr><td><code>count_available()<\/code><\/td><td>how many books are available<\/td><\/tr><tr><td><code>borrow(title)<\/code><\/td><td>borrows the book with this title: <code>True<\/code> if it worked, <code>False<\/code> if it is already out or there is no such book<\/td><\/tr><tr><td><code>titles_after(year)<\/code><\/td><td>a list of the titles of the books from <b>after<\/b> <code>year<\/code>, in the order they were added<\/td><\/tr><\/tbody><\/table><\/div>\n<pre><code class=\"lang-python\">lib = Library(\"City\")\nlib.add(Book(\"Dune\", 1965))      # 1\nlib.add(Book(\"Holes\", 1998))     # 2\nlib.borrow(\"Dune\")               # True\nlib.borrow(\"Dune\")               # False  (already out)\nlib.count_available()            # 1\nlib.titles_after(1990)           # [\"Holes\"]<\/code><\/pre>\n<p>Guide: <a href=\"https://noswolf.github.io/DSA_SIIE/guide-web/index.html#py-objlists\">Objects that hold a list<\/a>.<\/p>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>The library does not copy the book's data. It keeps the <code>Book<\/code> objects in <code>self.books<\/code>. To answer a question, loop over <code>self.books<\/code> and ask each book (<code>book.title<\/code>, <code>book.year<\/code>, <code>book.available<\/code>).<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>The library keeps a list of <code>Book<\/code> objects. Each method loops over that list and asks the books. Let the <code>Book<\/code> decide if it can be borrowed.<\/p>\n<\/details>",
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
     "html": "<p><code>prices<\/code> holds the price of one gold coin on each day. You buy one coin on one day and sell it on a <b>later<\/b> day.<\/p>\n<p>Return the biggest profit you can make. If you cannot make a profit, return <code>0<\/code>.<\/p>\n<pre><code class=\"lang-python\">def best_profit(prices):<\/code><\/pre>\n<div class=\"tw\"><table class=\"t\"><thead><tr><th>Call<\/th><th>Returns<\/th><\/tr><\/thead><tbody><tr><td><code>best_profit([30, 12, 25, 9, 20])<\/code><\/td><td><code>13<\/code><\/td><\/tr><tr><td><code>best_profit([10, 8, 5])<\/code><\/td><td><code>0<\/code><\/td><\/tr><tr><td><code>best_profit([4])<\/code><\/td><td><code>0<\/code><\/td><\/tr><\/tbody><\/table><\/div>\n<p>In the first example, buy at 12 and sell at 25: 25 − 12 = 13. The lowest price is 9, but after it the best price is only 20, so that profit is 11.<\/p>\n<details><summary>Hint 1 — the idea<\/summary>\n<p>Stand on one day and say: \"I sell today.\" Which earlier day was the best day to buy?<\/p>\n<\/details>\n<details><summary>Hint 2 — the steps<\/summary>\n<p>Walk through the days once and remember two things: the lowest price so far, and the best profit so far. Think about what each new day can change.<\/p>\n<\/details>",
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
  }
 }
};
