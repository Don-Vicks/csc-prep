// @ts-nocheck
import { useState } from "react";

// ─── DATA ────────────────────────────────────────────────────────────────────

const topics = [
  {
    id: "html",
    label: "HTML",
    icon: "🏗️",
    color: "#E44D26",
    bg: "#FFF3F0",
    border: "#E44D26",
    sections: [
      {
        title: "What is HTML?",
        content: `HTML (HyperText Markup Language) is the standard language for creating web pages. It describes the structure of a webpage using elements represented by tags.

Every HTML document follows this skeleton:
<script>
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <title>Page Title</title>
  </head>
  <body>
    <!-- Visible content goes here -->
  </body>
</html>
</script>


Key points:
• <!DOCTYPE html> tells the browser this is HTML5
• <head> contains metadata (not visible on the page)
• <body> contains everything visible to the user
• Tags come in pairs: <tag> ... </tag> (some are self-closing like <br>, <img>)`,
      },
      {
        title: "Common HTML Tags",
        content: `HEADINGS — <h1> to <h6> (h1 is largest, h6 smallest)
<script>
<h1>Main Heading</h1>
<h2>Sub Heading</h2>
</script>


PARAGRAPHS & TEXT
<script>
<p>A paragraph of text.</p>
<strong>Bold text</strong>
<em>Italic text</em>
</script>

<br>  ← line break (self-closing)
<hr>  ← horizontal rule

LINKS
<script>
<a href="https://google.com">Click here</a>
<a href="page2.html" target="_blank">Opens in new tab</a>
</script>


IMAGES
<script>
<img src="photo.jpg" alt="Description" width="300">
</script>


LISTS
<script>
<ul>  ← Unordered (bullets)
  <li>Item 1</li>
  <li>Item 2</li>
</ul>

<ol>  ← Ordered (numbers)
  <li>First</li>
  <li>Second</li>
</ol>
</script>


DIVS & SPANS
<div> — block-level container (takes full width)
<span> — inline container (only as wide as content)`,
      },
      {
        title: "HTML Tables",
        content: `Tables organise data into rows and columns.
<script>
<table>
  <tr>                    ← table row
    <th>Name</th>         ← table header (bold by default)
    <th>Age</th>
    <th>Course</th>
  </tr>
  <tr>
    <td>Ahmed</td>        ← table data cell
    <td>21</td>
    <td>Computer Science</td>
  </tr>
  <tr>
    <td>Fatima</td>
    <td>22</td>
    <td>Software Eng.</td>
  </tr>
</table>
</script>


Key attributes:
• border="1" — adds visible border (old way; use CSS instead)
• colspan="2" — cell spans 2 columns
• rowspan="2" — cell spans 2 rows

CSS for tables:
<script>
table { border-collapse: collapse; width: 100%; }
th, td { padding: 10px; border: 1px solid #ccc; }
th { background-color: #003366; color: white; }
tr:nth-child(even) { background-color: #f2f2f2; }
</script>

`,
      },

      {
        title: "HTML Forms",
        content: `Forms collect user input and can send it to a server.

Forms collect user input and can send it to a server.
<script>
<form action="submit.php" method="POST">
  <label for="name">Name:</label>
  <input type="text" id="name" name="name" placeholder="Your name">

  <input type="number" id="age" name="age" min="1" max="100">
  <input type="email" id="email" name="email">
  <input type="password" id="pass" name="pass">

  <input type="radio" name="gender" value="male"> Male
  <input type="radio" name="gender" value="female"> Female

  <input type="checkbox" name="agree" value="yes"> I agree

  <select name="course">
    <option value="cs">Computer Science</option>
    <option value="se">Software Eng.</option>
  </select>

  <textarea name="message" rows="4" cols="40"></textarea>
  <button type="submit">Submit</button>
</form>
</script>


Important: method="GET" appends data to URL
           method="POST" sends data in request body (more secure)`,
      },
      {
        title: "IDs, Classes & Semantic HTML",
        content: `IDs AND CLASSES — used to target elements with CSS/JS

ID: unique identifier — only ONE element per page should have a given ID
<div id="main-header">...</div>

Class: reusable — many elements can share the same class
<p class="highlight">...</p>
<p class="highlight">...</p>

In CSS:  #main-header { ... }   ← targets by ID
         .highlight { ... }     ← targets by class

SEMANTIC HTML5 ELEMENTS — meaningful tags that describe content:
<header>    — top section / navigation area
<nav>       — navigation links
<main>      — main page content
<section>   — a thematic section of content
<article>   — self-contained content (blog post, news)
<aside>     — sidebar / related content
<footer>    — bottom section of page

WHY SEMANTIC HTML MATTERS:
• Better SEO (search engines understand the structure)
• Better accessibility (screen readers)
• Cleaner, more readable code

VIDEO & AUDIO:
<video src="clip.mp4" controls width="640"></video>

<audio src="song.mp3" controls></audio>

Key attributes: controls, autoplay, loop, muted`,
      },
    ],
  },
  {
    id: "css",
    label: "CSS",
    icon: "🎨",
    color: "#264DE4",
    bg: "#F0F4FF",
    border: "#264DE4",
    sections: [
      {
        title: "What is CSS?",
        content: `CSS (Cascading Style Sheets) controls the visual appearance of HTML elements — colour, layout, fonts, spacing, and more.

THREE WAYS TO ADD CSS:

1. INLINE CSS — applied directly on the element
<p style="color: red; font-size: 18px;">Hello</p>
✅ Quick for one-off styles  ❌ Hard to maintain

2. INTERNAL CSS — inside <style> tag in <head>
<script>
<head>
  <style>
    p { color: blue; font-size: 16px; }
  </style>
</head>
</script>

✅ Good for single-page styles

3. EXTERNAL CSS — separate .css file linked with <link>
<script>
<head>
  <link rel="stylesheet" href="styles.css">
</head>
</script>

✅ Best practice — one file styles entire website

CSS SYNTAX:
<script>
selector {
  property: value;
  property: value;
}
</script>


Examples:
<script>
h1 { color: navy; font-size: 32px; }
.btn { background-color: green; color: white; }
#header { background-color: black; padding: 20px; }
</script>

`,
      },

      {
        title: "Selectors, Colours & Units",
        content: `CSS SELECTORS:

Universal:    * { margin: 0; }         ← selects ALL elements
Element:      p { color: red; }        ← all <p> tags
Class:        .card { padding: 10px; } ← all class="card"
ID:           #hero { height: 100vh; } ← element with id="hero"
Descendant:   div p { color: blue; }   ← <p> inside <div>
Multiple:     h1, h2, h3 { ... }       ← h1 AND h2 AND h3
Hover:        a:hover { color: gold; } ← on mouse over
nth-child:    tr:nth-child(even) { background: #eee; }

COLOUR VALUES:
color: red;                  ← named colour
color: #FF0000;              ← hex code
color: rgb(255, 0, 0);       ← RGB
color: rgba(255, 0, 0, 0.5); ← RGB + opacity
color: hsl(0, 100%, 50%);    ← HSL

CSS UNITS:
<script>
px  — pixels (fixed)             e.g. font-size: 16px
%   — relative to parent         e.g. width: 50%
em  — relative to parent font    e.g. margin: 2em
rem — relative to root font      e.g. padding: 1rem
vh  — viewport height            e.g. height: 100vh
vw  — viewport width             e.g. width: 100vw
</script>
`,
      },
      {
        title: "Box Model, Padding, Margin, Border",
        content: `THE CSS BOX MODEL — every element is a box:

┌─────────────────────────────┐
│          MARGIN             │  ← space OUTSIDE the border
│  ┌───────────────────────┐  │
│  │       BORDER          │  │  ← visible outline
│  │  ┌─────────────────┐  │  │
│  │  │    PADDING       │  │  │  ← space INSIDE the border
│  │  │  ┌───────────┐  │  │  │
│  │  │  │  CONTENT  │  │  │  │  ← actual text/image
│  │  │  └───────────┘  │  │  │
│  │  └─────────────────┘  │  │
│  └───────────────────────┘  │
└─────────────────────────────┘

EXAMPLES:
<script>
div {
  width: 300px;
  padding: 20px;           /* all 4 sides */
  padding: 10px 20px;      /* top/bottom | left/right */
  padding: 5px 10px 15px 20px; /* top right bottom left */

  margin: 10px auto;       /* top/bottom=10px, left/right=auto (centers) */

  border: 2px solid black;
  border: 1px dashed red;
  border-radius: 8px;      /* rounded corners */

  box-sizing: border-box;  /* padding included in width — USE THIS */
}
</script>


DISPLAY PROPERTY:
display: block;        ← full width, new line (div, p, h1)
display: inline;       ← only as wide as content (span, a)
display: inline-block; ← inline but accepts width/height
display: none;         ← hides element completely
display: flex;         ← flexbox layout`,
      },
      {
        title: "Flexbox & Positioning",
        content: `FLEXBOX — modern layout system:

.container {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
}
</script>


justify-content values:
  flex-start | flex-end | center | space-between | space-around

align-items values:
  flex-start | flex-end | center | stretch | baseline

CSS POSITIONING:
position: static;    ← default, normal flow
position: relative;  ← offset from its normal position
position: absolute;  ← removed from flow, relative to nearest positioned parent
position: fixed;     ← fixed on screen, doesn't scroll
position: sticky;    ← sticks when you scroll past it

div {
  position: absolute;
  top: 20px;
  left: 50px;
  right: 0;
  bottom: 0;
}
</script>


z-index: 10; ← controls stacking order (higher = on top)

BACKGROUND:
background-color: #f0f0f0;
background-image: url('bg.jpg');
background-size: cover;      /* fills container */
background-repeat: no-repeat;
background-position: center;`,
      },
      {
        title: "Typography & Pseudo-classes",
        content: `FONT & TEXT PROPERTIES:

body {
  font-family: 'Georgia', serif;
  font-size: 16px;
  font-weight: bold;
  font-style: italic;
  line-height: 1.6;
  letter-spacing: 2px;
  text-align: center;
  text-decoration: none;
  text-transform: uppercase;
  color: #333;
}
</script>


GOOGLE FONTS (external):
<link href="https://fonts.googleapis.com/css2?family=Roboto&display=swap" rel="stylesheet">
body { font-family: 'Roboto', sans-serif; }

PSEUDO-CLASSES (state-based selectors):
a:hover   { color: orange; }          /* mouse over */
a:visited { color: purple; }          /* already visited */
a:active  { color: red; }             /* being clicked */
input:focus { border-color: blue; }   /* input is selected */
li:first-child { font-weight: bold; } /* first item */
li:last-child  { color: gray; }       /* last item */
tr:nth-child(odd) { background: #eee; }

CSS TRANSITIONS (smooth changes):
button:hover {
  background-color: darkgreen;
}
</script>`,

      },
    ],
  },
  {
    id: "js",
    label: "JavaScript",
    icon: "⚡",
    color: "#F7DF1E",
    bg: "#FFFDE7",
    border: "#C8A000",
    sections: [
      {
        title: "JS Basics: Variables & Data Types",
        content: `JavaScript adds interactivity to webpages. It runs in the browser.

Adding JS to HTML:
<script src="app.js"></script>        ← external file (best)
<script> /* code here */ </script>    ← internal (in HTML)

VARIABLES — modern syntax (ES6+):
<script>
let name = "Ahmed";      ← can be reassigned, block-scoped
const PI = 3.14159;      ← CANNOT be reassigned (constant)
// var is OLD — avoid it in modern JS

let age = 21;            ← Number
let price = 9.99;        ← Number (decimal)
let isStudent = true;    ← Boolean (true/false)
let nothing = null;      ← intentionally empty
let unknown;             ← undefined (no value assigned)
let text = "Hello";      ← String
</script>

typeof age       → "number"
typeof isStudent → "boolean"
typeof text      → "string"

STRING METHODS:
let str = "Hello World";
str.length          → 11
str.toUpperCase()   → "HELLO WORLD"
str.toLowerCase()   → "hello world"
str.includes("World") → true
str.indexOf("o")    → 4
str.slice(0, 5)     → "Hello"
str.replace("World", "NAUB") → "Hello NAUB"

TEMPLATE LITERALS (modern string formatting):
let name = "Victor";
let msg = \`Hello, \${name}! You are \${21} years old.\`;`,
      },
      {
        title: "Operators & Conditionals",
        content: `ARITHMETIC OPERATORS:
+  addition         5 + 3 = 8
-  subtraction      10 - 4 = 6
*  multiplication   3 * 4 = 12
/  division         10 / 2 = 5
%  modulus          10 % 3 = 1  ← remainder
** exponentiation   2 ** 8 = 256

COMPARISON OPERATORS:
==   equal value (loose)       "5" == 5  → true
===  equal value AND type      "5" === 5 → false  ✅ USE THIS
!=   not equal (loose)
!==  not equal (strict)        ✅ USE THIS
>    greater than
<    less than
>=   greater than or equal
<=   less than or equal

LOGICAL OPERATORS:
&&  AND — both must be true     age >= 18 && hasID === true
||  OR  — at least one true     isMember || isPaid
!   NOT — reverses              !isBanned

IF / ELSE IF / ELSE:
<script>
let score = 75;

if (score >= 70) {
  console.log("A — Excellent");
} else if (score >= 60) {
  console.log("B — Good");
} else if (score >= 50) {
  console.log("C — Pass");
} else {
  console.log("F — Fail");
}
</script>

SWITCH STATEMENT:
<script>
let day = 2;
switch (day) {
  case 1:
    console.log("Monday"); break;
  case 2:
    console.log("Tuesday"); break;
  default:
    document.getElementById("result").textContent = grade;
}
</script>

TERNARY OPERATOR (shorthand if/else):
<script>
let result = score >= 50 ? "Pass" : "Fail";
</script>`,
      },
      {
        title: "Loops",
        content: `LOOPS repeat code a number of times.

FOR LOOP — when you know how many times:
for (let i = 1; i <= 5; i++) {
  console.log("Count: " + i);
}
// Output: 1, 2, 3, 4, 5

Printing only ODD numbers 1–9:
<script>
for (let i = 1; i <= 9; i += 2) {
  console.log(i);   // 1, 3, 5, 7, 9
}
</script>


WHILE LOOP — runs as long as condition is true:
<script>
let count = 1;
while (count <= 5) {
  console.log("While: " + count);
  count++;
}
</script>


DO...WHILE LOOP — executes AT LEAST ONCE:
<script>
let x = 1;
do {
  console.log("do...while: " + x);
  x++;
} while (x <= 5);
</script>


Difference: do...while checks condition AFTER the block runs.
Even if condition is false from the start, it runs once.

FOR...OF LOOP — iterate over arrays (modern):
<script>
const fruits = ["Apple", "Mango", "Orange"];
for (const fruit of fruits) {
  console.log(fruit);
}
</script>


BREAK — exits loop entirely:
<script>
for (let i = 1; i <= 10; i++) {
  if (i === 5) break;       // stops at 4
  console.log(i);
}
</script>


CONTINUE — skips current iteration:
<script>
for (let i = 1; i <= 10; i++) {
  if (i === 5) continue;    // skips 5 only
  console.log(i);
}
</script>`,
      },
      {
        title: "Functions",
        content: `A function is a reusable block of code that runs when called.

FUNCTION DECLARATION:
<script>
function greet(name) {
  console.log(\`Hello, \${name}!\`);
}
greet("Ahmed");   // → Hello, Ahmed!
</script>

FUNCTION WITH RETURN VALUE:
<script>
function add(a, b) {
  return a + b;
}
const result = add(5, 3);   // result = 8
</script>

ARROW FUNCTIONS (modern ES6 syntax):
<script>
const greet = (name) => {
  return \`Hello, \${name}!\`;
};

// Even shorter (single expression):
const add = (a, b) => a + b;
</script>

DEFAULT PARAMETERS:
<script>
function greet(name = "Student") {
  return \`Hello, \${name}!\`;
}
greet();          // → Hello, Student!
greet("Victor");  // → Hello, Victor!
</script>

LOCAL vs GLOBAL VARIABLES:
<script>
let globalVar = "I am global";   // accessible everywhere

function myFunc() {
  let localVar = "I am local";   // only inside this function
  console.log(globalVar);        // ✅ works
  console.log(localVar);         // ✅ works
}

console.log(globalVar);          // ✅ works
console.log(localVar);           // ❌ ReferenceError!
</script>

IMMEDIATELY INVOKED (IIFE):
<script>
(() => {
  console.log("Runs immediately!");
})();
</script>`,
      },

      {
        title: "Arrays",
        content: `Arrays store multiple values in a single variable.

CREATING ARRAYS:
const fruits = ["Apple", "Mango", "Orange"];
const nums   = [10, 20, 30, 40, 50];
const mixed  = ["Ahmed", 21, true];    // can mix types

ACCESSING ELEMENTS (zero-indexed):
fruits[0]    → "Apple"
fruits[1]    → "Mango"
fruits[2]    → "Orange"
fruits.length → 3

COMMON ARRAY METHODS:
fruits.push("Banana");     // adds to END
fruits.pop();              // removes from END
fruits.unshift("Guava");   // adds to BEGINNING
fruits.shift();            // removes from BEGINNING
fruits.indexOf("Mango")    // → 1  (finds index)
fruits.includes("Apple")   // → true
fruits.join(", ")          // → "Apple, Mango, Orange"
fruits.reverse();          // reverses array in place
fruits.slice(1, 3)         // returns ["Mango", "Orange"] (no mutation)

LOOPING THROUGH ARRAYS:
const names = ["Ahmed", "Fatima", "Umar"];

// Traditional for loop
for (let i = 0; i < names.length; i++) {
  console.log(names[i]);
}

// forEach (modern)
<script>
names.forEach(name => console.log(name));
</script>

// map — returns a NEW array
<script>
const upper = names.map(name => name.toUpperCase());
// → ["AHMED", "FATIMA", "UMAR"]
</script>

// filter — returns elements that pass a test
<script>
const scores = [45, 72, 38, 91, 60];
const passed = scores.filter(s => s >= 50);
// → [72, 91, 60]
</script>


COLLECTING INPUT INTO ARRAY (using prompt):
<script>
const items = [];
const count = parseInt(prompt("How many items?"));
for (let i = 0; i < count; i++) {
  const val = prompt(\`Enter item \${i + 1}:\`);
  items.push(val);
}
console.log(items);
</script>`,
      },

      {
        title: "DOM Manipulation",
        content: `The DOM (Document Object Model) lets JavaScript interact with HTML.

SELECTING ELEMENTS:
<script>
document.getElementById("myId")
document.querySelector(".myClass")       // first match
document.querySelectorAll(".myClass")    // all matches
</script>

CHANGING CONTENT:
<script>
const heading = document.getElementById("title");
heading.innerHTML = "New <strong>Title</strong>";  // parses HTML
heading.textContent = "Plain text only";            // no HTML parsing
</script>

CHANGING STYLES:
<script>
const box = document.getElementById("box");
box.style.backgroundColor = "orange";
box.style.fontSize = "24px";
box.style.display = "none";    // hide element
</script>

CHANGING CLASSES:
<script>
box.classList.add("active");
box.classList.remove("hidden");
box.classList.toggle("dark");     // adds if absent, removes if present
</script>

CHANGING ATTRIBUTES:
<script>
const img = document.querySelector("img");
img.setAttribute("src", "new-photo.jpg");
img.getAttribute("alt");
</script>

CREATING & ADDING ELEMENTS:
<script>
const newPara = document.createElement("p");
newPara.textContent = "I was created by JS!";
document.body.appendChild(newPara);
</script>

EVENT LISTENERS (modern way):
<script>
const btn = document.getElementById("myBtn");

btn.addEventListener("click", () => {
  alert("Button clicked!");
});

// Mouse events
element.addEventListener("mouseover", () => { ... });
element.addEventListener("mouseout",  () => { ... });

// Input events
input.addEventListener("input",  (e) => console.log(e.target.value));
input.addEventListener("change", (e) => console.log(e.target.value));

// Form submit
form.addEventListener("submit", (e) => {
  e.preventDefault();   // stops page reload
  // handle form data here
});
</script>`,
      },


      {
        title: "Math, Date & Validation",
        content: `MATH OBJECT:
Math.PI            → 3.14159...
Math.sqrt(64)      → 8
Math.pow(2, 8)     → 256
Math.abs(-15)      → 15
Math.round(4.7)    → 5
Math.floor(4.9)    → 4   ← rounds DOWN
Math.ceil(4.1)     → 5   ← rounds UP
Math.max(3, 7, 2)  → 7
Math.min(3, 7, 2)  → 2
Math.random()      → 0.0 to 0.9999 (random decimal)

Random integer between 1 and 10:
<script>
Math.floor(Math.random() * 10) + 1
</script>

DATE OBJECT:
<script>
const now = new Date();
now.getFullYear()    → 2025
now.getMonth()       → 0–11 (January = 0 ⚠️ add 1!)
now.getDate()        → day of month (1–31)
now.getDay()         → day of week (0=Sunday, 6=Saturday)
now.getHours()       → 0–23
now.getMinutes()     → 0–59
now.getSeconds()     → 0–59
now.toLocaleDateString()  → "4/20/2025"
now.toLocaleTimeString()  → "10:30:00 AM"
</script>

MODULUS OPERATOR (%):
<script>
10 % 3 = 1   ← remainder when 10 is divided by 3
15 % 5 = 0   ← 0 means evenly divisible (even check!)
7  % 2 = 1   ← odd number (remainder of 1)
</script>

Check even/odd:
<script>
if (num % 2 === 0) { console.log("Even"); }
else               { console.log("Odd");  }
</script>

EMAIL VALIDATION (check for @ symbol):
<script>
function validateEmail(email) {
  if (email.indexOf("@") === -1) {
    alert("Invalid email — '@' symbol is missing!");
    return false;
  }
  return true;
}

// Modern regex way:
const isValid = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email);
</script>`,
      },


    ],
  },
];

