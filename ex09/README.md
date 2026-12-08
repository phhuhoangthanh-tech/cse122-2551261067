# ex09 — Personal CV Card

## Description

A one-page curriculum vitae drawn as a card: a blue gradient identity column on
the left and the detail sections on the right. The exercise practises nested
grid and flex layouts without any image asset.

- `.the-cv` is a grid of `280px 1fr` with `border-radius: 12px` and `overflow: hidden`.
- `.cot-trai` is an `<aside>` filled by `linear-gradient(180deg, #1565C0, #0D3F7A)`.
- `.avatar` is a 110px circle made with `border-radius: 50%` and flex centring,
  holding the initials instead of a photo.
- `.lien-he` lists contact lines with unicode glyphs (✉ ☎ ⌂ ⚑) rather than an icon font.
- `.ky-nang` is a `flex-wrap` row of pill tags built from `border-radius: 999px`.
- `.cot-phai h3` underlines each heading with a `2px` bottom border.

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
4. Hover Portfolio, Facebook or LinkedIn to see the underline.

## Known issues

- The three link lines use `href="#"`, so they only jump back to the top.
- There is no `@media` query, so below roughly 600px the fixed 280px column
  squeezes the detail text hard.
- Colours are hard-coded instead of living in a `:root` block.

## Screenshot

![ex09 result](images/ket-qua.png)

*Figure: ex09 rendered in Chrome at a desktop window width.*

## Author & Contact

- **Name:** Phu Hoang Thanh
- **Student ID:** 2551261067
- **Email:** phhuhoangthanh@gmail.com
- **Course:** CSE122 — Fundamental Web Application Development
- **GitHub:** https://github.com/phhuhoangthanh-tech
