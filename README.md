# Calculator

Digit Studio is a responsive browser calculator built with HTML, CSS Grid and vanilla JavaScript. It supports addition, subtraction, multiplication, division, decimals, chained expressions and standard operator precedence.

[Screen walkthrough](./demo.mp4)

## Objective

Build an accessible browser calculator for the four basic arithmetic operations.

## Tools and steps performed

Used HTML5 for the controls, CSS Grid for the keypad and vanilla JavaScript for input and evaluation. Built the display and keys, connected event listeners, implemented precedence and error handling, then checked keyboard and button interactions in the browser.

## Outcome

The calculator supports chained decimal calculations, clearing, backspace and division-by-zero recovery.

## Run

From this project folder run `node serve.js`, then open [the calculator](http://localhost:8080/). You can also open `index.html` directly.

## Try it

- Enter `5 + 3 × 2 =` to get 11.
- Use C to reset and backspace to remove the last digit.
- Divide by zero to see a recoverable error.
- Use number and operator keys, Enter, Backspace and Escape on your keyboard.

All buttons use event listeners. The arithmetic logic evaluates operators explicitly without `eval()`.
