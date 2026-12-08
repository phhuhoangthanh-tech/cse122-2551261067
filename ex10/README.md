# ex10 — Contact Form

## Description

A contact form card with paired fields, a subject dropdown, a message box, a
consent checkbox and two buttons. The exercise practises native form controls
and their labels.

- `.dong-2-cot` is a grid of `1fr 1fr`, so name/email and phone/subject sit in pairs.
- Every `<label>` is bound to its control through matching `for` and `id`.
- `:root` holds the teal palette: `--primary`, `--primary-dark`, `--page-bg`,
  `--card-bg`, `--ink`, `--text-soft`, `--chip`, `--chip-hover`.
- `<input type="email">` and `required` let the browser validate before submit.
- `.nhom-nhap` stacks label above control with `flex-direction: column`.
- The checkbox uses `accent-color: #0F766E` and starts `checked`.
- `type="submit"` and `type="reset"` buttons each have a hover shade and lift by `1px`
  through a `transform` transition.
- `:focus` draws a `2px` outline ring instead of hiding the outline.
- `@media (max-width: 640px)` collapses `.dong-2-cot` into one column.

## Installation & Run

```bash
git clone https://github.com/phhuhoangthanh-tech/cse122-2551261067.git
cd cse122-2551261067/ex10
```

Open `index.html` in Chrome or Edge. There is no backend, so submitting only
reloads the page.

## Usage

1. Type an email such as `an.nv` without a domain and press "Gửi liên hệ"; the
   browser blocks the submit and points at the field.
2. Press "Nhập lại" and confirm every control returns to its default value.
3. Click the words "Số điện thoại" and check focus jumps to that input.
4. Tab through the fields and watch the teal focus ring appear around each control.

## Known issues

- The message box is written `id="'noi-dung"` with a stray quote, so its label is
  not linked and clicking "Nội dung" does not focus it.
- `.theform header h1` misses the real class `.the-form`, so that rule never applies.
- Inputs, select and textarea have no base `border` or `padding` rule, only a
  `:focus` one, so they render with browser defaults.
- `align-items: center` on `body` does nothing without `display: flex`, and the
  file has no `:root` or `@media` block.

## Screenshot

![ex10 result](images/ket-qua.png)

*Figure: ex10 rendered in Chrome at a desktop window width.*

## Author & Contact

- **Name:** Hoang Thanh Phu
- **Student ID:** 2551261067
- **Email:** phhuhoangthanh@gmail.com
- **Course:** CSE122 — Fundamental Web Application Development
- **GitHub:** https://github.com/phhuhoangthanh-tech
