# ex02 — "Bất đáo Trường Thành phi hảo hán…" (Great Wall Travel Banner)

## Description

A promotional article for a China tour built around the headline
"Bất đáo Trường Thành phi hảo hán…". The exercise practises placing a floated
image inside a text block and styling the surrounding container.

- `<main class="trang-banner">` wraps `<article class="banner">` with `<header>` for the headline.
- `aria-label="Hành trình du lịch Trung Hoa"` describes the article to assistive technology.
- `<figure class="anh-noi">` floats right so the three paragraphs wrap around the photo, and its `<figcaption>` names the landmark.
- The `<img>` declares `width="1000" height="800"`, the real pixel size of `images/greatwall.jpg`, so the browser reserves the space before the photo loads.
- `.banner::after` clears the float so the gold background never gets cut off.
- `<footer class="lien-he">` closes the article with the agency contact line and clears the float first.
- The gradient and text colours come from `:root`: `--gold-top`, `--gold-bottom`, `--text-on-gold`, `--image-border`, `--card-shadow`.
- `@media (max-width: 700px)` un-floats the figure and lets it span the full width.

## Installation & Run

```bash
git clone https://github.com/phhuhoangthanh-tech/cse122-2551261067.git
cd cse122-2551261067/ex02
```

Open `index.html` in Chrome or Edge. The photo is `ex02/images/greatwall.jpg`;
the file name is lower-case ASCII with no spaces or diacritics so the path
resolves the same way on Windows and on the Linux server behind GitHub Pages.

## Usage

1. Open the page and read the three itinerary paragraphs.
2. Check the text wraps around the photo on the right and the caption sits under it.
3. Inspect the bottom edge of the gold card — it still contains the floated figure.
4. Confirm the contact footer renders below the text, separated by a thin rule.
5. Resize below 700px: the figure moves above the text and fills the card width.

## Screenshot

![ex02 result](images/ket-qua.png)

*Figure: ex02 rendered in Chrome at a desktop window width.*

## Author & Contact

- **Name:** Hoang Thanh Phu
- **Student ID:** 2551261067
- **Email:** phhuhoangthanh@gmail.com
- **Course:** CSE122 — Fundamental Web Application Development
- **GitHub:** https://github.com/phhuhoangthanh-tech
