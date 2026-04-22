// @ts-nocheck
import { useState } from "react";

// ─── EXPECTED QUESTIONS WITH ANSWERS (direct from uploaded exam paper) ────────

const examQuestions = [
  // ═══════════════════════════════════════════════════════════════
  // Q1
  // ═══════════════════════════════════════════════════════════════
  {
    qNum: "Q1a",
    marks: 7,
    topic: "HTML + CSS",
    question: "Suppose you were given a task to create a simple website with a navigation menu and a background image. Provide the HTML and CSS code to achieve this.",
    answer: `EXPLANATION:
A navigation menu uses the <nav> tag with anchor links.
A background image is set on the <body> using CSS background-image.
We make the image cover the full screen with background-size: cover.

SAMPLE ANSWER:

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>My Website</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      background-image: url('background.jpg');
      background-size: cover;
      background-repeat: no-repeat;
      background-position: center;
      font-family: Arial, sans-serif;
      min-height: 100vh;
    }

    nav {
      background-color: rgba(0, 0, 0, 0.75);
      padding: 15px 30px;
      display: flex;
      gap: 20px;
    }

    nav a {
      color: white;
      text-decoration: none;
      font-size: 18px;
      font-weight: bold;
    }

    nav a:hover {
      color: #FFD700;
    }

    .hero {
      color: white;
      text-align: center;
      padding: 100px 20px;
    }

    .hero h1 {
      font-size: 48px;
    }
  </style>
</head>
<body>

  <nav>
    <a href="#">Home</a>
    <a href="#">About</a>
    <a href="#">Services</a>
    <a href="#">Contact</a>
  </nav>

  <div class="hero">
    <h1>Welcome to My Website</h1>
    <p>A simple site with a nav menu and background image.</p>
  </div>

</body>
</html>`,
  },
  {
    qNum: "Q1b-I/II/III/IV",
    marks: 10,
    topic: "HTML + CSS",
    question: "Design a webpage with: (I) A header section with an ID, (II) Multiple paragraphs with different classes, (III) A button with a specific class, (IV) Use CSS to apply unique styles to each element based on its class or ID.",
    answer: `EXPLANATION:
- ID selector in CSS uses # (e.g. #main-header)
- Class selector uses . (e.g. .intro-text)
- Each element gets unique CSS via its class or ID

SAMPLE ANSWER:

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Styled Page</title>
  <style>
    /* Part I — header styled by its ID */
    #main-header {
      background-color: #003366;
      color: white;
      padding: 20px;
      text-align: center;
      font-size: 28px;
    }

    /* Part II — each paragraph class has unique style */
    .intro-text {
      color: #333333;
      font-size: 16px;
      line-height: 1.7;
      margin: 15px 25px;
    }

    .highlight-text {
      color: #cc0000;
      font-weight: bold;
      font-size: 16px;
      margin: 15px 25px;
      background-color: #fff5f5;
      padding: 8px;
      border-left: 4px solid #cc0000;
    }

    /* Part III — button styled by its class */
    .action-btn {
      background-color: #28a745;
      color: white;
      border: none;
      padding: 12px 28px;
      font-size: 16px;
      border-radius: 6px;
      cursor: pointer;
      display: block;
      margin: 20px auto;
    }

    .action-btn:hover {
      background-color: #218838;
    }
  </style>
</head>
<body>

  <!-- Part I: header with ID -->
  <header id="main-header">
    Nigerian Army University, Biu
  </header>

  <!-- Part II: paragraphs with different classes -->
  <p class="intro-text">
    Welcome to the Department of Computer Science.
    We offer quality computing education.
  </p>

  <p class="highlight-text">
    Admission is ongoing — apply now!
  </p>

  <!-- Part III: button with a class -->
  <button class="action-btn">Apply Now</button>

</body>
</html>`,
  },
  {
    qNum: "Q1 (JS Event)",
    marks: 8,
    topic: "JavaScript",
    question: "Write a JavaScript code snippet that uses the onmouseover event to change the background colour or text of an HTML element when a mouse pointer is moved over it.",
    answer: `EXPLANATION:
- onmouseover fires when mouse enters the element
- onmouseout fires when mouse leaves
- We use document.getElementById() to grab the element
- Then change .style.backgroundColor and .innerHTML

SAMPLE ANSWER:

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Mouse Over Event</title>
  <style>
    #myBox {
      width: 300px;
      height: 150px;
      background-color: lightblue;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 20px;
      font-weight: bold;
      border: 2px solid #333;
      margin: 50px auto;
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.3s ease;
    }
  </style>
</head>
<body>

  <div id="myBox"
       onmouseover="changeStyle()"
       onmouseout="resetStyle()">
    Hover over me!
  </div>

  <script>
    function changeStyle() {
      const box = document.getElementById("myBox");
      box.style.backgroundColor = "orange";
      box.innerHTML = "Mouse is HERE!";
    }

    function resetStyle() {
      const box = document.getElementById("myBox");
      box.style.backgroundColor = "lightblue";
      box.innerHTML = "Hover over me!";
    }
  </script>

</body>
</html>`,
  },

  // ═══════════════════════════════════════════════════════════════
  // Q2
  // ═══════════════════════════════════════════════════════════════
  {
    qNum: "Q2a",
    marks: 7,
    topic: "HTML + CSS",
    question: "Create an HTML table with 3 rows and 4 columns, and style it using CSS. Provide both the HTML code for the table structure and the CSS code for styling.",
    answer: `EXPLANATION:
- <table> wraps everything
- <tr> = table row
- <th> = table header (bold, centred by default)
- <td> = table data cell
- CSS: border-collapse merges double borders into one clean line
- nth-child(even) adds alternating row colour

SAMPLE ANSWER:

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Styled Table</title>
  <style>
    table {
      width: 70%;
      border-collapse: collapse;
      margin: 30px auto;
      font-family: Arial, sans-serif;
    }

    th {
      background-color: #003366;
      color: white;
      padding: 12px 15px;
      text-align: center;
    }

    td {
      padding: 10px 15px;
      text-align: center;
      border: 1px solid #cccccc;
    }

    tr:nth-child(even) {
      background-color: #f2f2f2;
    }

    tr:hover {
      background-color: #d6eaf8;
    }
  </style>
</head>
<body>

  <table>
    <tr>
      <th>Name</th>
      <th>Age</th>
      <th>Course</th>
      <th>Grade</th>
    </tr>
    <tr>
      <td>Ahmed Musa</td>
      <td>21</td>
      <td>Computer Science</td>
      <td>A</td>
    </tr>
    <tr>
      <td>Fatima Ali</td>
      <td>22</td>
      <td>Software Engineering</td>
      <td>B</td>
    </tr>
  </table>

</body>
</html>`,
  },
  {
    qNum: "Q2b",
    marks: 2,
    topic: "HTML",
    question: "How do you add video and audio elements to an HTML webpage? Provide code snippets for both.",
    answer: `EXPLANATION:
HTML5 introduced <video> and <audio> tags natively.
The controls attribute adds play/pause/volume buttons.
Always provide a fallback message for old browsers.

SAMPLE ANSWER:

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Media Elements</title>
</head>
<body>

  <h2>Video Element</h2>
  <video width="640" height="360" controls>
    <source src="myvideo.mp4" type="video/mp4">
    Your browser does not support the video tag.
  </video>

  <h2>Audio Element</h2>
  <audio controls>
    <source src="myaudio.mp3" type="audio/mpeg">
    Your browser does not support the audio tag.
  </audio>

</body>
</html>

KEY ATTRIBUTES:
- controls   → shows play, pause, volume buttons
- autoplay   → starts playing automatically on load
- loop       → replays when it reaches the end
- muted      → starts without sound
- width/height → sets video dimensions (video only)`,
  },
  {
    qNum: "Q2c",
    marks: 6,
    topic: "CSS",
    question: "Explain the three types of CSS styling with examples: (I) Inline CSS, (II) Internal CSS (Embedded CSS), (III) External CSS.",
    answer: `EXPLANATION:
The three types differ in WHERE you write the CSS.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
I. INLINE CSS — written directly inside the HTML tag
   Using the style="..." attribute.
   ✅ Good for single quick changes
   ❌ Hard to maintain on large sites

Example:
<p style="color: red; font-size: 18px; font-weight: bold;">
  This paragraph is styled with inline CSS.
</p>

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
II. INTERNAL CSS (Embedded) — written in a <style>
    tag inside the <head> section of the HTML file.
    ✅ Good for styling a single page

Example:
<head>
  <style>
    p {
      color: blue;
      font-size: 16px;
    }
    h1 {
      background-color: navy;
      color: white;
      padding: 10px;
    }
  </style>
</head>

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
III. EXTERNAL CSS — written in a separate .css file
     and linked to the HTML using the <link> tag.
     ✅ BEST PRACTICE — one file styles many pages

In HTML file:
<head>
  <link rel="stylesheet" href="styles.css">
</head>

In styles.css file:
p {
  color: green;
  font-size: 16px;
  line-height: 1.6;
}
h1 {
  font-family: Georgia, serif;
  color: #003366;
}`,
  },

  // ═══════════════════════════════════════════════════════════════
  // Q3
  // ═══════════════════════════════════════════════════════════════
  {
    qNum: "Q3a",
    marks: 8,
    topic: "JavaScript",
    question: "Write a JavaScript code that uses the modulus operator (%) to find the remainder of two numbers input by the user through an HTML form.",
    answer: `EXPLANATION:
- The modulus operator % returns the REMAINDER after division
- Example: 10 % 3 = 1 (because 10 ÷ 3 = 3 remainder 1)
- We read the values from input fields using .value
- parseFloat() converts string input into a number

SAMPLE ANSWER:

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Modulus Calculator</title>
  <style>
    body { font-family: Arial, sans-serif; padding: 30px; }
    input { padding: 8px; margin: 5px 0; width: 200px; display: block; }
    button { padding: 10px 24px; background: #003366;
             color: white; border: none; border-radius: 5px;
             cursor: pointer; margin-top: 10px; }
    #result { margin-top: 15px; font-size: 18px;
              font-weight: bold; color: #003366; }
  </style>
</head>
<body>

  <h2>Modulus Remainder Calculator</h2>

  <label>First Number:</label>
  <input type="number" id="num1" placeholder="e.g. 10">

  <label>Second Number:</label>
  <input type="number" id="num2" placeholder="e.g. 3">

  <button onclick="findRemainder()">Find Remainder</button>

  <p id="result"></p>

  <script>
    function findRemainder() {
      const num1 = parseFloat(document.getElementById("num1").value);
      const num2 = parseFloat(document.getElementById("num2").value);
      const resultEl = document.getElementById("result");

      if (isNaN(num1) || isNaN(num2)) {
        resultEl.textContent = "Please enter valid numbers.";
        resultEl.style.color = "red";
        return;
      }

      if (num2 === 0) {
        resultEl.textContent = "Error: Cannot divide by zero!";
        resultEl.style.color = "red";
        return;
      }

      const remainder = num1 % num2;
      resultEl.textContent =
        num1 + " % " + num2 + " = " + remainder;
      resultEl.style.color = "#003366";
    }
  </script>

</body>
</html>`,
  },
  {
    qNum: "Q3b",
    marks: 7,
    topic: "JavaScript",
    question: "Write a JavaScript code that uses prompt() to collect user input, stores it in an array, and then displays the array elements.",
    answer: `EXPLANATION:
- prompt() opens a dialog box asking the user for input
- We use a for loop to call prompt() multiple times
- push() adds each input to the array
- forEach() or a loop displays each element on the page

SAMPLE ANSWER:

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Array with Prompt</title>
  <style>
    body { font-family: Arial, sans-serif; padding: 30px; }
    button { padding: 10px 24px; background: #003366;
             color: white; border: none; border-radius: 5px;
             cursor: pointer; }
    #output { margin-top: 20px; }
    #output li { padding: 6px; font-size: 16px; }
  </style>
</head>
<body>

  <h2>Collect Names Using Prompt</h2>
  <button onclick="collectInput()">Start Entering Names</button>
  <div id="output"></div>

  <script>
    function collectInput() {
      const names = [];

      const count = parseInt(
        prompt("How many names do you want to enter?")
      );

      if (isNaN(count) || count <= 0) {
        alert("Please enter a valid number.");
        return;
      }

      for (let i = 0; i < count; i++) {
        const name = prompt("Enter name " + (i + 1) + ":");
        names.push(name);
      }

      // Display all elements in the array
      let html = "<h3>Names entered:</h3><ul>";

      names.forEach((name, index) => {
        html += "<li><strong>" + (index + 1) + ".</strong> "
                + name + "</li>";
      });

      html += "</ul>";
      html += "<p><strong>Array length:</strong> "
              + names.length + "</p>";

      document.getElementById("output").innerHTML = html;
    }
  </script>

</body>
</html>`,
  },

  // ═══════════════════════════════════════════════════════════════
  // Q4
  // ═══════════════════════════════════════════════════════════════
  {
    qNum: "Q4a-I",
    marks: 4,
    topic: "JavaScript",
    question: "Create a JavaScript program that demonstrates the use of Date functions.",
    answer: `EXPLANATION:
- new Date() creates a Date object with the current date and time
- Methods like getFullYear(), getMonth() extract parts of the date
- IMPORTANT: getMonth() returns 0–11, so add 1 for the real month

SAMPLE ANSWER:

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Date Functions</title>
  <style>
    body { font-family: Arial, sans-serif; padding: 30px; }
    .date-box { background: #f0f4ff; padding: 15px;
                border-radius: 8px; margin-top: 15px; }
    .date-box p { margin: 6px 0; font-size: 16px; }
    span.val { font-weight: bold; color: #003366; }
    button { padding: 10px 24px; background: #003366;
             color: white; border: none; border-radius: 5px;
             cursor: pointer; }
  </style>
</head>
<body>

  <h2>JavaScript Date Functions</h2>
  <button onclick="showDate()">Show Current Date &amp; Time</button>
  <div class="date-box" id="output"></div>

  <script>
    function showDate() {
      const now = new Date();

      const year    = now.getFullYear();
      const month   = now.getMonth() + 1;  // ⚠️ Add 1 (0-indexed)
      const day     = now.getDate();
      const hours   = now.getHours();
      const minutes = now.getMinutes();
      const seconds = now.getSeconds();

      const days = ["Sunday","Monday","Tuesday",
                    "Wednesday","Thursday","Friday","Saturday"];
      const dayName = days[now.getDay()];

      document.getElementById("output").innerHTML =
        "<p>Full Date: <span class='val'>" + now.toLocaleDateString() + "</span></p>" +
        "<p>Year: <span class='val'>" + year + "</span></p>" +
        "<p>Month: <span class='val'>" + month + "</span></p>" +
        "<p>Day of Month: <span class='val'>" + day + "</span></p>" +
        "<p>Day of Week: <span class='val'>" + dayName + "</span></p>" +
        "<p>Hours: <span class='val'>" + hours + "</span></p>" +
        "<p>Minutes: <span class='val'>" + minutes + "</span></p>" +
        "<p>Seconds: <span class='val'>" + seconds + "</span></p>" +
        "<p>Full Time: <span class='val'>" + now.toLocaleTimeString() + "</span></p>";
    }
  </script>

</body>
</html>`,
  },
  {
    qNum: "Q4a-II",
    marks: 4,
    topic: "JavaScript",
    question: "Create a JavaScript program that demonstrates the use of Math functions.",
    answer: `EXPLANATION:
- Math is a built-in JS object with mathematical constants and methods
- Math.PI → the value of π (3.14159...)
- Math.random() → random decimal between 0 and 0.9999
- Math.floor() rounds DOWN, Math.ceil() rounds UP

SAMPLE ANSWER:

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Math Functions</title>
  <style>
    body { font-family: Arial, sans-serif; padding: 30px; }
    table { border-collapse: collapse; margin-top: 15px; width: 100%; }
    th { background: #003366; color: white; padding: 10px; }
    td { padding: 10px; border: 1px solid #ccc; }
    tr:nth-child(even) { background: #f2f2f2; }
    button { padding: 10px 24px; background: #003366;
             color: white; border: none; border-radius: 5px;
             cursor: pointer; }
  </style>
</head>
<body>

  <h2>JavaScript Math Functions</h2>
  <button onclick="showMath()">Show Math Results</button>
  <div id="output"></div>

  <script>
    function showMath() {
      const results = [
        ["Math.PI",             Math.PI],
        ["Math.sqrt(64)",       Math.sqrt(64)],
        ["Math.pow(2, 8)",      Math.pow(2, 8)],
        ["Math.abs(-15)",       Math.abs(-15)],
        ["Math.round(4.7)",     Math.round(4.7)],
        ["Math.floor(4.9)",     Math.floor(4.9)],
        ["Math.ceil(4.1)",      Math.ceil(4.1)],
        ["Math.max(3, 7, 2)",   Math.max(3, 7, 2)],
        ["Math.min(3, 7, 2)",   Math.min(3, 7, 2)],
        ["Math.random()",       Math.random().toFixed(4)],
        ["Random 1–10",
         Math.floor(Math.random() * 10) + 1],
      ];

      let html = "<table><tr><th>Expression</th><th>Result</th></tr>";
      results.forEach(([expr, val]) => {
        html += "<tr><td>" + expr + "</td><td><strong>"
                + val + "</strong></td></tr>";
      });
      html += "</table>";

      document.getElementById("output").innerHTML = html;
    }
  </script>

</body>
</html>`,
  },
  {
    qNum: "Q4 (Grade Calc)",
    marks: 7,
    topic: "JavaScript",
    question: "Create a grade calculator in JavaScript that takes user input for marks and outputs the corresponding grade using a switch statement.",
    answer: `EXPLANATION:
- We divide the score by 10 and use Math.floor() to get the "tens digit"
- This digit becomes the switch key (9→A, 8→B, 7→C etc.)
- case 10 and case 9 share the same output (both are A)
- Every case must end with break to stop falling through

SAMPLE ANSWER:

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Grade Calculator</title>
  <style>
    body { font-family: Arial, sans-serif; padding: 30px; }
    input { padding: 10px; font-size: 16px;
            width: 180px; margin-right: 10px; }
    button { padding: 10px 24px; background: #003366;
             color: white; border: none; border-radius: 5px;
             font-size: 16px; cursor: pointer; }
    #result { margin-top: 20px; font-size: 22px;
              font-weight: bold; color: #003366; }
  </style>
</head>
<body>

  <h2>Grade Calculator</h2>
  <label>Enter Score (0–100):</label><br><br>
  <input type="number" id="score" min="0" max="100"
         placeholder="e.g. 75">
  <button onclick="calculateGrade()">Get Grade</button>
  <p id="result"></p>

  <script>
    function calculateGrade() {
      const score = parseInt(
        document.getElementById("score").value
      );
      const resultEl = document.getElementById("result");

      if (isNaN(score) || score < 0 || score > 100) {
        resultEl.textContent = "Enter a valid score (0–100).";
        resultEl.style.color = "red";
        return;
      }

      const key = Math.floor(score / 10);
      let grade;

      switch (key) {
        case 10:
        case 9:
          grade = "A — Excellent (70–100)";
          break;
        case 8:
          grade = "B — Very Good (80–89)";
          break;
        case 7:
          grade = "C — Good (70–79)";
          break;
        case 6:
          grade = "D — Pass (60–69)";
          break;
        case 5:
          grade = "E — Poor Pass (50–59)";
          break;
        default:
          grade = "F — Fail (Below 50)";
      }

      resultEl.textContent = "Score: " + score
                             + " → Grade: " + grade;
      resultEl.style.color = "#003366";
    }
  </script>

</body>
</html>`,
  },

  // ═══════════════════════════════════════════════════════════════
  // Q5
  // ═══════════════════════════════════════════════════════════════
  {
    qNum: "Q5a (Fix Odd Numbers)",
    marks: 7,
    topic: "JavaScript",
    question: "Fix the JavaScript code below to correctly output odd numbers from 0–9:\ncount=2, while(count>10){ document.write('count + <br/>'), count++; }",
    answer: `EXPLANATION — THE 4 BUGS:
Bug 1: count = 2  →  should be 1 (first odd number)
Bug 2: while (count > 10)  →  condition is backwards!
        should be while (count <= 9)
Bug 3: document.write("count + ...")  →  count is INSIDE
        the string quotes so it prints the word "count"
        not the value. Move count OUTSIDE the quotes.
Bug 4: count++  →  increments by 1, giving all numbers.
        Must be count += 2 to skip even numbers.

FIXED CODE:

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Odd Numbers</title>
</head>
<body>

  <script type="text/javascript">
    let count = 1;                     // Fix 1: start at 1

    document.write("Odd numbers:<br>");

    while (count <= 9) {               // Fix 2: <= 9
      document.write(count + "<br>"); // Fix 3: count outside quotes
      count += 2;                      // Fix 4: step by 2
    }

    document.write("Loop stopped!");
  </script>

</body>
</html>

OUTPUT:
Odd numbers:
1
3
5
7
9
Loop stopped!`,
  },
  {
    qNum: "Q5b",
    marks: 8,
    topic: "JavaScript",
    question: "Create a JavaScript code snippet that demonstrates the use of: (I) do...while loop, (II) for loop.",
    answer: `EXPLANATION:
FOR LOOP — used when you know HOW MANY times to loop.
  Syntax:
  <script>
  for (initialise; condition; update) { ... }
  </script>

DO...WHILE LOOP — executes the block AT LEAST ONCE,
  then checks the condition. Even if the condition is
  false from the start, it runs once.
  Syntax:
  <script>
  do { ... } while (condition);
  </script>


SAMPLE ANSWER:

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Loops Demo</title>
  <style>
    body { font-family: Arial, sans-serif; padding: 30px; }
    .box { background: #f0f4ff; padding: 15px;
           border-radius: 8px; margin: 15px 0; }
    h3 { color: #003366; }
    button { padding: 10px 20px; background: #003366;
             color: white; border: none; border-radius: 5px;
             cursor: pointer; margin: 5px; }
  </style>
</head>
<body>

  <h2>Loop Demonstrations</h2>
  <button onclick="showForLoop()">Run For Loop</button>
  <button onclick="showDoWhile()">Run Do...While Loop</button>
  <div class="box" id="output"></div>

  <script>
    // ── I. FOR LOOP ─────────────────────────────────
    function showForLoop() {
      let output = "<h3>FOR Loop (1 to 5):</h3>";

      for (let i = 1; i <= 5; i++) {
        output += "Iteration: " + i + "<br>";
      }

      output += "<br><h3>FOR Loop — Even numbers 2–10:</h3>";
      for (let i = 2; i <= 10; i += 2) {
        output += i + " ";
      }

      document.getElementById("output").innerHTML = output;
    }

    // ── II. DO...WHILE LOOP ─────────────────────────
    function showDoWhile() {
      let output = "<h3>DO...WHILE Loop (1 to 5):</h3>";
      let count = 1;

      do {
        output += "Count: " + count + "<br>";
        count++;
      } while (count <= 5);

      // KEY POINT: runs at least once even if false
      output += "<br><h3>DO...WHILE with false condition:</h3>";
      let x = 100;
      do {
        output += "This ran ONCE even though x=100 > 5<br>";
        x++;
      } while (x <= 5);

      document.getElementById("output").innerHTML = output;
    }
  </script>

</body>
</html>`,
  },

  // ═══════════════════════════════════════════════════════════════
  // Q5 (page 2) — Functions
  // ═══════════════════════════════════════════════════════════════
  {
    qNum: "Q5a (Functions)",
    marks: 3,
    topic: "JavaScript",
    question: "What is a function? (3 marks)",
    answer: `DEFINITION (write all 3 points for full marks):

A function is a reusable block of code that is designed
to perform a specific task. It only executes when it is
called (invoked). Functions help avoid code repetition
and make programs more organised and maintainable.

KEY POINTS TO MENTION:
1. A function is a named, reusable block of code
2. It runs only when called/invoked
3. It can accept parameters (inputs) and return a value

SYNTAX:
<script>
function functionName(parameter1, parameter2) {
  // code to execute
  return value;  // optional
}
</script>

EXAMPLE:
<script>
function addNumbers(a, b) {
  return a + b;
}

const result = addNumbers(5, 3);  // result = 8
</script>`,
  },
  {
    qNum: "Q5b (Functions)",
    marks: 7,
    topic: "JavaScript",
    question: "Create a JavaScript function that outputs 'Hello Mr Luwani Ishaya' when invoked. Then create an HTML Button that calls this function when clicked.",
    answer: `EXPLANATION:
- Define the function using the function keyword
- The function uses alert() to display the message
- The HTML button uses onclick="functionName()" to call it

SAMPLE ANSWER:

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Function with Button</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      text-align: center;
      padding: 60px;
    }

    #greetBtn {
      background-color: #003366;
      color: white;
      padding: 14px 30px;
      font-size: 18px;
      border: none;
      border-radius: 8px;
      cursor: pointer;
    }

    #greetBtn:hover {
      background-color: #002244;
    }
  </style>
</head>
<body>

  <h2>Click the button to greet</h2>

  <!-- HTML button that calls the function on click -->
  <button id="greetBtn" onclick="greetUser()">
    Say Hello
  </button>

  <script>
    // JavaScript function that outputs the greeting
    function greetUser() {
      alert("Hello Mr Luwani Ishaya");
    }
  </script>

</body>
</html>`,
  },
  {
    qNum: "Q5c",
    marks: 5,
    topic: "JavaScript",
    question: "Differentiate between local and global variables. (5 marks)",
    answer: `DIFFERENCE BETWEEN LOCAL AND GLOBAL VARIABLES:

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
GLOBAL VARIABLE:
- Declared OUTSIDE any function
- Accessible from ANYWHERE in the script
- Exists for the entire duration of the script

LOCAL VARIABLE:
- Declared INSIDE a function
- Only accessible WITHIN that function
- Created when the function is called and
  destroyed when the function finishes

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
CODE EXAMPLE:

<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><title>Variables</title></head>
<body>
<script>
  // GLOBAL variable — declared outside any function
  let globalVar = "I am a GLOBAL variable";

  function demonstrateScope() {
    // LOCAL variable — declared inside the function
    let localVar = "I am a LOCAL variable";

    // Both accessible INSIDE the function:
    document.write(globalVar + "<br>");  // ✅ Works
    document.write(localVar + "<br>");   // ✅ Works
  }

  demonstrateScope();

  // Only global accessible OUTSIDE the function:
  document.write(globalVar + "<br>");    // ✅ Works
  // document.write(localVar);           // ❌ ReferenceError!
</script>
</body>
</html>

SUMMARY TABLE:
Feature       | Global Variable     | Local Variable
Declared      | Outside functions   | Inside a function
Accessible    | Everywhere          | Only in that function
Lifetime      | Whole script        | Only during function call`,
  },

  // ═══════════════════════════════════════════════════════════════
  // Q6
  // ═══════════════════════════════════════════════════════════════
  {
    qNum: "Q6a",
    marks: 8,
    topic: "JavaScript",
    question: "Create a JavaScript code snippet that demonstrates the use of the three logical operators: AND(&&), OR(||) and NOT(!). Show examples of how each can be used in a conditional statement.",
    answer: `EXPLANATION:
AND (&&) → BOTH conditions must be TRUE
OR  (||) → AT LEAST ONE condition must be TRUE
NOT (!)  → REVERSES the boolean value

SAMPLE ANSWER:

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Logical Operators</title>
  <style>
    body { font-family: Arial, sans-serif; padding: 30px; }
    .result { background: #f0f4ff; padding: 12px;
              border-radius: 6px; margin: 8px 0;
              font-size: 15px; }
    .true  { border-left: 4px solid #16a34a; }
    .false { border-left: 4px solid #dc2626; }
    button { padding: 10px 20px; background: #003366;
             color: white; border: none; border-radius: 5px;
             cursor: pointer; }
  </style>
</head>
<body>

  <h2>Logical Operators Demo</h2>
  <button onclick="runDemo()">Run Demo</button>
  <div id="output"></div>

  <script>
    function runDemo() {
      const age     = 20;
      const hasID   = true;
      const isBanned = false;

      let html = "";

      // ── AND (&&): BOTH must be true ─────────────
      if (age >= 18 && hasID === true) {
        html += "<div class='result true'>" +
          "AND (&&): Age is 18+ AND has ID → ACCESS GRANTED ✅" +
          "</div>";
      } else {
        html += "<div class='result false'>" +
          "AND (&&): Condition failed ❌</div>";
      }

      // ── OR (||): at least ONE must be true ──────
      if (age >= 18 || hasID === true) {
        html += "<div class='result true'>" +
          "OR (||): Age >= 18 OR has ID → ACCESS GRANTED ✅" +
          "</div>";
      } else {
        html += "<div class='result false'>" +
          "OR (||): Condition failed ❌</div>";
      }

      // ── NOT (!): reverses the condition ─────────
      if (!isBanned) {
        html += "<div class='result true'>" +
          "NOT (!): isBanned is false → !isBanned = true → NOT BANNED ✅" +
          "</div>";
      } else {
        html += "<div class='result false'>" +
          "NOT (!): User is banned ❌</div>";
      }

      // ── COMBINED example ─────────────────────────
      if (age >= 18 && hasID && !isBanned) {
        html += "<div class='result true'>" +
          "COMBINED: Age OK AND has ID AND NOT banned → FULL ACCESS ✅" +
          "</div>";
      } else {
        html += "<div class='result false'>" +
          "COMBINED: Access Denied ❌</div>";
      }

      document.getElementById("output").innerHTML = html;
    }
  </script>

</body>
</html>`,
  },
  {
    qNum: "Q6b",
    marks: 8,
    topic: "JavaScript",
    question: "Write a JavaScript function to validate the email input, checking for the presence of '@'. If the '@' symbol is missing, display an error message and prevent form submission.",
    answer: `EXPLANATION:
- indexOf("@") returns -1 if @ is NOT found in the string
- Return false from the onsubmit handler to block submission
- e.preventDefault() is the modern way to stop form submission
- We give visual feedback by changing the message colour

SAMPLE ANSWER:

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Email Validation</title>
  <style>
    body { font-family: Arial, sans-serif; padding: 30px; }
    form { max-width: 400px; }
    input[type="text"] {
      width: 100%; padding: 10px; font-size: 16px;
      border: 2px solid #ccc; border-radius: 5px;
      margin: 8px 0 12px 0;
    }
    input.error-border { border-color: #dc2626; }
    input.valid-border  { border-color: #16a34a; }
    button {
      padding: 10px 24px; background: #003366;
      color: white; border: none; border-radius: 5px;
      font-size: 16px; cursor: pointer;
    }
    #errorMsg {
      font-size: 14px; font-weight: bold;
      margin-top: 8px;
    }
  </style>
</head>
<body>

  <h2>Email Validation Form</h2>

  <form onsubmit="return validateEmail()">
    <label for="email">Email Address:</label>
    <input type="text" id="email"
           placeholder="Enter your email address">
    <p id="errorMsg"></p>
    <button type="submit">Submit Form</button>
  </form>

  <script>
    function validateEmail() {
      const emailInput = document.getElementById("email");
      const email      = emailInput.value.trim();
      const msgEl      = document.getElementById("errorMsg");

      // Check if @ symbol exists
      if (email.indexOf("@") === -1) {
        msgEl.textContent = "❌ Invalid email — '@' symbol is missing!";
        msgEl.style.color = "#dc2626";
        emailInput.classList.add("error-border");
        emailInput.classList.remove("valid-border");
        return false;  // PREVENTS form submission
      }

      // Also check email is not empty
      if (email === "") {
        msgEl.textContent = "❌ Email field cannot be empty.";
        msgEl.style.color = "#dc2626";
        return false;
      }

      // Valid email
      msgEl.textContent = "✅ Email is valid! Form submitted.";
      msgEl.style.color = "#16a34a";
      emailInput.classList.add("valid-border");
      emailInput.classList.remove("error-border");
      return true;  // ALLOWS form submission
    }
  </script>

</body>
</html>`,
  },

  // ═══════════════════════════════════════════════════════════════
  // Q7
  // ═══════════════════════════════════════════════════════════════
  {
    qNum: "Q7a",
    marks: 8,
    topic: "JavaScript",
    question: "Create a JavaScript code snippet that will output: Level without SIWES, Level 1, Level 2, Level 4, Level 5.",
    answer: `EXPLANATION:
Notice that Level 3 is MISSING — this is the SIWES
(industrial training) year, so there is no academic level 3.

APPROACH 1: Using an array of strings directly
APPROACH 2: Using a for loop with switch to skip Level 3

SAMPLE ANSWER:

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>University Levels</title>
  <style>
    body { font-family: Arial, sans-serif; padding: 30px; }
    ul { list-style: none; padding: 0; }
    ul li {
      padding: 10px 16px; margin: 6px 0;
      background: #f0f4ff;
      border-left: 4px solid #003366;
      border-radius: 4px; font-size: 16px;
    }
    button { padding: 10px 20px; background: #003366;
             color: white; border: none; border-radius: 5px;
             cursor: pointer; margin: 5px; }
  </style>
</head>
<body>

  <h2>University Academic Levels</h2>
  <button onclick="showLevels()">Show Levels</button>
  <div id="output"></div>

  <script>
    function showLevels() {
      let html = "<ul>";

      // ── Method 1: Using switch to skip Level 3 ──
      html += "<li>Level without SIWES</li>";

      for (let level = 1; level <= 5; level++) {
        switch (level) {
          case 3:
            // Level 3 = SIWES — skip it
            break;
          default:
            html += "<li>Level " + level + "</li>";
        }
      }

      html += "</ul>";

      // ── Method 2: Direct array approach ─────────
      const levels = [
        "Level without SIWES",
        "Level 1",
        "Level 2",
        "Level 4",
        "Level 5"
      ];

      html += "<h3>Array approach:</h3><ul>";
      levels.forEach(lvl => {
        html += "<li>" + lvl + "</li>";
      });
      html += "</ul>";

      document.getElementById("output").innerHTML = html;
    }
  </script>

</body>
</html>`,
  },
  {
    qNum: "Q7b",
    marks: 7,
    topic: "JavaScript",
    question: "Create a JavaScript code snippet that illustrates the difference between the break and continue statements in loops, highlighting their distinct behaviour.",
    answer: `EXPLANATION:
break    → EXITS the loop completely. No more iterations.
continue → SKIPS only the CURRENT iteration. Loop continues.

This is a common exam question — make sure to show both
and explain the different output clearly.

SAMPLE ANSWER:

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>break vs continue</title>
  <style>
    body { font-family: Arial, sans-serif; padding: 30px; }
    .box {
      background: #f9fafb; border: 1px solid #ccc;
      border-radius: 8px; padding: 15px; margin: 15px 0;
    }
    .box h3 { margin-top: 0; color: #003366; }
    .output { font-family: monospace; font-size: 15px;
              line-height: 1.8; }
    .skipped { color: #dc2626; text-decoration: line-through; }
    .stopped { color: #888; font-style: italic; }
    button { padding: 10px 20px; background: #003366;
             color: white; border: none; border-radius: 5px;
             cursor: pointer; margin: 5px; }
  </style>
</head>
<body>

  <h2>break vs continue in Loops</h2>
  <button onclick="showBreak()">Show BREAK</button>
  <button onclick="showContinue()">Show CONTINUE</button>

  <div class="box" id="breakOutput" style="display:none">
    <h3>BREAK — stops the loop at 5</h3>
    <div class="output" id="breakContent"></div>
    <p><em>break exits the loop completely when i = 5</em></p>
  </div>

  <div class="box" id="continueOutput" style="display:none">
    <h3>CONTINUE — skips 5, loop carries on</h3>
    <div class="output" id="continueContent"></div>
    <p><em>continue skips only i = 5, rest of loop runs</em></p>
  </div>

  <script>
    // ── BREAK: exits loop entirely ────────────────
    function showBreak() {
      let html = "";

      for (let i = 1; i <= 10; i++) {
        if (i === 5) {
          html += "<span class='stopped'>→ i=5: BREAK hit! Loop exits completely.</span><br>";
          break;  // Loop ends here
        }
        html += "i = " + i + "<br>";
      }

      html += "<span class='stopped'>Code after loop continues...</span>";

      document.getElementById("breakContent").innerHTML = html;
      document.getElementById("breakOutput").style.display = "block";
    }

    // ── CONTINUE: skips current iteration ────────
    function showContinue() {
      let html = "";

      for (let i = 1; i <= 10; i++) {
        if (i === 5) {
          html += "<span class='skipped'>i = 5 (SKIPPED by continue)</span><br>";
          continue;  // Skip 5, go to next iteration
        }
        html += "i = " + i + "<br>";
      }

      document.getElementById("continueContent").innerHTML = html;
      document.getElementById("continueOutput").style.display = "block";
    }
  </script>

</body>
</html>

KEY DIFFERENCE SUMMARY:
break    → Output: 1, 2, 3, 4  (stops before 5)
continue → Output: 1, 2, 3, 4, 6, 7, 8, 9, 10 (skips 5 only)`,
  },
];

