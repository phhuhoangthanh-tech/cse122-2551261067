# ex20 — CSS3 & SVG Filter Lab

## Description

Course exercise "Bài 20": a pure-CSS interactive lab showcasing 13 image effects
replacing legacy IE filters with CSS3 `filter`, `transform`, `mask-image`, and an
inline SVG displacement filter (`<filter id="song">`).

- `.khung-anh` (`#1c2226`, `border-radius: 12px`) displays `images/hoahong.gif`
  above the italic gold gradient heading *Special For You*.
- 13 radio-backed buttons in `.thanh-nut`: `Gray` (default active `#0d6efd`),
  `Xray`, `Invert`, `FlipH`, `FlipV`, `Glow`, `Shadow`, `Bold Shadow`,
  `DropShadow`, `Blur`, `Wave`, `Mask`, and `Alpha`.
- Keyboard accessible via visually hidden native radio inputs with
  `:focus-visible` outlines.
- All colors are declared in `:root`, with a `480px` mobile breakpoint and
  `@media (prefers-reduced-motion: reduce)`.

## Directory

```
ex20/
├── css/
│   └── style.css
├── docs/
│   └── ket-qua.png
├── images/
│   └── hoahong.gif
├── index.html
└── README.md
```

## Installation & Run

```bash
git clone https://github.com/phhuhoangthanh-tech/cse122-2551261067.git
cd cse122-2551261067/ex20
```

Open `index.html` in Chrome or Edge. No build step and no JavaScript required.

## Usage

Click any of the 13 effect buttons (or focus a button and use Arrow keys) to
apply the corresponding CSS3/SVG effect to `hoahong.gif`.

## Screenshot

![ex20 result](docs/ket-qua.png)

*Figure: ex20 rendered in Chrome with the default Gray filter active.*

## Author & Contact

- **Name:** Hoang Thanh Phu
- **Student ID:** 2551261067
- **Email:** phhuhoangthanh@gmail.com
- **Course:** CSE122 — Fundamental Web Application Development
- **GitHub:** https://github.com/phhuhoangthanh-tech
