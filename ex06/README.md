# ex06 — Hanoi Dishes Ranking Table

## Description

A photo of a bowl beside an eight-row dish list. The exercise practises table
markup with `<thead>` and `<tbody>`, collapsed borders and zebra striping.

- `.bo-cuc` is a grid of `220px 1fr` with `gap: 24px` and `align-items: start`.
- `table` uses `border-collapse: collapse` plus a soft `box-shadow` on the white card.
- `thead th` paints the orange header row with left-aligned white text.
- `tbody tr:nth-child(odd)` and `:nth-child(even)` alternate the row backgrounds.
- `tbody td` draws only a `border-bottom`, which keeps the grid lines light.
- The serif stack `"Times New Roman", Times, serif` runs across the whole page.

## Installation & Run

```bash
git clone https://github.com/phhuhoangthanh-tech/cse122-2551261067.git
cd cse122-2551261067/ex06
```

Open `index.html` in Chrome or Edge. The photo is `ex06/images/Bat.gif`.

## Usage

1. Load the page and check the header row is orange with white text.
2. Count eight numbered dish rows under the header.
3. Read down the list and confirm the rows alternate white and cream.
4. Check the bowl image fills its 220px column without stretching.

## Known issues

- The rule is written `.h1`, a class selector, while the markup has a plain `<h1>`
  element, so the title never gets its orange centred styling.
- `tr:first-child` in the width rule matches the first row, not the first cell;
  it should be `td:first-child`.
- The page uses `<div>` wrappers instead of `<header>`/`<main>`, and there is no
  `:root` or `@media` block.

## Screenshot

![ex06 result](images/ket-qua.png)

*Figure: ex06 rendered in Chrome at a desktop window width.*

## Author & Contact

- **Name:** Phu Hoang Thanh
- **Student ID:** 2551261067
- **Email:** phhuhoangthanh@gmail.com
- **Course:** CSE122 — Fundamental Web Application Development
- **GitHub:** https://github.com/phhuhoangthanh-tech
