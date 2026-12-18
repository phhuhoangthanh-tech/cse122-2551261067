# ex15 — Pocket Calculator (HTML, CSS Grid & JavaScript)

## Description

Course exercise "Bài 15": a pocket calculator web application built with semantic
HTML5, CSS Grid, CSS custom properties, and vanilla JavaScript.

- `<main class="khung-trang">` centres `.may-tinh` (`width: 320px`, dark shell
  `#111827`, `border-radius: 16px`) on a responsive `#f1f5f9` page with
  `@media (prefers-color-scheme: dark)` support.
- `.man-hinh` (`#022c22` background, `#4ade80` monospace text, `aria-live="polite"`)
  shows the current expression (`#phep-tinh`) and result (`#ket-qua`).
- `.ban-phim` uses a 4-column CSS Grid (`grid-template-columns: repeat(4, 1fr)`,
  `gap: 10px`) with colour-coded buttons for clear (`C`), operators (`( )`, `%`,
  `÷`, `×`, `−`, `+`), digits (`0` spanning two columns, `1`–`9`, `.`), and
  equals (`=`).
- `js/script.js` evaluates expressions with a recursive-descent parser (no
  `eval()`), handles parentheses, percentages, decimal input, division-by-zero
  errors, and supports full keyboard input (`0`–`9`, `+`, `-`, `*`, `/`, `%`,
  `(`, `)`, `Enter`, `Backspace`, `Escape`).

## Directory

```
ex15/
├── css/
│   └── style.css
├── docs/
│   └── ket-qua.png
├── js/
│   └── script.js
├── index.html
└── README.md
```

## Installation & Run

```bash
git clone https://github.com/phhuhoangthanh-tech/cse122-2551261067.git
cd cse122-2551261067/ex15
```

Open `index.html` in Chrome or Edge. No build step and no external libraries.

## Usage

1. Click calculator buttons or type on the keyboard to enter numbers and operators.
2. Press `( )` to insert matching opening or closing parentheses.
3. Press `=` or `Enter` to compute the result; press `C` or `Escape` to reset.

## Screenshot

![ex15 result](docs/ket-qua.png)

*Figure: ex15 calculator rendered in Chrome.*

## Author & Contact

- **Name:** Hoang Thanh Phu
- **Student ID:** 2551261067
- **Email:** phhuhoangthanh@gmail.com
- **Course:** CSE122 — Fundamental Web Application Development
- **GitHub:** https://github.com/phhuhoangthanh-tech
