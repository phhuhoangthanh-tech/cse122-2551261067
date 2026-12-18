const form = document.getElementById('formDangKy');
const hoTen = document.getElementById('hoTen');
const email = document.getElementById('email');
const matKhau = document.getElementById('matKhau');
const xacNhan = document.getElementById('xacNhan');
const thongBaoChung = document.getElementById('thongBaoChung');

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function datTrangThai(input, loi) {
    const tb = document.getElementById(`tb-${input.id}`);
    input.classList.remove('loi', 'ok');
    tb.classList.remove('loi', 'ok');

    if (loi) {
        input.classList.add('loi');
        input.setAttribute('aria-invalid', 'true');
        tb.classList.add('loi');
        tb.textContent = `✗ ${loi}`;
        return false;
    }

    input.classList.add('ok');
    input.setAttribute('aria-invalid', 'false');
    tb.classList.add('ok');
    tb.textContent = '✓ Hợp lệ';
    return true;
}

function kiemTraHoTen() {
    const val = hoTen.value.trim();
    if (!val) return datTrangThai(hoTen, 'Không được để trống họ và tên');
    if (val.length < 2) return datTrangThai(hoTen, 'Họ và tên phải có ít nhất 2 ký tự');
    return datTrangThai(hoTen, '');
}

function kiemTraEmail() {
    const val = email.value.trim();
    if (!val) return datTrangThai(email, 'Không được để trống email');
    if (!EMAIL_REGEX.test(val)) {
        return datTrangThai(email, 'Email không hợp lệ (ví dụ: ten@mien.vn)');
    }
    return datTrangThai(email, '');
}

function kiemTraMatKhau() {
    const val = matKhau.value;
    if (!val) return datTrangThai(matKhau, 'Không được để trống mật khẩu');
    if (val.length < 6) return datTrangThai(matKhau, 'Mật khẩu phải có ít nhất 6 ký tự');
    return datTrangThai(matKhau, '');
}

function kiemTraXacNhan() {
    const val = xacNhan.value;
    if (!val) return datTrangThai(xacNhan, 'Vui lòng xác nhận mật khẩu');
    if (val !== matKhau.value) return datTrangThai(xacNhan, 'Mật khẩu xác nhận không khớp');
    return datTrangThai(xacNhan, '');
}

function xoaThongBaoChung() {
    thongBaoChung.classList.remove('loi', 'ok');
    thongBaoChung.textContent = '';
}

if (form && hoTen && email && matKhau && xacNhan && thongBaoChung) {
    hoTen.addEventListener('input', () => {
        kiemTraHoTen();
        xoaThongBaoChung();
    });
    hoTen.addEventListener('blur', kiemTraHoTen);

    email.addEventListener('input', () => {
        kiemTraEmail();
        xoaThongBaoChung();
    });
    email.addEventListener('blur', kiemTraEmail);

    matKhau.addEventListener('input', () => {
        kiemTraMatKhau();
        if (xacNhan.value) {
            kiemTraXacNhan();
        }
        xoaThongBaoChung();
    });
    matKhau.addEventListener('blur', kiemTraMatKhau);

    xacNhan.addEventListener('input', () => {
        kiemTraXacNhan();
        xoaThongBaoChung();
    });
    xacNhan.addEventListener('blur', kiemTraXacNhan);

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        const hopLeHoTen = kiemTraHoTen();
        const hopLeEmail = kiemTraEmail();
        const hopLeMatKhau = kiemTraMatKhau();
        const hopLeXacNhan = kiemTraXacNhan();

        thongBaoChung.classList.remove('loi', 'ok');

        if (hopLeHoTen && hopLeEmail && hopLeMatKhau && hopLeXacNhan) {
            thongBaoChung.classList.add('ok');
            thongBaoChung.textContent = `✓ Đăng ký thành công cho ${hoTen.value.trim()} (${email.value.trim()}).`;
            return;
        }

        thongBaoChung.classList.add('loi');
        thongBaoChung.textContent = '✗ Vui lòng kiểm tra lại các thông tin chưa hợp lệ.';

        const truongLoiDauTien = [hoTen, email, matKhau, xacNhan].find((el) =>
            el.classList.contains('loi')
        );
        if (truongLoiDauTien) {
            truongLoiDauTien.focus();
        }
    });
}
