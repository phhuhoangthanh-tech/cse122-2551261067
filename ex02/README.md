# ex02 — Great Wall Travel Banner

## Description

A promotional article for a China tour built around the headline
"Bất đảo Trường Thành phi hảo hán…". The exercise practises placing a floated
image inside a text block and styling the surrounding container.

- `<main class="trang-banner">` wraps `<article class="banner">` with `<header>` for the headline.
- `aria-label="Hành trình du lịch Trung Hoa"` describes the article to assistive technology.
- `.anh-noi` floats right so the three paragraphs wrap around the photo.
- `.banner::after` clears the float so the gold background never gets cut off.
- The gradient and text colours come from `:root`: `--gold-top`, `--gold-bottom`, `--text-on-gold`, `--image-border`, `--card-shadow`.
- `@media (max-width: 700px)` un-floats the image and lets it span the full width.

## Installation & Run

```bash
git clone https://github.com/phhuhoangthanh-tech/cse122-2551261067.git
cd cse122-2551261067/ex02
```

Open `index.html` in Chrome or Edge. The photo is stored in `ex02/images/`.

## Usage

1. Open the page and read the three itinerary paragraphs.
2. Check the text wraps around the photo on the right.
3. Inspect the bottom edge of the gold card — it still contains the floated image.
4. Resize below 700px: the image moves above the text and fills the card width.

## Screenshot

![ex02 result](images/ket-qua.png)

*Figure: ex02 rendered in Chrome at a desktop window width.*

## Author & Contact

- **Name:** Phu Hoang Thanh
- **Student ID:** 2551261067
- **Email:** phhuhoangthanh@gmail.com
- **Course:** CSE122 — Fundamental Web Application Development
- **GitHub:** https://github.com/phhuhoangthanh-tech
