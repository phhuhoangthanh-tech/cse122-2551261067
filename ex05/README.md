# ex05 — Fresh Flower Company Profile

## Description

A two-column company profile for a flower shop: a rose photo on the left and
two labelled list blocks on the right. The exercise practises CSS Grid for the
page skeleton and the different `list-style-type` markers.

- `.khung-chua` caps the page at `max-width: 750px` and centres it, and the grid is
  nested inside that wrapper so both columns stay under the title.
- `.bo-cuc-2-cot` is a grid with `grid-template-columns: 220px 1fr` and `gap: 24px`.
- `align-items: start` keeps the short left column from stretching to the text height.
- `.cot-trai img` uses `max-width: 100%` with `height: auto` so the gif never overflows.
- `.nhan-muc` headings are `display: inline-block` so the pink highlight hugs the words.
- `.ds-vuong` uses `list-style-type: square`, `.ds-tron` uses `circle`.
- `.ban-quyen` centres the copyright line with `text-decoration: underline`.

## Installation & Run

```bash
git clone https://github.com/phhuhoangthanh-tech/cse122-2551261067.git
cd cse122-2551261067/ex05
```

Open `index.html` in Chrome or Edge. The photo is `ex05/images/Rose.gif`.

## Usage

1. Load the page and confirm the rose sits in a fixed 220px column.
2. Compare the two lists: the introduction has square markers, the contact list has circles.
3. Check the pink background of "1.Giới thiệu" wraps the text only, not the whole row.
4. Narrow the window: the grid keeps two columns, so the text column shrinks first.

## Known issues

- `columns: 220px 1fr` inside `.bo-cuc-2-cot` is the multi-column property, not a
  grid one; it is invalid here and has no effect.
- The layout is built from `<div>` only — no `<header>`, `<main>` or `<section>`.
- The `<title>` starts with a space, and the file has no `:root` or `@media` block.

## Screenshot

![ex05 result](images/ket-qua.png)

*Figure: ex05 rendered in Chrome at a desktop window width.*

## Author & Contact

- **Name:** Phu Hoang Thanh
- **Student ID:** 2551261067
- **Email:** phhuhoangthanh@gmail.com
- **Course:** CSE122 — Fundamental Web Application Development
- **GitHub:** https://github.com/phhuhoangthanh-tech
