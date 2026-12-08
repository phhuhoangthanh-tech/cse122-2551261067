# ex07 — Shampoo Promotion Leaflet

## Description

A promotion leaflet for Double Rich shampoo: a red masthead, a slogan strip and
a two-column body of rules and prizes. The exercise practises floated columns
and a pseudo-element bullet.

- `<article class="khung-km">` is a centred white card with `box-shadow`.
- `<header>` carries the red masthead, `.dai-phu` the pink slogan strip.
- `.cot-phai` floats right at `width: 50%` and carries a `border-left` divider.
- `.cot-phai img` floats inside that column at a fixed `170px` width.
- `.muc-chinh::before` draws an 8px hollow square as a custom list bullet.
- `.cot-trai .muc-chinh:not(:first-of-type)` adds space above every later heading.

## Installation & Run

```bash
git clone https://github.com/phhuhoangthanh-tech/cse122-2551261067.git
cd cse122-2551261067/ex07
```

Open `index.html` in Chrome or Edge. The photo is `ex07/images/DoubleRich.jpg`.

## Usage

1. Load the page and check the red masthead spans the full card width.
2. Look for the small hollow square in front of each section heading.
3. Confirm the product photo floats inside the right-hand column.
4. Resize the window and watch the 50% float collapse under the text.

## Known issues

- `.cot-trai` sets `clear: both`, which pushes it below the floated column
  instead of beside it, so the two halves stack rather than sit side by side.
- The class names are reversed for the source order: the "right" column is the
  first child of `.phan-than`.
- There is no `:root` block and no `@media` query.

## Screenshot

![ex07 result](images/ket-qua.png)

*Figure: ex07 rendered in Chrome at a desktop window width.*

## Author & Contact

- **Name:** Phu Hoang Thanh
- **Student ID:** 2551261067
- **Email:** phhuhoangthanh@gmail.com
- **Course:** CSE122 — Fundamental Web Application Development
- **GitHub:** https://github.com/phhuhoangthanh-tech
