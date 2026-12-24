# ex25 — Bootstrap Travel Page (Navbar & Grid)

## Description

Course exercise "Bài 25": a CSE.TLU Travel landing page built with
**Bootstrap 5.3** utility classes — a responsive primary navbar, a hero panel,
three destination cards on the 12-column grid, and a dark footer.

- Bootstrap `5.3.9` CSS and `bootstrap.bundle.min.js` (`defer`) are loaded from
  the jsDelivr CDN.
- `<nav class="navbar navbar-expand-lg navbar-dark bg-primary">` pairs
  `.navbar-brand.fw-bold` with a `.navbar-nav.ms-auto` menu and mobile collapse
  toggle (`#menu-chinh`).
- Separate `<header>` hero panel (`h1.display-6.fw-bold.text-primary` and
  `p.text-muted.mb-0`) above `<main>` containing `<section id="diem-den">`.
- `.row.g-4` arranges three equal-height `.col-md-4 > article.card.h-100.shadow-sm`
  cards with flush `.card-img-top` (`180px`, `object-fit: cover`) images.
- `css/style.css` declares `:root` variables, `576px` mobile spacing, dark mode,
  and `prefers-reduced-motion` support.

## Directory

```
ex25/
├── css/
│   └── style.css
├── docs/
│   ├── preview-mobile.png
│   └── preview.png
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 3-thac-ban-gioc.jpg
│   └── 4-fansipan.jpg
├── index.html
└── README.md
```

## Installation & Run

```bash
git clone https://github.com/phhuhoangthanh-tech/cse122-2551261067.git
cd cse122-2551261067/ex25
```

Open `index.html` in Chrome or Edge with internet access (loads Bootstrap 5.3
from jsDelivr CDN).

## Usage

Open `index.html` to view the 3-column destination grid, resize below `992px`
to toggle the collapsed navbar menu, and resize below `768px` to stack cards.

## Screenshot

![ex25 desktop preview](docs/preview.png)

*Figure 1: ex25 travel landing page rendered in Chrome (desktop light mode).*

![ex25 mobile preview](docs/preview-mobile.png)

*Figure 2: ex25 stacked mobile cards and navbar (`390px` viewport).*

## Tested On

- Chrome 120+, Edge 120+, Firefox 121+ (Desktop `1280px` & Mobile `375px`–`390px`).

## License

For educational purposes in CSE122 — Thuy Loi University.

## Author & Contact

- **Name:** Hoang Thanh Phu
- **Student ID:** 2551261067
- **Email:** phhuhoangthanh@gmail.com
- **Course:** CSE122 — Fundamental Web Application Development
- **GitHub:** https://github.com/phhuhoangthanh-tech
