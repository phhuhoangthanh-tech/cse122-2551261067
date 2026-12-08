# ex04 — Da Nang City Article

## Description

A single-column travel article about Da Nang: a full-width banner photo, a drop
cap on each paragraph and a coloured sub-heading bar. The exercise practises
semantic landmarks, `object-fit` cropping and a `transform` hover effect.

- `<main class="bai-viet">` is a flex column with `gap: 18px`, capped at `850px`.
- `<header class="dau-bai">` holds the two-line `<h1>` (`text-transform: uppercase`,
  `<span>` on its own line through `display: block` and `font-size: 0.7em`) and the banner.
- Each part of the body is its own `<section class="noi-dung">` with an `aria-label`.
- The "Cầu Rồng" strip is an `<h2 class="tieu-de-phu">`, not a styled paragraph, so
  assistive technology announces it as a heading.
- `.anh-banner` spans the container and crops to `max-height: 280px` with
  `object-fit: cover`; the header clips the zoom through `overflow: hidden`.
- `.anh-banner:hover` applies `transform: scale(1.02)` with
  `transition: transform 0.3s ease`.
- `.doan-van::first-letter` floats the opening letter at `3rem` to build the drop cap.
- `<strong>` marks the two place names that must stand out inside the first paragraph.
- `<footer class="chan-bai">` closes the article under a thin rule.
- Colours are declared once in `:root`: `--primary`, `--accent`, `--page-bg`,
  `--on-primary`, `--rule`, `--muted`.
- `@media (max-width: 600px)` trims the body padding, the title size, the drop cap
  and left-aligns the sub-heading bar.

## Installation & Run

```bash
git clone https://github.com/phhuhoangthanh-tech/cse122-2551261067.git
cd cse122-2551261067/ex04
```

Open `index.html` in Chrome or Edge, or serve the repository root with Live
Server and visit `/ex04/`. The photo is `ex04/images/da-nang.jpg`, a lower-case
ASCII name with no spaces so the path resolves the same way on Windows and on
the Linux server behind GitHub Pages.

## Usage

1. Load the page and confirm the heading shows on two lines, both upper-case.
2. Check the banner photo is cropped to a strip instead of stretched.
3. Hover the photo: it scales to 1.02 and the header clips the overflow.
4. Look at each paragraph: the opening letter is oversized and floats left.
5. Confirm the blue sub-heading bar is an `<h2>` — inspect it in DevTools.
6. Resize below 600px: the padding, the title and the drop cap all shrink.

## Screenshot

![ex04 result](images/ket-qua.png)

*Figure: ex04 rendered in Chrome at a desktop window width.*

## Author & Contact

- **Name:** Hoang Thanh Phu
- **Student ID:** 2551261067
- **Email:** phhuhoangthanh@gmail.com
- **Course:** CSE122 — Fundamental Web Application Development
- **GitHub:** https://github.com/phhuhoangthanh-tech
