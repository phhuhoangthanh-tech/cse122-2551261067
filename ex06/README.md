# ex06 — Hanoi Dishes Ranking Table

## Description

A photo of a bowl beside an eight-row dish list. The exercise practises table
markup with `<thead>` and `<tbody>`, collapsed borders and zebra striping.

- `<main class="tieu-de">` caps the page at `max-width: 800px`.
- `.bo-cuc` is a grid of `220px 1fr` with `gap: 24px` and `align-items: start`.
- `h1` (the element, not a class) paints the centred orange masthead.
- The palette lives in `:root`: `--brand`, `--page-bg`, `--card-bg`, `--row-alt`,
  `--row-hover`, `--rule`.
- `table` uses `border-collapse: collapse` plus a soft `box-shadow` on the white card.
- `thead th` carries `scope="col"` and paints the orange header row with white text.
- `tbody tr:nth-child(odd)` and `:nth-child(even)` alternate the row backgrounds.
- `tbody td` draws only a `border-bottom`, which keeps the grid lines light.
- `th:first-child, td:first-child` pin the STT column to `60px` and centre it.
- `tbody tr:hover` tints the row under the cursor.
- `@media (max-width: 600px)` stacks the photo above the table.
- The serif stack `"Times New Roman", Times, serif` runs across the whole page.

## Installation & Run

```bash
git clone https://github.com/phhuhoangthanh-tech/cse122-2551261067.git
cd cse122-2551261067/ex06
```

Open `index.html` in Chrome or Edge. The photo is `ex06/images/bat.gif`.

## Usage

1. Load the page and check the header row is orange with white text.
2. Count eight numbered dish rows under the header.
3. Read down the list and confirm the rows alternate white and cream.
4. Check the bowl image fills its 220px column without stretching.
5. Move the cursor down the rows: each one tints as it is hovered.
6. Narrow the window below 600px: the image moves above the table.

## Screenshot

![ex06 result](images/ket-qua.png)

*Figure: ex06 rendered in Chrome at a desktop window width.*

## Author & Contact

- **Name:** Hoang Thanh Phu
- **Student ID:** 2551261067
- **Email:** phhuhoangthanh@gmail.com
- **Course:** CSE122 — Fundamental Web Application Development
- **GitHub:** https://github.com/phhuhoangthanh-tech
