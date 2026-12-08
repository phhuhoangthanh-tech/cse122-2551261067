# ex05 — Fresh Flower Company Profile

## Description

A two-column company profile for a flower shop: a rose photo on the left and
two labelled list blocks on the right. The exercise practises CSS Grid for the
page skeleton and the different `list-style-type` markers.

- `<main class="khung-chua">` caps the page at `max-width: 750px` and centres it, and
  the grid is nested inside it so both columns stay under the title.
- `.bo-cuc-2-cot` collapses to a single column under `600px` (see the `@media` block).
- The palette lives in `:root`: `--brand`, `--highlight`, `--link`, `--page-bg`.
- `.bo-cuc-2-cot` is a grid with `grid-template-columns: 220px 1fr` and `gap: 24px`.
- `align-items: start` keeps the short left column from stretching to the text height.
- `.cot-trai img` uses `max-width: 100%` with `height: auto` so the gif never overflows.
- `.nhan-muc` headings are `display: inline-block` so the pink highlight hugs the words.
- `.ds-vuong` uses `list-style-type: square`, `.ds-tron` uses `circle`.
- `.ban-quyen` centres the copyright line with `text-decoration: underline`.
- `.cot-trai img:hover` scales the photo to `1.02` through a `0.3s` transform transition.

## Installation & Run

```bash
git clone https://github.com/phhuhoangthanh-tech/cse122-2551261067.git
cd cse122-2551261067/ex05
```

Open `index.html` in Chrome or Edge. The photo is `ex05/images/rose.gif`.

## Usage

1. Load the page and confirm the rose sits in a fixed 220px column.
2. Compare the two lists: the introduction has square markers, the contact list has circles.
3. Check the pink background of "1.Giới thiệu" wraps the text only, not the whole row.
4. Narrow the window below 600px: the grid drops to one column under the photo.

## Screenshot

![ex05 result](images/ket-qua.png)

*Figure: ex05 rendered in Chrome at a desktop window width.*

## Author & Contact

- **Name:** Hoang Thanh Phu
- **Student ID:** 2551261067
- **Email:** phhuhoangthanh@gmail.com
- **Course:** CSE122 — Fundamental Web Application Development
- **GitHub:** https://github.com/phhuhoangthanh-tech
