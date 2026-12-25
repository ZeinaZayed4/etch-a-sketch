# Etch-a-Sketch

A browser sketchpad, built with JavaScript as part of [The Odin Project's Foundations course](https://www.theodinproject.com/lessons/foundations-etch-a-sketch).

## Overview

- `app.js` includes:
    - `createSquares` clears the old grid, builds a new one with the chosen number of squares per side and updates the size label.
    - A `mouseover` listener on the container colors each square the mouse passes over.
    - A click listener on the button asks for a new grid size and validates the input.
- The page starts with a `16x16` grid.
- The grid can be resized from `1` to `100` squares per side, within the same `530px` space.
- The grid is laid out with flexbox.

## Hovering Effects

- Each time the mouse enters a square, it gets a random RGB color.
- Each pass increases the color's opacity by 10%.
- A square reaches full color after 10 hovers.

## Project Structure

```text
etch-a-sketch/
├── index.html
├── style.css
├── app.js
└── README.md
```

## How to use

- **Live site:** [Etch-a-Sketch](https://zeinazayed4.github.io/etch-a-sketch/)
    - Move your mouse over the grid to draw.
    - Pass over a square again to make its color darker.
    - Click **Create a New Grid** and enter a number from 1 to 100 to start over.
- **Locally:** clone this repo and open `index.html` in your web browser.
