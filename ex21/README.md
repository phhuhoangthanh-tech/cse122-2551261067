# ex21 — 4-Area Portal Layout with CSS Grid Areas

## Description

Course exercise "Bài 21": a 4-region web portal replacing legacy `<frameset>`
layouts with CSS Grid Areas.

- `grid-template-areas: "banner banner banner" "menu main qc"` with a `200px`
  left menu, fluid main area, and `160px` right ad column.
- Banner (`#c62828` gradient with `images/Nen_banner.jpg` and
  `images/LogoTT.gif`) displays *Hệ thống bài tập Lập trình Web*.
- Left menu (`#c62828` → `#8e0000`) lists four course links; `<main>` holds
  *Bài tập HTML cơ bản*, the yellow highlight bar, and an `<article>` card;
  `<aside>` stacks `images/Qcao01.gif` and `images/Qcao02.gif`.
- Dark mode keeps the spec-mandated `#c62828` red accent consistent, and
  breakpoints at `768px` and `480px` collapse the grid into a single column.

## Directory

```
ex21/
├── css/
│   └── style.css
├── docs/
│   ├── preview-mobile.png
│   └── preview.png
├── images/
│   ├── LogoTT.gif
│   ├── Nen_banner.jpg
│   ├── Qcao01.gif
│   └── Qcao02.gif
├── index.html
└── README.md
```

## Installation & Run

```bash
git clone https://github.com/phhuhoangthanh-tech/cse122-2551261067.git
cd cse122-2551261067/ex21
```

Open `index.html` in Chrome or Edge. No build step and no external libraries.

## Usage

Open `index.html` to view the 4-region desktop portal and resize below `768px`
to verify the stacked mobile layout.

## Screenshot

![ex21 desktop preview](docs/preview.png)

*Figure 1: ex21 4-area portal rendered in Chrome (desktop light mode).*

![ex21 mobile preview](docs/preview-mobile.png)

*Figure 2: ex21 single-column responsive stack below 768px (`390px` viewport).*

## Author & Contact

- **Name:** Hoang Thanh Phu
- **Student ID:** 2551261067
- **Email:** phhuhoangthanh@gmail.com
- **Course:** CSE122 — Fundamental Web Application Development
- **GitHub:** https://github.com/phhuhoangthanh-tech
