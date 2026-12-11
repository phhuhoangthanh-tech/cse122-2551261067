# ex11 — Vietnamese Landmarks Photo Gallery

## Description

A dark gallery page showing six landmarks as captioned cards in a responsive
grid. The exercise practises `<figure>` with `<figcaption>` and image cropping.

- `<main class="thu-vien">` caps the gallery at `max-width: 1000px`.
- `.luoi-anh` is a grid of `repeat(3, 1fr)` with `gap: 18px`.
- `@media (max-width: 860px)` drops the grid to two columns and `560px` to one.
- The palette lives in `:root`: `--page-bg`, `--card-bg`, `--text`, `--text-soft`, `--muted`.
- Each `<figure>` is a card: `background-color: #1E293B`, `border-radius: 10px`,
  `overflow: hidden` and the default figure margin reset to `0`.
- `figure img` fixes every tile to `height: 170px` and crops with `object-fit: cover`.
- Each `<img>` declares its real `width`/`height`, so the grid does not jump while the
  photos load, and carries `loading="lazy"` / `decoding="async"` for the photos
  further down the page.
- `figure:hover img` scales the photo to `1.05`; the card clips it with `overflow: hidden`.
- `figcaption` keeps the numbered caption inside the dark card and uses `#94A3B8`,
  which stays readable on the `#1E293B` card.
- The page uses a sans-serif stack (`Segoe UI`, Arial) on the dark background.
- `@media (prefers-reduced-motion: reduce)` turns off the zoom and transition.
- The six photos are named `1-…jpg` through `6-…jpg` so the grid order is obvious.

## Installation & Run

```bash
git clone https://github.com/phhuhoangthanh-tech/cse122-2551261067.git
cd cse122-2551261067/ex11
```

Open `index.html` in Chrome or Edge. The photos live in `ex11/images/`.

## Usage

1. Load the page and count two rows of three equal tiles.
2. Check every photo keeps the same height even though the files differ.
3. Read a caption and confirm it sits inside the card, not under the image edge.
4. Narrow the window: three columns become two below 860px, then one below 560px.

## Screenshot

![ex11 result](images/ket-qua.png)

*Figure: ex11 rendered in Chrome at a desktop window width.*

## Author & Contact

- **Name:** Hoang Thanh Phu
- **Student ID:** 2551261067
- **Email:** phhuhoangthanh@gmail.com
- **Course:** CSE122 — Fundamental Web Application Development
- **GitHub:** https://github.com/phhuhoangthanh-tech
