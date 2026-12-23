# ex23 — Photo Gallery with Hover Zoom

## Description

Course exercise "Bài 23": a 3-column destination photo gallery featuring smooth
hover zoom and bottom gradient captions built with semantic HTML5 and CSS Grid.

- Six `<figure class="o-anh">` cards arranged in a 3-column grid
  (`repeat(3, 1fr)`, `gap: 18px`), collapsing to 2 columns at `<= 768px` and
  1 column at `<= 480px`.
- Each card uses `border-radius: 12px`, `overflow: hidden`, `180px` image height
  (`object-fit: cover`), subtle shadow lift, and `transform: scale(1.12)` on
  hover or keyboard `focus-visible`.
- Bottom `.lop-phu` `<figcaption>` uses `position: absolute` with a vertical
  `linear-gradient` overlay for readable white captions.
- All colors are declared in `:root`, with `@media (prefers-color-scheme: dark)`
  and `@media (prefers-reduced-motion: reduce)`.

## Directory

```
ex23/
├── css/
│   └── style.css
├── docs/
│   ├── preview-mobile.png
│   └── preview.png
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   ├── 3-thac-ban-gioc.jpg
│   ├── 4-fansipan.jpg
│   ├── 5-mekong.jpg
│   └── 6-phong-nha.jpg
├── index.html
└── README.md
```

## Installation & Run

```bash
git clone https://github.com/phhuhoangthanh-tech/cse122-2551261067.git
cd cse122-2551261067/ex23
```

Open `index.html` in Chrome or Edge. No build step and no external libraries.

## Usage

Hover over (or focus with `Tab`) any destination card to trigger the smooth zoom
effect while keeping the gradient caption pinned at the bottom.

## Screenshot

![ex23 desktop preview](docs/preview.png)

*Figure 1: ex23 gallery rendered in Chrome (desktop light mode).*

![ex23 mobile preview](docs/preview-mobile.png)

*Figure 2: ex23 single-column mobile gallery (`390px` viewport).*

## Author & Contact

- **Name:** Hoang Thanh Phu
- **Student ID:** 2551261067
- **Email:** phhuhoangthanh@gmail.com
- **Course:** CSE122 — Fundamental Web Application Development
- **GitHub:** https://github.com/phhuhoangthanh-tech
