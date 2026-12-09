# ex07 — Shampoo Promotion Leaflet

## Description

A promotion leaflet for Double Rich shampoo: a red masthead, a slogan strip and
a two-column body of rules and prizes. The exercise practises floated columns
and a pseudo-element bullet.

- `<main class="khung-km">` is a centred white card with `box-shadow`, and each
  half of the body is its own `<section>`.
- `<header>` carries the red masthead, `.dai-phu` the pink slogan strip.
- `.phan-than` is a flex row, so `.cot-trai` and `.cot-phai` sit side by side at
  `flex: 1` each, and the `border-left` on the right column draws the divider.
- The left column holds the photo plus "Sản phẩm khuyến mãi" and "Đối tượng
  tham gia"; the right column holds "Cách thức nhận giải".
- `.cot-trai img` floats to the top-right corner of the left column at `170px`
  with `height: auto`, and the tag declares the real `148x148` pixels while
  `loading="lazy"` and `decoding="async"` keep the first paint cheap.
- `.cot-trai img:hover` scales the bottle to `1.04`.
- `.muc-chinh::before` draws an 8px hollow square as a custom list bullet.
- `.cot-trai .muc-chinh:not(:first-of-type)` adds space above every later heading.
- The palette lives in `:root`: `--brand`, `--brand-tint`, `--page-bg`, `--card-bg`,
  `--ink`, `--rule`, `--card-shadow`.
- `@media (max-width: 640px)` unwinds the row into a stack and swaps the vertical
  divider for a horizontal rule.
- `@media (prefers-color-scheme: dark)` restates the palette only, because every
  colour is read through `var()`.

## Directory

```
ex07/
├── css/
│   └── style.css
├── images/
│   ├── double-rich.jpg
│   └── ket-qua.png
├── index.html
└── README.md
```

## Installation & Run

```bash
git clone https://github.com/phhuhoangthanh-tech/cse122-2551261067.git
cd cse122-2551261067/ex07
```

Open `index.html` in Chrome or Edge. The photo is `ex07/images/double-rich.jpg`.

## Usage

1. Load the page and check the red masthead spans the full card width.
2. Confirm the two columns sit side by side with a grey divider between them.
3. Check the product photo floats in the top-right corner of the left column and
   the text wraps along its left edge.
4. Look for the small hollow square in front of each section heading.
5. Narrow the window below 640px: the columns stack and the divider turns
   horizontal.
6. Switch the system to dark mode and reload: the card goes dark while the
   headings keep the brand pink.

## Screenshot

![ex07 result](images/ket-qua.png)

*Figure: ex07 rendered in Chrome at a desktop window width.*

## License

Coursework written for CSE122 — Fundamental Web Application Development, Thuy
Loi University. Published in a public repository for study purposes only; the
Double Rich brand and the product photo belong to their respective owner.

## Author & Contact

- **Name:** Hoang Thanh Phu
- **Student ID:** 2551261067
- **Email:** phhuhoangthanh@gmail.com
- **Course:** CSE122 — Fundamental Web Application Development
- **GitHub:** https://github.com/phhuhoangthanh-tech
