# ex13 — Real-Time Digital Clock (setInterval)

## Description

Course exercise "Bài 13": a 7-segment LED clock that shows the current time as
`hh:mm:ss`, built with HTML5, CSS3, and vanilla JavaScript.

- `<main class="khung">` is centred with Flexbox on a `#ECECEC` page.
- An `<h1 class="an-voi-trinh-doc">` names the page for screen readers without
  showing a visible title, so the clock is the only visual content.
- `<div class="dong-ho" id="dong-ho">` is the black `#000000` panel: six
  `<img class="chu-so">` digits (hours, minutes, seconds) separated by two
  blinking `haicham.gif` colons.
- `js/script.js` splits every value into tens with `Math.floor(n / 10)` and
  units with `n % 10`, points each `<img>` at `images/00.gif`…`images/09.gif`,
  and calls `setInterval(capNhat, 1000)` so the clock ticks by itself.
- `<p class="loi-chao" id="loi-chao">` holds the greeting: "Chào buổi sáng"
  before 12:00, "Chào buổi chiều" until 18:00, "Chào buổi tối" after that.
- `.dau-hai-cham` blinks with a CSS `@keyframes` animation; it is switched off
  under `prefers-reduced-motion`.
- The clock panel updates `aria-label` to the current `hh:mm:ss`, so screen
  readers get the time as text while the images stay decorative (`alt=""`).

## Directory

```
ex13/
├── css/
│   └── style.css
├── images/
│   ├── 00.gif … 09.gif
│   ├── haicham.gif
│   └── ket-qua.png
├── js/
│   └── script.js
├── index.html
└── README.md
```

## Installation & Run

```bash
git clone https://github.com/phhuhoangthanh-tech/cse122-2551261067.git
cd cse122-2551261067/ex13
```

Open `index.html` in Chrome or Edge. No external dependencies are needed.

## Usage

1. Load the page: the black panel shows the current time in six 7-segment
   digits, with two blinking colons between hours, minutes, and seconds.
2. Leave it open: the display changes once per second without reloading.
3. Check the greeting card below matches the time of day.
4. Narrow the window below 560px: the digits shrink to fit the screen.

## Screenshot

![ex13 result](images/ket-qua.png)

*Figure: ex13 rendered in Chrome; the digits are red 7-segment GIFs on black.*

## Notes

- The digit and colon GIFs are simple 7-segment renderings generated for this
  exercise, matching the `00.gif`–`09.gif` + `haicham.gif` layout the sheet
  requires.

## License

Coursework written for CSE122 — Fundamental Web Application Development, Thuy
Loi University. Published in a public repository for study purposes only.

## Author & Contact

- **Name:** Hoang Thanh Phu
- **Student ID:** 2551261067
- **Email:** phhuhoangthanh@gmail.com
- **Course:** CSE122 — Fundamental Web Application Development
- **GitHub:** https://github.com/phhuhoangthanh-tech
