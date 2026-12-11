# ex14 — "6 kỳ quan thiên nhiên Việt Nam" Card Grid

## Description

Course exercise "Bài 14": a one-page showcase of six Vietnamese natural
landmarks. The focus is rendering cards from a JavaScript array of objects into
a CSS Grid of three columns, with a green header band and a highlighted
underline on each photo.

- `<main class="khung">` centres the white card (`max-width: 1000px`,
  `border-radius: 12px`, soft shadow) on an `#EEF2F7` page.
- `<header>` is the green band: background `#2E7D32`, yellow `#FFEB3B` title,
  `text-align: center` and `padding: 18px`.
- `<p class="dan-nhap">` is the intro line: italic `#1b5e20`, `padding: 14px 24px`,
  and a `1px` bottom border in `#e0e6df`.
- `<div class="luoi-ky-quan" id="luoi-ky-quan">` is the grid:
  `grid-template-columns: repeat(3, 1fr)`, `gap: 18px`, `padding: 20px 24px`.
- `js/script.js` holds the `KY_QUAN` array of six objects
  (`ten`, `anh`, `rong`, `cao`, `moTa`) and builds one `<article class="the">`
  per object with `document.createElement`, so the cards come from data rather
  than hand-written markup.
- Each `.the` card uses a `1px solid #e0e6df` border and `border-radius: 8px`.
- `.the img` fixes every photo to `150px` with `object-fit: cover` and a `3px
  solid #2E7D32` bottom border; every `<img>` also declares its real
  `width`/`height` and carries `loading="lazy"` + `decoding="async"`.
- Card titles are numbered `1.`–`6.` in `#1b5e20`; the description text is grey
  `#555555`.
- `@media (max-width: 860px)` drops the grid to two columns and `560px` to one.

## Directory

```
ex14/
├── css/
│   └── style.css
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   ├── 3-thac-ban-gioc.jpg
│   ├── 4-fansipan.jpg
│   ├── 5-mekong.jpg
│   ├── 6-phong-nha.jpg
│   └── ket-qua.png
├── js/
│   └── script.js
├── index.html
└── README.md
```

## Installation & Run

```bash
git clone https://github.com/phhuhoangthanh-tech/cse122-2551261067.git
cd cse122-2551261067/ex14
```

Open `index.html` in Chrome or Edge. No build step and no external libraries.

## Usage

1. Load the page: the green header, the italic intro and two rows of three
   landmark cards appear.
2. Check every card shows a `150px` photo with a green underline, a numbered
   title and a short description.
3. Hover or scroll over the photos — they are cropped to the same height even
   though the files differ in size.
4. Narrow the window: three columns become two below 860px, then one below
   560px.

## Screenshot

![ex14 result](images/ket-qua.png)

*Figure: ex14 rendered in Chrome at a desktop window width.*

## Author & Contact

- **Name:** Hoang Thanh Phu
- **Student ID:** 2551261067
- **Email:** phhuhoangthanh@gmail.com
- **Course:** CSE122 — Fundamental Web Application Development
- **GitHub:** https://github.com/phhuhoangthanh-tech
