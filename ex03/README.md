# ex03 — Ha Long Bay Article

## Description

A travel article about Ha Long Bay that separates the lead paragraph from the
body text, floats a photograph into the layout and opens each body paragraph
with a drop cap.

- `<main class="trang-bai-viet">` wraps `<article class="bai-viet">` with `<header>` for the `<h1>`.
- `aria-label="Bài viết về Vịnh Hạ Long"` names the article for screen readers.
- `.sapo` styles the lead paragraph as a dark band with italic text.
- `.than-bai::first-letter` creates the drop cap; `line-height: 1.8` keeps the body readable.
- `.bai-viet::after` clears the floated image so the white card contains it.
- Colours come from `:root`: `--sky`, `--sea`, `--ink`, `--card-bg`, `--card-shadow`.
- `@media (max-width: 700px)` un-floats the photo and shrinks the drop cap.

## Installation & Run

```bash
git clone https://github.com/phhuhoangthanh-tech/cse122-2551261067.git
cd cse122-2551261067/ex03
```

Open `index.html` in Chrome or Edge. The photo is stored in `ex03/images/`.

## Usage

1. Open the page and compare the lead paragraph with the body paragraphs.
2. Check the photograph floats on the right and the text wraps around it.
3. Verify the first letter of each body paragraph renders as a drop cap.
4. Resize below 700px: the photo spans the card and the drop cap shrinks.

## Screenshot

![ex03 result](images/ket-qua.png)

*Figure: ex03 rendered in Chrome at a desktop window width.*

## Author & Contact

- **Name:** Phu Hoang Thanh
- **Student ID:** 2551261067
- **Email:** phhuhoangthanh@gmail.com
- **Course:** CSE122 — Fundamental Web Application Development
- **GitHub:** https://github.com/phhuhoangthanh-tech
