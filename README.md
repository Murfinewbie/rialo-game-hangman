Simple Hangman (plain JS)
=========================
What you get
- A small single-page Hangman game built with plain HTML/CSS/JS.
- Virtual keyboard (click letters) and keyboard support.
- Hangman gallows with body parts appearing per wrong guess (5 wrong guesses allowed).

Files
- index.html
- style.css
- script.js
- README.md

Run locally (recommended)
1) Using Python 3 (quick): open terminal in this folder and run:
   python -m http.server 3000
   Then open http://localhost:3000 in your browser.

2) Using node 'serve' package:
   npx serve -l 3000
   then open http://localhost:3000

Deploy to Vercel
- Just deploy the folder (it is a static site). Vercel will serve index.html automatically.

How the rules work
- You have 5 wrong guesses. Each wrong guess reveals one body part (head, right arm, left arm, right leg, left leg).
- After 5 wrong guesses the game ends and the correct word is shown.
- Click Restart to play again.

Notes
- The game is intentionally simple, uses only shapes (SVG) for the hangman figure, and plain JavaScript so you can directly import to Vercel.
