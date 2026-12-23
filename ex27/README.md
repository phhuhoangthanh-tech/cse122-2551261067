# ex27 — Travel Destinations with Card, Dialog & Accordion (Bootstrap 6)

## Description

Course exercise "Bài 27": a responsive travel showcase built with
**Bootstrap 6 (`6.0.0-alpha.2`)** combining Cards, native `<dialog>`, and native
`<details>` Accordion.

- 3-column destination grid (`.row.g-7`, `.sm:col-6.lg:col-4`) featuring
  *Hang Sơn Đoòng*, *Đồng bằng sông Cửu Long*, and *Động Phong Nha* with
  `175px` `object-fit: cover` images and full-width `Chi tiết` buttons.
- Clicking `Chi tiết` opens `<dialog class="dialog" id="md">` via
  `data-bs-toggle="dialog"`, updates `#mdTitle` and `#mdBody` on
  `show.bs.dialog`, and resets them when the dialog closes.
- Exclusive FAQ accordion (`div.accordion.theme-primary#ac`) built with two
  `<details class="accordion-item" name="ac">` panels (`Kinh nghiệm du lịch`
  open by default, `Chi phí dự kiến` closed).
- Includes `480px` mobile sizing, dark mode surfaces, and reduced-motion rules.

## Directory

```
ex27/
├── css/
│   └── style.css
├── docs/
│   ├── preview-mobile.png
│   └── preview.png
├── images/
│   ├── 2-son-doong.jpg
│   ├── 5-mekong.jpg
│   └── 6-phong-nha.jpg
├── index.html
└── README.md
```

## Installation & Run

```bash
git clone https://github.com/phhuhoangthanh-tech/cse122-2551261067.git
cd cse122-2551261067/ex27
```

Open `index.html` in Chrome or Edge with internet access (loads Bootstrap
`6.0.0-alpha.2` from jsDelivr CDN).

## Usage

Click **Chi tiết** on any destination card to open the detail dialog (press
`Esc` or click **Đóng** to dismiss). Click either FAQ summary below the grid to
toggle between the two accordion panels.

## Screenshot

![ex27 desktop preview](docs/preview.png)

*Figure 1: ex27 travel showcase rendered in Chrome (desktop light mode).*

![ex27 mobile preview](docs/preview-mobile.png)

*Figure 2: ex27 single-column mobile card grid and accordion (`390px` viewport).*

## Author & Contact

- **Name:** Hoang Thanh Phu
- **Student ID:** 2551261067
- **Email:** phhuhoangthanh@gmail.com
- **Course:** CSE122 — Fundamental Web Application Development
- **GitHub:** https://github.com/phhuhoangthanh-tech
