# ex24 — 3-Tier Pricing Table (Pure CSS)

## Description

Course exercise "Bài 24": a responsive 3-tier course pricing table built with
pure HTML5, CSS Grid, and Flexbox (no Bootstrap).

- `.luoi-gia` arranges three equal-height `<article class="plan">` cards in a
  3-column grid (`repeat(3, 1fr)`): **Starter** (`0 đ`), **Pro** (`499 k/tháng`,
  includes **Bootstrap 6**), and **Team** (`1.2 tr/tháng`).
- The highlighted middle card (`.plan.hot`) uses a `2px solid #4f46e5` border,
  `transform: translateY(-10px)`, indigo drop shadow `rgba(79, 70, 229, 0.22)`,
  and a solid `#4f46e5` button.
- Each card uses column Flexbox with `.quyen-loi { flex: 1; }` and matching
  `id` anchors (`#starter`, `#pro`, `#team`) so all three CTA buttons align
  evenly and resolve cleanly.
- Responsive breakpoints at `768px` (stacks to 1 column and removes `translateY`
  on `.plan.hot`) and `480px`, plus dark mode and reduced-motion support.

## Directory

```
ex24/
├── css/
│   └── style.css
├── docs/
│   ├── preview-mobile.png
│   └── preview.png
├── index.html
└── README.md
```

## Installation & Run

```bash
git clone https://github.com/phhuhoangthanh-tech/cse122-2551261067.git
cd cse122-2551261067/ex24
```

Open `index.html` in Chrome or Edge. No build step and no external libraries.

## Usage

Open `index.html` to compare the three plans, hover over standard cards for the
subtle lift animation, and resize below `768px` to verify the stacked layout.

## Screenshot

![ex24 desktop preview](docs/preview.png)

*Figure 1: ex24 pricing table rendered in Chrome (desktop light mode).*

![ex24 mobile preview](docs/preview-mobile.png)

*Figure 2: ex24 single-column responsive stack below 768px (`390px` viewport).*

## Author & Contact

- **Name:** Hoang Thanh Phu
- **Student ID:** 2551261067
- **Email:** phhuhoangthanh@gmail.com
- **Course:** CSE122 — Fundamental Web Application Development
- **GitHub:** https://github.com/phhuhoangthanh-tech