const quizData = [
  // HTML
  { topic: "html", q: "What does HTML stand for?", options: ["HyperText Markup Language", "HighText Machine Language", "HyperText Makeup Language", "HyperTool Markup Language"], answer: 0 },
  { topic: "html", q: "Which tag is used to define the largest heading in HTML?", options: ["<h6>", "<heading>", "<h1>", "<head>"], answer: 2 },
  { topic: "html", q: "Which attribute gives an HTML element a unique identifier?", options: ["class", "name", "id", "key"], answer: 2 },
  { topic: "html", q: "What is the correct HTML tag for inserting an image?", options: ["<picture src='x.jpg'>", "<img src='x.jpg' alt='..'>", "<image href='x.jpg'>", "<src='x.jpg'>"], answer: 1 },
  { topic: "html", q: "Which HTML tag creates an unordered (bulleted) list?", options: ["<ol>", "<list>", "<li>", "<ul>"], answer: 3 },
  { topic: "html", q: "Which tag defines a table row?", options: ["<td>", "<th>", "<tr>", "<row>"], answer: 2 },
  { topic: "html", q: "What attribute on a <form> tag controls where data is sent?", options: ["method", "action", "href", "target"], answer: 1 },
  { topic: "html", q: "Which input type is used for a password field?", options: ["type='text'", "type='hidden'", "type='secure'", "type='password'"], answer: 3 },
  { topic: "html", q: "The <!DOCTYPE html> declaration:", options: ["Links to external CSS", "Defines this is an HTML5 document", "Creates the page header", "Adds metadata"], answer: 1 },
  { topic: "html", q: "What does the 'alt' attribute on an <img> tag do?", options: ["Sets image alignment", "Provides alternative text if image fails to load", "Sets image alt colour", "Links to another image"], answer: 1 },
  { topic: "html", q: "Which HTML element is used to embed video?", options: ["<media>", "<movie>", "<video>", "<embed>"], answer: 2 },
  { topic: "html", q: "Which attribute makes a video play automatically?", options: ["play", "autostart", "autoplay", "start"], answer: 2 },
  // CSS
  { topic: "css", q: "In CSS, how do you select an element with id='header'?", options: [".header", "*header", "#header", "header"], answer: 2 },
  { topic: "css", q: "Which CSS property changes the text colour?", options: ["text-color", "font-color", "color", "foreground"], answer: 2 },
  { topic: "css", q: "Which CSS type is written in a separate .css file?", options: ["Inline CSS", "Internal CSS", "External CSS", "Embedded CSS"], answer: 2 },
  { topic: "css", q: "What does 'border-collapse: collapse' do to a table?", options: ["Hides the table border", "Merges adjacent borders into one", "Adds a double border", "Removes all padding"], answer: 1 },
  { topic: "css", q: "In the CSS box model, what is OUTSIDE the border?", options: ["Padding", "Content", "Margin", "Outline"], answer: 2 },
  { topic: "css", q: "Which CSS property is used to make a container use Flexbox?", options: ["layout: flex", "position: flex", "display: flex", "flex: true"], answer: 2 },
  { topic: "css", q: "How do you centre a flex container's items horizontally?", options: ["align-items: center", "justify-content: center", "text-align: center", "flex-align: center"], answer: 1 },
  { topic: "css", q: "Which selector targets an element when the mouse hovers over it?", options: [":active", ":focus", ":hover", ":visited"], answer: 2 },
  { topic: "css", q: "What CSS property makes corners rounded?", options: ["corner-radius", "border-curve", "border-radius", "round-corners"], answer: 2 },
  { topic: "css", q: "Which CSS property controls the space INSIDE an element's border?", options: ["margin", "padding", "spacing", "gap"], answer: 1 },
  { topic: "css", q: "What does 'background-size: cover' do?", options: ["Tiles the background", "Shrinks image to fit", "Scales image to cover the full container", "Centres the image"], answer: 2 },
  { topic: "css", q: "Which CSS unit is relative to the root element's font size?", options: ["em", "px", "rem", "%"], answer: 2 },
  // JavaScript
  { topic: "js", q: "Which keyword declares a block-scoped variable that CAN be reassigned?", options: ["var", "const", "let", "def"], answer: 2 },
  { topic: "js", q: "What does the modulus operator (%) return?", options: ["The quotient", "The product", "The remainder after division", "The exponent"], answer: 2 },
  { topic: "js", q: "Which strict equality operator checks both value AND type?", options: ["==", "=", "===", "!="], answer: 2 },
  { topic: "js", q: "What does 'break' do inside a loop?", options: ["Skips current iteration", "Pauses execution for 1 second", "Exits the loop entirely", "Restarts the loop"], answer: 2 },
  { topic: "js", q: "What does 'continue' do inside a loop?", options: ["Exits the loop completely", "Skips the current iteration and moves to next", "Breaks out of the function", "Stops all execution"], answer: 1 },
  { topic: "js", q: "Which method adds an element to the END of an array?", options: ["unshift()", "push()", "append()", "add()"], answer: 1 },
  { topic: "js", q: "What will typeof 42 return?", options: ["'integer'", "'float'", "'number'", "'numeric'"], answer: 2 },
  { topic: "js", q: "Which method prevents a form from submitting and reloading the page?", options: ["event.stop()", "event.prevent()", "event.preventDefault()", "form.cancel()"], answer: 2 },
  { topic: "js", q: "What does Math.floor(4.9) return?", options: ["5", "4", "4.9", "0"], answer: 1 },
  { topic: "js", q: "A variable declared inside a function is:", options: ["Global — accessible everywhere", "Local — only accessible inside that function", "Static — never destroyed", "Const — cannot change"], answer: 1 },
  { topic: "js", q: "Which DOM method selects the FIRST element matching a CSS selector?", options: ["getElementById()", "getElementsByClass()", "querySelector()", "findElement()"], answer: 2 },
  { topic: "js", q: "A do...while loop differs from a while loop because:", options: ["It runs faster", "It always executes the block at least once before checking the condition", "It does not support break", "It only works with numbers"], answer: 1 },
  { topic: "js", q: "What is the correct syntax for an arrow function?", options: ["function => (a, b) { return a+b; }", "const add = (a, b) => a + b;", "arrow add(a, b) => { return a+b; }", "def add = (a, b) -> a + b;"], answer: 1 },
  { topic: "js", q: "What does getMonth() return for January?", options: ["1", "0", "Jan", "January"], answer: 1 },
  { topic: "js", q: "Which event fires when the mouse pointer moves onto an element?", options: ["onclick", "onmouseenter", "onmouseover", "onhover"], answer: 2 },
];

