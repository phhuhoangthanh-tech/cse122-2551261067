# ex26 — Web Programming Club Registration Form (Bootstrap 6)

## Description

Course exercise "Bài 26": a responsive club registration form built with
**Bootstrap 6 (`6.0.0-alpha.2`)**, ES module script loading, and vanilla
JavaScript.

- Centered `.card.club-card` (`max-width: 720px`) with a semantic
  `<header class="card-header bg-success ...">` containing
  `<h1 class="fs-lg fw-bold mb-0">`.
- Uses Bootstrap 6 form utilities: `.row.g-5`, `.md:col-6`, `.form-field`,
  `<select class="form-control">`, native `.radio` / `.check` inputs,
  `role="radiogroup"`, `btn-solid theme-secondary` / `theme-success`, and
  `data-bs-validate`.
- `js/script.js` trims inputs, checks `checkValidity()`, displays the formatted
  confirmation message in `#ketQua` (`.alert.theme-success`, `aria-live="polite"`),
  and clears/hides the alert on form reset.
- Includes `480px` mobile adjustments, dark mode (`color-scheme: dark`, visible
  unchecked borders, light `<select>` chevron), and reduced-motion support.

## Directory

```
ex26/
├── css/
│   └── style.css
├── docs/
│   ├── preview-mobile.png
│   └── preview.png
├── js/
│   └── script.js
├── index.html
└── README.md
```

## Installation & Run

```bash
git clone https://github.com/phhuhoangthanh-tech/cse122-2551261067.git
cd cse122-2551261067/ex26
```

Open `index.html` in Chrome or Edge with internet access (loads Bootstrap
`6.0.0-alpha.2` from jsDelivr CDN).

## Usage

Fill in name, student ID, email, class, preferred skill, and commitment
checkbox, then click **Đăng ký ngay** to see the success alert. Click **Nhập lại**
to reset and hide the alert.

## Screenshot

![ex26 desktop preview](docs/preview.png)

*Figure 1: ex26 club registration form rendered in Chrome (desktop light mode).*

![ex26 mobile preview](docs/preview-mobile.png)

*Figure 2: ex26 single-column mobile form layout (`390px` viewport).*

## Author & Contact

- **Name:** Hoang Thanh Phu
- **Student ID:** 2551261067
- **Email:** phhuhoangthanh@gmail.com
- **Course:** CSE122 — Fundamental Web Application Development
- **GitHub:** https://github.com/phhuhoangthanh-tech
