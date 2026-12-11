# ex09 — Personal CV Card

## Description

A one-page curriculum vitae drawn as a card: a blue gradient identity column on
the left and the detail sections on the right. The exercise practises nested
grid and flex layouts without any image asset.

- `.the-cv` is a grid of `280px 1fr` with `border-radius: 12px` and `overflow: hidden`.
- `<div class="khung-cv">` is a `flex-direction: column` wrapper that centres the
  card, with `<main>` holding the `<article class="the-cv">` card.
- `.cot-trai` is an `<aside>` filled by `linear-gradient(180deg, var(--primary),
  var(--primary-deep))`; a `<header>` wraps the name and the job title.
- `.avatar` is a 110px circle made with `border-radius: 50%` and flex centring,
  holding the initials instead of a photo.
- `.lien-he` lists contact lines through HTML entities (`&#9993;`, `&#9742;`, `&#8962;`, `&#9873;`).
- `.ky-nang` is a `flex-wrap` row of pill tags built from `border-radius: 999px`.
- The name is the single `<h1>`; every section title is an `<h2>` under it.
- `.cot-phai h2` underlines each heading with a `2px` bottom border.
- `.ky-nang li:hover` lifts each pill by `2px` with a `transform`.
- `.lien-he li` uses `overflow-wrap: break-word`, so a long email never widens
  the 280px column.
- A `<footer class="chan-trang">` closes the page with the copyright line.
- The palette lives in `:root`: `--primary`, `--primary-deep`, `--soft`, `--card-bg`,
  `--page-bg`, `--ink`, `--card-shadow`.
- `@media (max-width: 700px)` stacks the identity column above the detail column.

## Installation & Run

```bash
git clone https://github.com/phhuhoangthanh-tech/cse122-2551261067.git
cd cse122-2551261067/ex09
```

Open `index.html` in Chrome or Edge. The page has no image files.

## Usage

1. Load the page and check the card is centred on both axes.
2. Confirm the avatar is a true circle with the initials centred inside it.
3. Read the skill row: the tags wrap onto new lines as the card narrows.
4. Hover Portfolio, Facebook or LinkedIn to see the underline, then resize below
   700px to watch the two columns stack.

## Screenshot

![ex09 result](images/ket-qua.png)

*Figure: ex09 rendered in Chrome at a desktop window width.*

## Author & Contact

- **Name:** Hoang Thanh Phu
- **Student ID:** 2551261067
- **Email:** phhuhoangthanh@gmail.com
- **Course:** CSE122 — Fundamental Web Application Development
- **GitHub:** https://github.com/phhuhoangthanh-tech