const expectedQuestions = [
  {
    category: "HTML",
    questions: [
      "Create a simple website with a navigation menu and background image (HTML + CSS)",
      "Design a webpage with: a header (ID), multiple paragraphs (different classes), and a button (class) — then style each uniquely",
      "Create an HTML table with 3 rows and 4 columns, styled with CSS",
      "How do you add video and audio elements to an HTML page? Provide code snippets",
      "Explain the difference between ID and class attributes with examples",
      "What is semantic HTML? Name and explain at least 4 semantic elements",
      "Create an HTML form that collects name, email, and message — with a submit button",
    ],
  },
  {
    category: "CSS",
    questions: [
      "Explain the three types of CSS styling (Inline, Internal, External) with examples",
      "Write CSS to style an HTML table with alternating row colours and hover effects",
      "Explain the CSS Box Model with a diagram description",
      "Write a CSS rule using onmouseover/hover to change background colour of an element",
      "What is the difference between margin and padding? Provide examples",
      "Explain how Flexbox works. Write CSS to centre content both horizontally and vertically",
      "What are CSS pseudo-classes? Give 3 examples with code",
    ],
  },
  {
    category: "JavaScript",
    questions: [
      "Write a JavaScript code using modulus (%) to find the remainder of two numbers from an HTML form",
      "Write JS code using prompt() to collect user input, store in an array, then display elements",
      "Demonstrate Date functions and Math functions in JavaScript",
      "Create a grade calculator using a switch statement",
      "Fix buggy code: output odd numbers from 0–9 (loop debugging question)",
      "Demonstrate do...while loop and for loop with code snippets",
      "What is a function? Create one that outputs a greeting — link it to an HTML button",
      "Differentiate between local and global variables with code examples",
      "Demonstrate the three logical operators: AND (&&), OR (||), NOT (!) in conditionals",
      "Write a JS function to validate an email input — check for '@' symbol",
      "Write a JS snippet that outputs: Level without SIWES, Level 1, 2, 4, 5",
      "Illustrate the difference between break and continue in loops",
    ],
  },
];

