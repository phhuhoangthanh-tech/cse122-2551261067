# ex28 — Destination Carousel & Tabs (Bootstrap 6)

## Description

Course exercise "Bài 28": a travel presentation page built with
**Bootstrap 6 (`6.0.0-alpha.2`)** pairing an overlay Carousel with centered Nav
Pills and Tab Content.

- Centered `.container` (`max-width: 900px`) with `<header>` and `<h1>`
  *Khám phá điểm đến*.
- `.carousel.carousel-overlay.slide` (`data-bs-autoplay="true"`,
  `role="region"`, `aria-roledescription="carousel"`) displays three `360px`
  slides (*Vịnh Hạ Long*, *Hang Sơn Đoòng*, *Thác Bản Giốc*) with utility-built
  semi-transparent captions and `.carousel-overlay-controls`.
- Centered `ul.nav.nav-pills` switches three `.tab-pane` panels
  (*Giới thiệu*, *Lịch trình*, *Chi phí*) using `data-bs-toggle="tab"`.
- Includes `480px` mobile padding adjustments while preserving the `360px`
  slide height, `44×44px` minimum touch targets on controls and tabs, bounded
  caption width (`calc(100% - 7.5rem)`) so overlay text never collides with
  prev/next buttons on narrow screens, high-contrast `:focus-visible` rings,
  `color-scheme: dark`, dark mode tab surface, print styles, and reduced-motion
  support.

## Directory

```
ex28/
├── css/
│   └── style.css
├── docs/
│   ├── preview-mobile.png
│   └── preview.png
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   └── 3-thac-ban-gioc.jpg
├── index.html
└── README.md
```

## Installation & Run

```bash
git clone https://github.com/phhuhoangthanh-tech/cse122-2551261067.git
cd cse122-2551261067/ex28
```

Open `index.html` in Chrome or Edge with internet access (loads Bootstrap
`6.0.0-alpha.2` from jsDelivr CDN).

## Usage

Use the carousel previous/next buttons or slide indicators to browse the three
destinations, and click the pill tabs below to switch between overview,
itinerary, and pricing details.

## Screenshot

![ex28 desktop preview](docs/preview.png)

*Figure 1: ex28 carousel and tabs rendered in Chrome (desktop light mode).*

![ex28 mobile preview](docs/preview-mobile.png)

*Figure 2: ex28 responsive mobile carousel and tabs (`390px` viewport).*

## Tested On

- Chrome 120+, Edge 120+, Firefox 121+ (Desktop `1280px` & Mobile `375px`–`390px`, Light & Dark mode).
- Verified: zero console/404 errors, balanced headings, exact `360px` slide height, tab switching, keyboard focus rings, and zero horizontal overflow.

## License

For educational purposes in CSE122 — Thuy Loi University.

## Author & Contact

- **Name:** Hoang Thanh Phu
- **Student ID:** 2551261067
- **Email:** phhuhoangthanh@gmail.com
- **Course:** CSE122 — Fundamental Web Application Development
- **GitHub:** https://github.com/phhuhoangthanh-tech