// ─── TOPIC COLOURS ────────────────────────────────────────────────────────────
const topicStyle = {
  "HTML + CSS": { bg: "#fff3f0", border: "#E44D26", badge: "#E44D26" },
  "HTML":       { bg: "#fff3f0", border: "#E44D26", badge: "#E44D26" },
  "CSS":        { bg: "#f0f4ff", border: "#264DE4", badge: "#264DE4" },
  "JavaScript": { bg: "#fffde7", border: "#C8A000", badge: "#856400" },
};

// ─── COMPONENT ────────────────────────────────────────────────────────────────
export function SummaryQuestions() {
  const [open, setOpen] = useState(null);
  const [filter, setFilter] = useState("All");

  const filters = ["All", "HTML + CSS", "HTML", "CSS", "JavaScript"];
  const filtered = filter === "All"
    ? examQuestions
    : examQuestions.filter(q => q.topic === filter);

  const ts = (topic) => topicStyle[topic] || topicStyle["JavaScript"];

  return (
    <div style={{
      fontFamily: "'Georgia', serif",
      minHeight: "100vh",
      background: "#F8F8F6",
      color: "#1C1C1A",
    }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #0f172a 0%, #1a3a5c 100%)",
        padding: "30px 20px 24px",
        textAlign: "center",
      }}>
        <div style={{ fontSize: 11, letterSpacing: 4, color: "#7dd3fc", fontFamily: "monospace", marginBottom: 6 }}>
          NAUB · CSC 211/212 · END OF SEMESTER EXAM PREP
        </div>
        <h1 style={{ margin: 0, fontSize: 24, fontWeight: 800, color: "#f1f5f9" }}>
          Expected Questions & Sample Answers
        </h1>
        <p style={{ margin: "8px 0 0", fontSize: 13, color: "#64748b" }}>
          Based directly on your uploaded past exam paper · All JS shown in full HTML context
        </p>
      </div>

      {/* Filter bar */}
      <div style={{
        background: "#fff",
        borderBottom: "1px solid #e5e7eb",
        padding: "14px 16px",
        display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "center",
      }}>
        {filters.map(f => (
          <button key={f} onClick={() => { setFilter(f); setOpen(null); }} style={{
            padding: "7px 16px", borderRadius: 20,
            border: `1.5px solid ${filter === f ? "#0f172a" : "#d1d5db"}`,
            background: filter === f ? "#0f172a" : "#fff",
            color: filter === f ? "#fff" : "#555",
            fontSize: 12, fontWeight: 700, cursor: "pointer",
            fontFamily: "monospace", transition: "all 0.2s",
          }}>{f}</button>
        ))}
        <span style={{ fontSize: 12, color: "#9ca3af", alignSelf: "center", fontFamily: "monospace" }}>
          {filtered.length} question{filtered.length !== 1 ? "s" : ""}
        </span>
      </div>

      {/* Questions */}
      <div style={{ maxWidth: 860, margin: "0 auto", padding: "24px 16px 60px" }}>
        {filtered.map((q, i) => {
          const style = ts(q.topic);
          const isOpen = open === i;
          return (
            <div key={i} style={{
              marginBottom: 14,
              borderRadius: 12,
              overflow: "hidden",
              border: `1.5px solid ${isOpen ? style.border : "#e5e7eb"}`,
              boxShadow: isOpen ? `0 4px 20px ${style.border}22` : "0 1px 3px rgba(0,0,0,0.06)",
              transition: "all 0.25s",
            }}>
              {/* Question header */}
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                style={{
                  width: "100%", display: "flex", justifyContent: "space-between",
                  alignItems: "flex-start", padding: "16px 20px",
                  background: isOpen ? style.border : "#fff",
                  border: "none", cursor: "pointer", textAlign: "left",
                  transition: "background 0.25s",
                }}
              >
                <div style={{ flex: 1, marginRight: 12 }}>
                  {/* Top meta row */}
                  <div style={{ display: "flex", gap: 8, marginBottom: 7, flexWrap: "wrap" }}>
                    <span style={{
                      background: isOpen ? "rgba(255,255,255,0.25)" : style.badge,
                      color: "#fff", fontSize: 10, fontWeight: 800,
                      padding: "3px 10px", borderRadius: 12, fontFamily: "monospace",
                      letterSpacing: 1,
                    }}>{q.qNum}</span>
                    <span style={{
                      background: isOpen ? "rgba(255,255,255,0.18)" : "#f3f4f6",
                      color: isOpen ? "#fff" : "#374151",
                      fontSize: 10, fontWeight: 700,
                      padding: "3px 10px", borderRadius: 12, fontFamily: "monospace",
                    }}>{q.topic}</span>
                    <span style={{
                      background: isOpen ? "rgba(255,255,255,0.18)" : "#fefce8",
                      color: isOpen ? "#fff" : "#854d0e",
                      fontSize: 10, fontWeight: 700,
                      padding: "3px 10px", borderRadius: 12, fontFamily: "monospace",
                    }}>{q.marks} marks</span>
                  </div>
                  {/* Question text */}
                  <p style={{
                    margin: 0, fontSize: 14.5, lineHeight: 1.55,
                    fontWeight: 600,
                    color: isOpen ? "#fff" : "#1a1a1a",
                    whiteSpace: "pre-line",
                  }}>{q.question}</p>
                </div>
                {/* Chevron */}
                <span style={{
                  fontSize: 20, color: isOpen ? "#fff" : "#9ca3af",
                  transform: isOpen ? "rotate(180deg)" : "none",
                  transition: "transform 0.25s", flexShrink: 0, marginTop: 2,
                }}>▾</span>
              </button>

              {/* Answer panel */}
              {isOpen && (
                <div style={{ borderTop: `1px solid ${style.border}44` }}>
                  <div style={{
                    background: "#111827",
                    padding: "4px 16px 8px",
                    display: "flex", alignItems: "center", gap: 8,
                  }}>
                    <span style={{ fontSize: 10, color: "#4ade80", fontFamily: "monospace", fontWeight: 700, letterSpacing: 2 }}>
                      ▶ SAMPLE ANSWER
                    </span>
                    <span style={{ fontSize: 10, color: "#6b7280", fontFamily: "monospace" }}>
                      — expand to study
                    </span>
                  </div>
                  <pre style={{
                    margin: 0,
                    padding: "20px 22px",
                    background: "#1e1e2e",
                    color: "#cdd6f4",
                    fontSize: 12.5,
                    lineHeight: 1.75,
                    overflowX: "auto",
                    fontFamily: "'Courier New', Courier, monospace",
                    whiteSpace: "pre-wrap",
                    wordBreak: "break-word",
                  }}>
                    {q.answer}
                  </pre>
                </div>
              )}
            </div>
          );
        })}

        {/* Footer tip */}
        <div style={{
          marginTop: 24, padding: "16px 20px",
          background: "#f0fdf4", border: "1.5px solid #16a34a",
          borderRadius: 10, fontSize: 13, color: "#166534", textAlign: "center",
        }}>
          💡 <strong>Exam Tip:</strong> Answer Q1 compulsory, then pick any 3 from Q2–Q7.
          Focus on questions worth the most marks first.
        </div>
      </div>
    </div>
  );
}