const codeExamples = [
  {
    title: "Email Validation",
    description: "Validates email input for presence of '@' symbol — a favourite exam question",
    code: `<script>
function validateEmail() {
  const email = document.getElementById("email").value;
  const msg   = document.getElementById("msg");

  if (email.indexOf("@") === -1) {
    msg.textContent = "Error: '@' symbol is missing!";
    msg.style.color = "red";
    return false;   // prevent form submission
  }
  msg.textContent = "Valid email!";
  msg.style.color = "green";
  return true;
}
</script>`,
  },
  {
    title: "Grade Calculator (switch)",
    description: "Takes a score and returns a letter grade using switch",
    code: `<script>
function getGrade() {
  const score = parseInt(document.getElementById("score").value);
  const key   = Math.floor(score / 10);
  let grade;

  switch (key) {
    case 10:
    case 9:  grade = "A — Excellent";  break;
    case 8:  grade = "B — Very Good";  break;
    case 7:  grade = "C — Good";       break;
    case 6:  grade = "D — Pass";       break;
    default: grade = "F — Fail";
  }

  document.getElementById("result").textContent = grade;
}
</script>`,
  },
  {
    title: "Odd Numbers Loop (Fixed)",
    description: "Correctly outputs odd numbers from 1 to 9",
    code: `<script>
// Fixed version — original had 4 bugs:
// 1. count=2 → should be 1
// 2. while(count>10) → should be <=9
// 3. "count+..." → count was inside the string
// 4. count++ → should be count += 2

let count = 1;
document.write("Odd numbers:<br>");

while (count <= 9) {
  document.write(count + "<br>");
  count += 2;    // jump by 2 to get next odd number
}

document.write("Loop stopped!");
// Output: 1, 3, 5, 7, 9
</script>`,
  },
  {
    title: "Logical Operators",
    description: "AND, OR, NOT in action inside conditionals",
    code: `<script>
const age     = 20;
const hasID   = true;
const isBanned = false;

// AND — BOTH must be true
if (age >= 18 && hasID) {
  console.log("AND: Access granted!");
}

// OR — at least ONE must be true
if (age >= 18 || hasID) {
  console.log("OR: Access granted!");
}

// NOT — reverses the condition
if (!isBanned) {
  console.log("NOT: User is not banned.");
}

// Combined — real-world scenario
if (age >= 18 && hasID && !isBanned) {
  console.log("Full access granted!");
} else {
  console.log("Access denied.");
}
</script>`,
  },
  {
    title: "Array + Prompt Input",
    description: "Collects input with prompt, stores in array, displays all",
    code: `<script>
const names = [];
const count = parseInt(prompt("How many names to enter?"));

for (let i = 0; i < count; i++) {
  const name = prompt(\`Enter name \${i + 1}:\`);
  names.push(name);
}

// Display using forEach
let output = "<ul>";
names.forEach(name => {
  output += \`<li>\${name}</li>\`;
});
output += "</ul>";

document.getElementById("output").innerHTML = output;
</script>`,
  },
  {
    title: "DOM: onmouseover Event",
    description: "Changes background colour and text when mouse hovers",
    code: `<script>
// HTML:
// <div id="box" onmouseover="hover()" onmouseout="reset()">
//   Hover over me!
// </div>

function hover() {
  const box = document.getElementById("box");
  box.style.backgroundColor = "orange";
  box.textContent = "Mouse is over me!";
}

function reset() {
  const box = document.getElementById("box");
  box.style.backgroundColor = "lightblue";
  box.textContent = "Hover over me!";
}

// Modern addEventListener way:
const box = document.getElementById("box");
box.addEventListener("mouseover", () => {
  box.style.backgroundColor = "orange";
});
box.addEventListener("mouseout", () => {
  box.style.backgroundColor = "lightblue";
});
</script>`,
  },
  {
    title: "break vs continue",
    description: "Shows the distinct behaviour of each loop control statement",
    code: `<script>
// BREAK — exits the loop entirely
console.log("--- BREAK (stops at 5) ---");
for (let i = 1; i <= 10; i++) {
  if (i === 5) break;
  console.log(i);
}
// Output: 1, 2, 3, 4

// CONTINUE — skips the current iteration only
console.log("--- CONTINUE (skips 5) ---");
for (let i = 1; i <= 10; i++) {
  if (i === 5) continue;
  console.log(i);
}
// Output: 1, 2, 3, 4, 6, 7, 8, 9, 10

// KEY DIFFERENCE:
// break    → STOPS the loop completely
// continue → SKIPS current step, loop goes on
</script>`,
  },
  {
    title: "Date & Math Functions",
    description: "Comprehensive demo of both built-in objects",
    code: `<script>
// ── MATH ───────────────────────────────
console.log(Math.PI);           // 3.14159...
console.log(Math.sqrt(64));     // 8
console.log(Math.pow(2, 8));    // 256
console.log(Math.abs(-15));     // 15
console.log(Math.round(4.7));   // 5
console.log(Math.floor(4.9));   // 4
console.log(Math.ceil(4.1));    // 5
console.log(Math.max(3,7,2));   // 7
console.log(Math.min(3,7,2));   // 2

// Random integer 1–10:
const rand = Math.floor(Math.random() * 10) + 1;

// ── DATE ────────────────────────────────
const now = new Date();
console.log(now.getFullYear());  // e.g. 2025
console.log(now.getMonth() + 1);// 1–12 (⚠️ add 1)
console.log(now.getDate());      // day of month
console.log(now.getHours());     // 0–23
console.log(now.getMinutes());   // 0–59
</script>`,
  },
];

