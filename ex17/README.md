# ex17 — Registration Form Validation (HTML, CSS & JavaScript)

## Description

Course exercise "Bài 17": a client-side account registration form with live
and submit-time JavaScript validation.

- `<main class="khung-trang">` centres `<form class="the-dk" id="formDangKy">`
  (`width: 560px`, `#FED7AA` border, `border-radius: 12px`) on a `#FFF7ED` page
  with CSS custom properties (`:root`) and `@media (prefers-color-scheme: dark)`.
- Validates four fields (`Họ và tên`, `Email`, `Mật khẩu`, `Xác nhận mật khẩu`)
  on `input`, `blur`, and `submit` events:
  - Full name: required, minimum 2 characters.
  - Email: required, checked against RegEx (`/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/`).
  - Password: required, minimum 6 characters (also re-checks confirmation).
  - Confirm password: required, must match password exactly.
- Applies `.loi` (`#DC2626` border, `#FEF2F2` background) / `.ok` (`#16A34A`
  border) and updates `aria-invalid`, per-field `<div class="tb">`, and
  `#thongBaoChung`.

## Directory

```
ex17/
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
cd cse122-2551261067/ex17
```

Open `index.html` in Chrome or Edge. No build step and no external libraries.

## Usage

1. Type into each field to see real-time validation feedback (`✓ Hợp lệ` or `✗ ...`).
2. Click `Đăng ký` to validate all fields and focus the first invalid input if any.

## Screenshot

![ex17 result](docs/ket-qua.png)

*Figure: ex17 registration form rendered in Chrome.*

## Author & Contact

- **Name:** Hoang Thanh Phu
- **Student ID:** 2551261067
- **Email:** phhuhoangthanh@gmail.com
- **Course:** CSE122 — Fundamental Web Application Development
- **GitHub:** https://github.com/phhuhoangthanh-tech
