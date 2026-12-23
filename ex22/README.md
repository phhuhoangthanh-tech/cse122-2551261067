# ex22 — Light / Dark Theme Toggle (CSS Variables & JS)

## Description

Course exercise "Bài 22": an interactive Light / Dark theme switcher built with
semantic HTML5, CSS custom properties, smooth transitions, and vanilla
JavaScript.

- Light palette in `:root` (`--nen: #ffffff`, `--chu: #0f172a`, `--the: #f1f5f9`,
  `--vien: #e2e8f0`, `--nhan: #2563eb`).
- Dark palette overrides in `body.toi` (`--nen: #0f172a`, `--chu: #e2e8f0`,
  `--the: #1e293b`, `--vien: #334155`, `--nhan: #60a5fa`).
- Header `.thanh-dau` pairs the title with the pill toggle button `.cong-gat`
  (`64px × 32px`, `aria-pressed`) and sliding knob `.cham-tron`.
- `js/script.js` toggles `body.toi`, persists the choice in `localStorage`
  (with safe `try/catch` fallback), updates `aria-pressed`, and refreshes the
  status paragraph (`#trang-thai`, `role="status"`, `aria-live="polite"`).
- Responsive mobile breakpoint at `480px` and
  `@media (prefers-reduced-motion: reduce)`.

## Directory

```
ex22/
├── css/
│   └── style.css
├── docs/
│   ├── preview-dark.png
│   └── preview-light.png
├── js/
│   └── script.js
├── index.html
└── README.md
```

## Installation & Run

```bash
git clone https://github.com/phhuhoangthanh-tech/cse122-2551261067.git
cd cse122-2551261067/ex22
```

Open `index.html` in Chrome or Edge. No build step and no external libraries.

## Usage

Click the pill toggle switch in the top-right corner (or focus it with `Tab` and
press `Space`/`Enter`) to switch between Light and Dark themes.

## Screenshot

![ex22 light mode preview](docs/preview-light.png)

*Figure 1: ex22 rendered in Chrome in Light mode.*

![ex22 dark mode preview](docs/preview-dark.png)

*Figure 2: ex22 rendered in Chrome with Dark mode toggled on.*

## Author & Contact

- **Name:** Hoang Thanh Phu
- **Student ID:** 2551261067
- **Email:** phhuhoangthanh@gmail.com
- **Course:** CSE122 — Fundamental Web Application Development
- **GitHub:** https://github.com/phhuhoangthanh-tech