// ─── COMPONENTS ──────────────────────────────────────────────────────────────

function TopicPill({ topic, active, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: "8px 20px",
        borderRadius: 20,
        border: `2px solid ${active ? topic.color : "#ddd"}`,
        background: active ? topic.color : "#fff",
        color: active ? (topic.id === "css" ? "#1a1a1a" : "#fff") : "#555",
        fontWeight: 700,
        fontSize: 14,
        cursor: "pointer",
        transition: "all 0.2s",
        fontFamily: "inherit",
      }}
    >
      {topic.icon} {topic.label}
    </button>
  );
}

function CodeBlock({ code, lang = "javascript" }) {
  // Clean up indentation: find min indentation of non-empty lines
  const lines = code.split("\n");
  const nonEmptyLines = lines.filter((line) => line.trim().length > 0);
  const minIndent = nonEmptyLines.reduce((min, line) => {
    const indent = line.match(/^ */)[0].length;
    return indent < min ? indent : min;
  }, Infinity);

  const cleanedCode = lines
    .map((line) => (line.trim().length > 0 ? line.slice(minIndent) : ""))
    .join("\n")
    .trim();

  return (
    <div className="code-window">
      <div className="code-header">
        <div className="code-dots">
          <div className="code-dot red"></div>
          <div className="code-dot yellow"></div>
          <div className="code-dot green"></div>
        </div>
        <div className="code-lang">{lang}</div>
      </div>
      <pre className="code-body">{cleanedCode}</pre>
    </div>
  );
}

