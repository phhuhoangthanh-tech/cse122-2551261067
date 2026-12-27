# ex29 — Student Grades Table & Pagination (Bootstrap 6)

## Description

Course exercise "Bài 29": a responsive student grades table with status badges
and interactive pagination built with **Bootstrap 6 (`6.0.0-alpha.2`)**.

- Card header pairs *Bảng kết quả học tập* (`<h4>`) with the semester badge
  `badge badge-lg theme-primary` (*Học kỳ 2 - 2026*).
- Keyboard-scrollable `.table-responsive` region (`role="region"`,
  `tabindex="0"`) around `.table.table-striped.table-hover.align-middle`
  with `<thead data-bs-theme="dark">`, six `th[scope="col"]` columns, and five
  student rows (`2251172001`–`2251172005`) using `badge theme-success` (*Đạt*)
  and `badge theme-warning` (*Thi lại*).
- Inline `<script type="module">` handles active-state switching across pages
  `1`–`3` and updates `Trước` / `Sau` disabled states and `aria-current="page"`.
- Includes single-line non-wrapping table cells (`white-space: nowrap`) with
  `tabular-nums` alignment on student IDs and GPAs, `44×44px` minimum touch
  targets on pagination links, keyboard focus rings on the scrollable table
  region, `color-scheme: dark`, `480px` padding adjustments, dark mode card
  surface, print styles, and reduced-motion support.

## Directory

```
ex29/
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
cd cse122-2551261067/ex29
```

Open `index.html` in Chrome or Edge with internet access (loads Bootstrap
`6.0.0-alpha.2` from jsDelivr CDN).

## Usage

Scroll horizontally on narrow screens (`<= 375px`) to inspect all table columns,
and click **1**, **2**, **3**, **Trước**, or **Sau** to switch pagination state.

## Screenshot

![ex29 desktop preview](docs/preview.png)

*Figure 1: ex29 grades table and pagination rendered in Chrome (desktop light mode).*

![ex29 mobile preview](docs/preview-mobile.png)

*Figure 2: ex29 responsive scrollable table at `375px` mobile viewport.*

## Tested On

- Chrome 120+, Edge 120+, Firefox 121+ (Desktop `1280px` & Mobile `375px`, Light & Dark mode).
- Verified: zero console/404 errors, non-wrapping badges and table cells, smooth scrollable `375px` table, pagination state switching, and dark `color-scheme`.

## License

For educational purposes in CSE122 — Thuy Loi University.

## Author & Contact

- **Name:** Hoang Thanh Phu
- **Student ID:** 2551261067
- **Email:** phhuhoangthanh@gmail.com
- **Course:** CSE122 — Fundamental Web Application Development
- **GitHub:** https://github.com/phhuhoangthanh-tech
