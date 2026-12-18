# ex16 — To-do List Application (HTML, CSS & JavaScript)

## Description

Course exercise "Bài 16": a client-side To-do List web application built with
semantic HTML5, CSS custom properties, and vanilla JavaScript DOM manipulation.

- `<main class="khung-trang">` centres `<article class="ung-dung">`
  (`width: 600px`, `border-radius: 12px`, soft shadow) on an `#F5F3FF` page
  with `@media (prefers-color-scheme: dark)` support.
- `<header>` uses `#6D28D9` background with white title (`Danh sách việc cần làm`)
  and subtitle.
- `<form class="thanh-nhap" id="form-viec">` pairs a flexible `<input>` with a
  purple `Thêm` submit button, supporting both button click and `Enter`.
- `<ul class="danh-sach" id="danh-sach-viec">` renders tasks from a JavaScript
  state array (initialized with 3 sample items, 1 marked `.done`), supports
  toggling completion via click or keyboard (`Enter` / `Space`), and deleting
  individual tasks with `Xoá`.
- `<footer class="chan-trang" aria-live="polite">` dynamically updates
  `Còn X việc chưa hoàn thành` after every add, toggle, or delete action.

## Directory

```
ex16/
├── css/
│   └── style.css
├── docs/
│   └── ket-qua.png
├── js/
│   └── script.js
├── index.html
└── README.md
```

## Installation & Run

```bash
git clone https://github.com/phhuhoangthanh-tech/cse122-2551261067.git
cd cse122-2551261067/ex16
```

Open `index.html` in Chrome or Edge. No build step and no external libraries.

## Usage

1. Type a new task in the input field and click `Thêm` (or press `Enter`).
2. Click a task row (or focus it and press `Enter`/`Space`) to toggle done.
3. Click `Xoá` to remove a task; check the footer counter update automatically.

## Screenshot

![ex16 result](docs/ket-qua.png)

*Figure: ex16 To-do list rendered in Chrome.*

## Author & Contact

- **Name:** Hoang Thanh Phu
- **Student ID:** 2551261067
- **Email:** phhuhoangthanh@gmail.com
- **Course:** CSE122 — Fundamental Web Application Development
- **GitHub:** https://github.com/phhuhoangthanh-tech