function NotesTab({ topic }) {
  const [open, setOpen] = useState(0);

  // Helper to split content into text and code blocks
  const renderContent = (content) => {
    // Regex to find <script>...</script> blocks
    const parts = content.split(/(<script>[\s\S]*?<\/script>)/g);
    return parts.map((part, i) => {
      if (part.startsWith("<script>")) {
        const code = part.replace(/<\/?script>/g, "");
        return <CodeBlock key={i} code={code} lang="javascript" />;
      }
      return (
        <p key={i} style={{ margin: "10px 0", lineHeight: 1.6 }}>
          {part}
        </p>
      );
    });
  };

  return (
    <div className="notes-container">
      {topic.sections.map((sec, i) => (
        <div
          key={i}
          className="note-section"
          style={{
            marginBottom: "1.5rem",
            borderRadius: "16px",
            overflow: "hidden",
            border: `1px solid ${i === open ? topic.border : "#e2e8f0"}`,
            background: "white",
            boxShadow: i === open ? "0 10px 25px -5px rgba(0, 0, 0, 0.1)" : "none",
          }}
        >
          <button
            onClick={() => setOpen(i === open ? -1 : i)}
            style={{
              width: "100%",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "1.25rem 1.5rem",
              border: "none",
              cursor: "pointer",
              textAlign: "left",
              background: i === open ? topic.color : "#f8fafc",
              transition: "all 0.3s ease",
            }}
          >
            <span
              style={{
                fontWeight: 800,
                fontSize: "1.1rem",
                color: i === open ? (topic.id === "css" ? "#1e293b" : "#ffffff") : "#1e293b",
              }}
            >
              {sec.title}
            </span>
            <span
              style={{
                fontSize: "1.2rem",
                transition: "transform 0.3s ease",
                transform: i === open ? "rotate(180deg)" : "none",
                color: i === open ? (topic.id === "css" ? "#1e293b" : "#ffffff") : "#64748b",
              }}
            >
              ▾
            </span>
          </button>
          {i === open && (
            <div style={{ padding: "1.5rem", background: "#ffffff" }}>
              {renderContent(sec.content)}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}


function QuizTab() {
  const [filter, setFilter] = useState("all");
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const filtered = filter === "all" ? quizData : quizData.filter(q => q.topic === filter);

  const score = submitted ? filtered.filter((q, i) => answers[i] === q.answer).length : 0;

  return (
    <div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 20, justifyContent: "center" }}>
        {["all", "html", "css", "js"].map(f => (
          <button key={f} onClick={() => { setFilter(f); setAnswers({}); setSubmitted(false); }} style={{
            padding: "7px 18px", borderRadius: 20, border: "1.5px solid #6366f1",
            background: filter === f ? "#6366f1" : "#fff",
            color: filter === f ? "#fff" : "#6366f1",
            fontWeight: 700, fontSize: 12, cursor: "pointer", fontFamily: "monospace",
          }}>
            {f === "all" ? "All Topics" : f.toUpperCase()}
          </button>
        ))}
      </div>

      {submitted && (
        <div style={{
          background: score / filtered.length >= 0.7 ? "#dcfce7" : "#fef9c3",
          border: `1.5px solid ${score / filtered.length >= 0.7 ? "#16a34a" : "#ca8a04"}`,
          borderRadius: 10, padding: "14px 20px", marginBottom: 20, textAlign: "center",
        }}>
          <div style={{ fontSize: 26, fontWeight: 800 }}>{score} / {filtered.length}</div>
          <div style={{ fontSize: 14, color: "#555" }}>{Math.round(score / filtered.length * 100)}% — {score / filtered.length >= 0.7 ? "Great! 🎉" : "Keep revising 📚"}</div>
        </div>
      )}

      {filtered.map((q, i) => {
        const sel = answers[i];
        const correct = submitted && sel === q.answer;
        const wrong = submitted && sel !== undefined && sel !== q.answer;
        return (
          <div key={i} style={{
            marginBottom: 16, borderRadius: 10, overflow: "hidden",
            border: submitted ? (correct ? "1.5px solid #16a34a" : wrong ? "1.5px solid #dc2626" : "1.5px solid #e5e7eb") : "1.5px solid #e5e7eb",
          }}>
            <div style={{ padding: "12px 16px", background: submitted ? (correct ? "#f0fdf4" : wrong ? "#fef2f2" : "#f9fafb") : "#f9fafb", borderBottom: "1px solid #e5e7eb" }}>
              <div style={{ fontSize: 11, color: "#6b7280", fontFamily: "monospace", marginBottom: 3 }}>Q{i + 1} · {q.topic.toUpperCase()}</div>
              <p style={{ margin: 0, fontWeight: 700, fontSize: 14, lineHeight: 1.5 }}>{q.q}</p>
            </div>
            <div style={{ padding: "10px 16px", background: "#fff" }}>
              {q.options.map((opt, oi) => {
                let bg = "#fff", border = "1.5px solid #e5e7eb", color = "#333";
                if (submitted) {
                  if (oi === q.answer) { bg = "#dcfce7"; border = "1.5px solid #16a34a"; color = "#166534"; }
                  else if (oi === sel) { bg = "#fee2e2"; border = "1.5px solid #dc2626"; color = "#991b1b"; }
                } else if (sel === oi) { bg = "#eff6ff"; border = "1.5px solid #3b82f6"; color = "#1d4ed8"; }
                return (
                  <button key={oi} onClick={() => !submitted && setAnswers(p => ({ ...p, [i]: oi }))} style={{
                    display: "block", width: "100%", textAlign: "left", padding: "8px 12px", marginBottom: 6,
                    borderRadius: 6, background: bg, border, color, fontSize: 13,
                    cursor: submitted ? "default" : "pointer", fontFamily: "inherit", lineHeight: 1.4, transition: "all 0.15s",
                  }}>
                    <span style={{ fontWeight: 700, marginRight: 8, fontFamily: "monospace" }}>{["A","B","C","D"][oi]}.</span>
                    {opt}{submitted && oi === q.answer && " ✓"}{submitted && oi === sel && oi !== q.answer && " ✗"}
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}

      <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 8 }}>
        {!submitted ? (
          <button onClick={() => setSubmitted(true)} disabled={Object.keys(answers).length === 0} style={{
            padding: "12px 36px", background: "#6366f1", color: "#fff", border: "none",
            borderRadius: 8, fontSize: 15, fontWeight: 700, cursor: Object.keys(answers).length === 0 ? "not-allowed" : "pointer",
            opacity: Object.keys(answers).length === 0 ? 0.5 : 1, fontFamily: "inherit",
          }}>Submit Answers</button>
        ) : (
          <button onClick={() => { setAnswers({}); setSubmitted(false); }} style={{
            padding: "12px 36px", background: "#16a34a", color: "#fff", border: "none",
            borderRadius: 8, fontSize: 15, fontWeight: 700, cursor: "pointer", fontFamily: "inherit",
          }}>Try Again</button>
        )}
      </div>
    </div>
  );
}

function CodeTab() {
  const [open, setOpen] = useState(0);
  return (
    <div>
      <p style={{ textAlign: "center", color: "#666", fontSize: 14, marginBottom: 20 }}>
        These are the most exam-likely code snippets. Study every one.
      </p>
      {codeExamples.map((ex, i) => (
        <div key={i} style={{ marginBottom: 12, borderRadius: 10, overflow: "hidden", border: `1.5px solid ${i === open ? "#6366f1" : "#e5e7eb"}` }}>
          <button onClick={() => setOpen(i === open ? -1 : i)} style={{
            width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center",
            padding: "14px 18px", border: "none", cursor: "pointer", textAlign: "left",
            background: i === open ? "#6366f1" : "#f9fafb", fontFamily: "inherit",
          }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: 15, color: i === open ? "#fff" : "#1a1a1a" }}>{ex.title}</div>
              <div style={{ fontSize: 12, color: i === open ? "#c7d2fe" : "#888", marginTop: 2 }}>{ex.description}</div>
            </div>
            <span style={{ fontSize: 18, color: i === open ? "#fff" : "#888", transform: i === open ? "rotate(180deg)" : "none", transition: "transform 0.2s" }}>▾</span>
          </button>
          {i === open && (
            <pre style={{
              margin: 0, padding: "18px 20px",
              background: "#1e1e2e", color: "#cdd6f4",
              fontSize: 13, lineHeight: 1.7, overflowX: "auto",
              fontFamily: "'Courier New', monospace", whiteSpace: "pre-wrap",
            }}>
              {ex.code}
            </pre>
          )}
        </div>
      ))}
    </div>
  );
}

function ExpectedTab() {
  return (
    <div>
      <p style={{ textAlign: "center", color: "#666", fontSize: 14, marginBottom: 20 }}>
        Based on your past paper — these are the question patterns to expect. Revise each one.
      </p>
      {expectedQuestions.map((cat, i) => (
        <div key={i} style={{ marginBottom: 24 }}>
          <div style={{
            background: ["#E44D26","#264DE4","#C8A000"][i], color: i === 1 ? "#fff" : "#fff",
            padding: "10px 18px", borderRadius: "8px 8px 0 0", fontWeight: 800, fontSize: 15,
            letterSpacing: 1,
          }}>
            {["🏗️","🎨","⚡"][i]} {cat.category}
          </div>
          <div style={{ background: "#f9fafb", border: "1.5px solid #e5e7eb", borderTop: "none", borderRadius: "0 0 8px 8px", padding: "14px 18px" }}>
            {cat.questions.map((q, j) => (
              <div key={j} style={{ display: "flex", gap: 12, marginBottom: 10, alignItems: "flex-start" }}>
                <span style={{ background: ["#E44D26","#264DE4","#C8A000"][i], color: "#fff", borderRadius: "50%", width: 22, height: 22, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, flexShrink: 0, marginTop: 1 }}>{j+1}</span>
                <p style={{ margin: 0, fontSize: 14, lineHeight: 1.55, color: "#2c2c2a" }}>{q}</p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────

// ─── MAIN COMPONENT ──────────────────────────────────────────────────────────

export function ExamPrep() {
  const [activeTopic, setActiveTopic] = useState("html");
  const [activeTab, setActiveTab] = useState("notes");

  const topic: any = topics.find(t => t.id === activeTopic);

  const tabs = [
    { key: "notes",    label: "📖 Notes" },
    { key: "code",     label: "💻 Key Code" },
    { key: "expected", label: "🎯 Expected Qs" },
    { key: "quiz",     label: "✏️ Quiz" },
  ];

  return (
    <div style={{ fontFamily: "'Georgia', serif", minHeight: "100vh", background: "#FAFAF8", color: "#1C1C1A" }}>
      {/* Header */}
      <div style={{ background: "linear-gradient(135deg, #0f172a 0%, #1e3a5f 100%)", padding: "28px 20px 22px", textAlign: "center" }}>
        <div style={{ fontSize: 11, letterSpacing: 4, color: "#94a3b8", fontFamily: "monospace", marginBottom: 6, textTransform: "uppercase" }}>
          NAUB · CSC 211/212 · Web Programming
        </div>
        <h1 style={{ margin: 0, fontSize: 26, fontWeight: 800, color: "#f1f5f9", lineHeight: 1.2 }}>
          Exam Prep: HTML, CSS & JavaScript
        </h1>
        <p style={{ margin: "8px 0 0", fontSize: 13, color: "#64748b" }}>
          Notes · Key Code Snippets · Expected Questions · Practice Quiz
        </p>
      </div>

      {/* Topic Selector */}
      <div style={{ background: "#fff", borderBottom: "1px solid #e5e7eb", padding: "14px 20px", display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
        {topics.map((t: any) => (
          <TopicPill key={t.id} topic={t} active={activeTopic === t.id} onClick={() => { setActiveTopic(t.id); setActiveTab("notes"); }} />
        ))}
      </div>

      {/* Tab Nav */}
      <div style={{ background: "#f1f5f9", borderBottom: "1px solid #e5e7eb", display: "flex", justifyContent: "center", gap: 2, padding: "0 12px", overflowX: "auto" }}>
        {tabs.map(t => (
          <button key={t.key} onClick={() => setActiveTab(t.key)} style={{
            padding: "13px 18px", border: "none", cursor: "pointer", fontFamily: "inherit",
            fontSize: 13, fontWeight: 600, whiteSpace: "nowrap",
            background: activeTab === t.key ? "#fff" : "transparent",
            color: activeTab === t.key ? "#1a1a1a" : "#64748b",
            borderRadius: activeTab === t.key ? "6px 6px 0 0" : 0,
            borderBottom: activeTab === t.key ? `3px solid ${topic.color}` : "3px solid transparent",
            transition: "all 0.2s",
          }}>{t.label}</button>
        ))}
      </div>

      {/* Content */}
      <div style={{ maxWidth: 820, margin: "0 auto", padding: "24px 16px 60px" }}>
        {activeTab === "notes"    && <NotesTab    topic={topic} />}
        {activeTab === "code"     && <CodeTab />}
        {activeTab === "expected" && <ExpectedTab />}
        {activeTab === "quiz"     && <QuizTab />}
      </div>
    </div>
  );
}
