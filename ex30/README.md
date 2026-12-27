# ex30 — Admin Dashboard (Bootstrap 6)

## Description

Course exercise "Bài 30": a full-viewport course admin dashboard (*CSE.TLU Admin*)
built with **Bootstrap 6 (`6.0.0-alpha.2`)**.

- Two-column `.row.g-0.min-vh-100` layout with a fixed `230px` sidebar
  (`aside.sidebar.bg-inverse.fg-white.p-5`, vertical nav with
  `aria-labelledby="sidebar-title"`) and flexible `<main class="col p-7">`.
- Four semantic `<article class="card ...">` KPI stat cards (`.md:col-3`): *Sinh viên* (`128`, `80%`), *Đã nộp*
  (`96`, `75%`), *Chưa nộp* (`32`, `25%`), and *Điểm TB* (`7.8`, `78%`) with
  `6px` `.progress` bars (`role="progressbar"`, `aria-valuenow`).
- Chapter progress card (`ul.list-group.list-group-flush`) listing Chapters 1–4
  with `badge theme-*` status pills.
- Stacks sidebar full-width below `768px`, enforces `44px` touch-target height
  and hover feedback on sidebar navigation links, aligns KPI figures and badges
  with `tabular-nums`, highlights chapter rows on hover, sets
  `color-scheme: dark` with crisp `:focus-visible` outlines, and explicitly
  overrides `.sidebar` background in `@media (prefers-color-scheme: dark)` so
  `.fg-white` stays legible when Bootstrap 6 flips `.bg-inverse`.

## Directory

```
ex30/
├── css/
│   └── style.css
├── docs/
│   ├── preview-mobile.png
│   └── preview.png
├── index.html
└── README.md
```

## Installation & Run

```bash
git clone https://github.com/phhuhoangthanh-tech/cse122-2551261067.git
cd cse122-2551261067/ex30
```

Open `index.html` in Chrome or Edge with internet access (loads Bootstrap
`6.0.0-alpha.2` from jsDelivr CDN).

## Usage

Open `index.html` to view the desktop dashboard layout and resize below `768px`
to verify the stacked sidebar and single-column KPI cards.

## Screenshot

![ex30 desktop preview](docs/preview.png)

*Figure 1: ex30 admin dashboard rendered in Chrome (desktop light mode).*

![ex30 mobile preview](docs/preview-mobile.png)

*Figure 2: ex30 stacked sidebar and KPI cards on mobile (`390px` viewport).*

## Tested On

- Chrome 120+, Edge 120+, Firefox 121+ (Desktop `1280px` & Mobile `375px`–`390px`, Light & Dark mode).
- Verified: zero console/404 errors, fixed `230px` dark sidebar (`#0d1117`), four `h3.mb-0` KPI cards, non-wrapping chapter pills, and smooth anchor scrolling.

## License

For educational purposes in CSE122 — Thuy Loi University.

## Author & Contact

- **Name:** Hoang Thanh Phu
- **Student ID:** 2551261067
- **Email:** phhuhoangthanh@gmail.com
- **Course:** CSE122 — Fundamental Web Application Development
- **GitHub:** https://github.com/phhuhoangthanh-tech
