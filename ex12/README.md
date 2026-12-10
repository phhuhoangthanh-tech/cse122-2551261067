# ex12 — Perpetual Calendar Card (Date, Greeting & Form)

## Description

Course exercise "Bài 12": an interactive perpetual calendar card built with HTML5,
CSS3, and vanilla JavaScript — featuring a 4-row bloc calendar display, a
real-time greeting, and a no-reload date-lookup form.

- `body` tiles the repeating background `images/Nen.gif`, framing a centered
  `.khung-bai` card (`max-width: 420px`, `rgba(255, 255, 255, 0.94)`,
  `border-radius: 10px`, and a soft box-shadow).
- `<div class="to-lich" id="ket-qua">` renders four centered lines: year
  (`.nam`, `#C62828`, `14px`), month (`.thang`, `#1565C0`, `18px`), large day
  number (`.ngay`, `#C62828`, `52px`, bold), and weekday (`.thu`, `#1565C0`,
  `18px`).
- `<p class="chao" id="loi-chao">` displays an italic `#C62828` greeting based
  on `new Date().getHours()`: `"Chào buổi sáng!"` (before 12:00),
  `"Chào buổi chiều!"` (12:00–17:59), or `"Chào buổi tối!"` (from 18:00).
- `<form id="form-lich">` uses a `2px solid #1565C0` border with Flexbox
  centering, grouping three `<input type="number">` fields (Day, Month, Year)
  and an `"In lịch"` submit button.
- `script.js` handles the form `submit` event with `event.preventDefault()`,
  validates calendar dates using `new Date(year, month - 1, day)`, and formats
  the Vietnamese weekday via `Intl.DateTimeFormat('vi-VN', { weekday: 'long' })`.

## Installation & Run

```bash
git clone https://github.com/phhuhoangthanh-tech/cse122-2551261067.git
cd cse122-2551261067/ex12
```

Open `index.html` in Chrome or Edge. Everything runs locally without external
dependencies.

## Usage

1. Load the page and verify the calendar card displays `24 / Tháng 12 / 2026`
   along with the automatically calculated weekday and current time greeting.
2. Enter any valid Day, Month, and Year into the form and click **"In lịch"**:
   the calendar card updates immediately without reloading the page.
3. Enter an invalid date (such as `30/02/2026`) to verify the validation alert.

## Screenshot

<!-- Đặt file ảnh ket-qua.png vào thư mục ex12/images/ (hoặc sửa thành ./ket-qua.png nếu để cùng cấp với README.md) -->
![ex12 result](images/ket-qua.png)

*Figure: ex12 rendered in Chrome at a desktop window width.*

## Author & Contact

- **Name:** Hoang Thanh Phu
- **Student ID:** 2551261067
- **Email:** phhuhoangthanh@gmail.com
- **Course:** CSE122 — Fundamental Web Application Development
- **GitHub:** https://github.com/phhuhoangthanh-tech
