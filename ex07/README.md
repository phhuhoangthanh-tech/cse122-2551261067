# ex07 — Shampoo Promotion Leaflet

## Description

A promotion leaflet for Double Rich shampoo: a red masthead, a slogan strip and
a two-column body of rules and prizes. The exercise practises floated columns
and a pseudo-element bullet.

- `<article class="khung-km">` is a centred white card with `box-shadow`.
- `<header>` carries the red masthead, `.dai-phu` the pink slogan strip.
- `.cot-phai` floats right at `width: 50%` and carries a `border-left` divider.
- `.cot-phai img` floats inside that column at a fixed `170px` width with `height: auto`,
  and the `<img>` tags carry the real `148x148` pixel size for the reserved box.
- `.cot-phai img:hover` scales the bottle to `1.04`.
- The palette lives in `:root`: `--brand`, `--brand-tint`, `--page-bg`, `--card-bg`,
  `--rule`, `--card-shadow`.
- `.muc-chinh::before` draws an 8px hollow square as a custom list bullet.
- `.cot-trai .muc-chinh:not(:first-of-type)` adds space above every later heading.

## Installation & Run

```bash
git clone https://github.com/phhuhoangthanh-tech/cse122-2551261067.git
cd cse122-2551261067/ex07
```

Open `index.html` in Chrome or Edge. The photo is `ex07/images/double-rich.jpg`.

## Usage

1. Load the page and check the red masthead spans the full card width.
2. Look for the small hollow square in front of each section heading.
3. Confirm the product photo floats inside the right-hand column.
4. Narrow the window below 640px: the float is released and both columns go full width.

## Known issues

- `.cot-trai` sets `clear: both`, which pushes it below the floated column
  instead of beside it, so the two halves stack rather than sit side by side.
- The class names are reversed for the source order: the "right" column is the
  first child of `.phan-than`.


## Screenshot

![ex07 result](images/ket-qua.png)

*Figure: ex07 rendered in Chrome at a desktop window width.*

## Author & Contact

- **Name:** Hoang Thanh Phu
- **Student ID:** 2551261067
- **Email:** phhuhoangthanh@gmail.com
- **Course:** CSE122 — Fundamental Web Application Development
- **GitHub:** https://github.com/phhuhoangthanh-tech
