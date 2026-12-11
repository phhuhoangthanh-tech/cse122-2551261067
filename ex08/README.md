# ex08 — Category Site with Anchor Navigation

## Description

A mini magazine: a fixed category menu on the left and five sections on the
right, each reachable through in-page anchors and each returning to the top.
The exercise practises `nav`, `section` ids and smooth scrolling.

- `<body id="top">` is the target of every "Về đầu trang" link.
- `<nav aria-label="Chuyên mục">` lists five anchor links, one per section id:
  `#tinh-yeu`, `#suc-khoe`, `#du-lich`, `#am-thuc` and `#am-nhac`.
- `html { scroll-behavior: smooth }` animates every anchor jump.
- `.khung-trang` caps the page at `max-width: 780px`, and the markup now spells the
  class in lower case so the rule actually matches.
- `.bo-cuc` is a grid of `180px 1fr`; each `.bai-viet` is a nested grid of `1fr 140px`.
- `.thanh-tieu-de` renders the blue section bar, `.cuoi-muc` the right-aligned return link.
- Seven photos illustrate the articles under the names the sheet requires
  (`traucau.jpg`, `comtrua.jpg`, `SucKhoe_03.jpg`, `nosmoke.jpg`, `Am_thuc.jpg`,
  `Nhac_thieu_nhi.jpg`, `Nhac_dan_ca.jpg`), each with `alt`, `width`/`height`,
  `loading="lazy"` and `decoding="async"`; the Du lịch section is text-only.
- `.bai-viet img:hover` scales the thumbnail to `1.03`.
- `<footer class="chan-trang">` closes the page with a copyright line.
- The palette lives in `:root`: `--primary`, `--page-bg`, `--card-bg`, `--nav-bg`,
  `--nav-rule`, `--rule`, `--text`, `--text-soft`, `--muted`, `--card-shadow`.
- `@media (max-width: 700px)` turns the sidebar into a header band and shrinks the
  photo column to `90px`.

## Installation & Run

```bash
git clone https://github.com/phhuhoangthanh-tech/cse122-2551261067.git
cd cse122-2551261067/ex08
```

Open `index.html` in Chrome or Edge; the photos live in `ex08/images/`.

## Usage

1. Click each menu entry and watch the page glide to that section.
2. Click "Về đầu trang" at the end of a section to return to the masthead.
3. Check every article shows its photo in a 140px column on the right.
4. Hover a menu link to see the underline appear.
5. Narrow the window below 700px: the menu moves above the articles.

## Screenshot

![ex08 result](images/ket-qua.png)

*Figure: ex08 rendered in Chrome at a desktop window width.*

## Author & Contact

- **Name:** Hoang Thanh Phu
- **Student ID:** 2551261067
- **Email:** phhuhoangthanh@gmail.com
- **Course:** CSE122 — Fundamental Web Application Development
- **GitHub:** https://github.com/phhuhoangthanh-tech
