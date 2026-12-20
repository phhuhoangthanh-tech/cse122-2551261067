# ex19 — Mũi Né (2-Column Landmark Page)

## Description

Course exercise "Bài 19": a destination spotlight page for *Mũi Né – Huyền bí và
quyến rũ* built with semantic HTML5 and CSS Grid.

- `.khung-trang` uses a 2-column grid (`300px 1fr`, `gap: 28px`) with
  `images/muine.jpg` (`border-radius: 8px`, `box-shadow`) on the left and the
  editorial copy on the right.
- `<h1>` uses gold `#c9a227` (`28px`) with a double `text-shadow`.
- `.noi-dung` frames two paragraphs inside a `2px dashed #e07b00` box
  (`border-radius: 8px`), highlighting **Phan Thiết** and **Hòn Rơm**.
- All colors and shadows live in `:root`, with `@media (prefers-color-scheme: dark)`
  and responsive breakpoints at `720px` and `480px`.

## Directory

```
ex19/
├── css/
│   └── style.css
├── docs/
│   └── ket-qua.png
├── images/
│   └── muine.jpg
├── index.html
└── README.md
```

## Installation & Run

```bash
git clone https://github.com/phhuhoangthanh-tech/cse122-2551261067.git
cd cse122-2551261067/ex19
```

Open `index.html` in Chrome or Edge. No build step and no external libraries.

## Usage

Open `index.html` directly to view the page and resize below `720px` to verify
the stacked mobile layout.

## Screenshot

![ex19 result](docs/ket-qua.png)

*Figure: ex19 rendered in Chrome (desktop light mode).*

## Author & Contact

- **Name:** Hoang Thanh Phu
- **Student ID:** 2551261067
- **Email:** phhuhoangthanh@gmail.com
- **Course:** CSE122 — Fundamental Web Application Development
- **GitHub:** https://github.com/phhuhoangthanh-tech
