# ex18 — Bông điên điển (2-Column Editorial Layout)

## Description

Course exercise "Bài 18": a Vietnamese culinary article layout built with
semantic HTML5 and CSS3 Grid/Columns.

- `<h1>` (`#e65100`, `30px`) with a block `<span>` subtitle (`0.6em`, weight `400`).
- `.cot-bai` uses a 2-column grid (`2fr 1fr`, `gap: 24px`) pairing two justified
  paragraphs (orange `3rem` drop cap on the first paragraph only via
  `:first-of-type::first-letter`) with `images/Diendien.jpg` (`border-radius: 8px`).
- `<aside>` (`border: 2px solid #2e7d32`, background `#f4fbf4`) displays the
  italic heading *Hương vị miền Nam* and a 7-item list split across two columns
  (`columns: 2`).
- All colors are declared in `:root`, with `@media (prefers-color-scheme: dark)`
  and responsive breakpoints at `680px` and `480px`.

## Directory

```
ex18/
├── css/
│   └── style.css
├── docs/
│   └── ket-qua.png
├── images/
│   └── Diendien.jpg
├── index.html
└── README.md
```

## Installation & Run

```bash
git clone https://github.com/phhuhoangthanh-tech/cse122-2551261067.git
cd cse122-2551261067/ex18
```

Open `index.html` in Chrome or Edge. No build step and no external libraries.

## Usage

Open `index.html` directly to read the article and resize the viewport below
`680px` to verify the single-column layout.

## Screenshot

![ex18 result](docs/ket-qua.png)

*Figure: ex18 rendered in Chrome (desktop light mode).*

## Author & Contact

- **Name:** Hoang Thanh Phu
- **Student ID:** 2551261067
- **Email:** phhuhoangthanh@gmail.com
- **Course:** CSE122 — Fundamental Web Application Development
- **GitHub:** https://github.com/phhuhoangthanh-tech
