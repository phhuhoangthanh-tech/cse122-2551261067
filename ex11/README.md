# ex11 — Vietnamese Landmarks Photo Gallery

## Description

A dark gallery page showing six landmarks as captioned cards in a responsive
grid. The exercise practises `<figure>` with `<figcaption>` and image cropping.

- `.luoi-anh` is a grid of `repeat(3, 1fr)` with `gap: 18px`.
- Each `<figure>` is a card: `background-color: #1E293B`, `border-radius: 10px`,
  `overflow: hidden` and the default figure margin reset to `0`.
- `figure img` fixes every tile to `height: 170px` and crops with `object-fit: cover`.
- `figcaption` keeps the numbered caption inside the dark card.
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
4. Narrow the window: the grid stays at three columns, so the tiles shrink.

## Known issues

- `repeat(3, 1fr)` is fixed; `repeat(auto-fill, minmax(240px, 1fr))` plus an
  `@media` query would let the gallery drop to two or one column.
- The `<img>` tags declare no `width`/`height`, so the layout shifts while photos load.
- The wrapper is `<div class="thu-vien">` rather than `<main>`, and colours are
  hard-coded instead of living in `:root`.

## Screenshot

![ex11 result](images/ket-qua.png)

*Figure: ex11 rendered in Chrome at a desktop window width.*

## Author & Contact

- **Name:** Phu Hoang Thanh
- **Student ID:** 2551261067
- **Email:** phhuhoangthanh@gmail.com
- **Course:** CSE122 — Fundamental Web Application Development
- **GitHub:** https://github.com/phhuhoangthanh-tech
