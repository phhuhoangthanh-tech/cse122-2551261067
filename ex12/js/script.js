function capNhatLoiChao() {
    const gio = new Date().getHours();
    const phanTuChao = document.getElementById("loi-chao");

    if (gio < 12) {
        phanTuChao.textContent = "Chào buổi sáng!";
    } else if (gio < 18) {
        phanTuChao.textContent = "Chào buổi chiều!";
    } else {
        phanTuChao.textContent = "Chào buổi tối!";
    }
}

function inToLich(ngay, thang, nam) {
    const date = new Date(nam, thang - 1, ngay);

    if (
        date.getFullYear() !== nam ||
        date.getMonth() !== thang - 1 ||
        date.getDate() !== ngay
    ) {
        alert("Ngày tháng năm không hợp lệ, vui lòng kiểm tra lại!");
        return;
    }

    const thuTiengViet = new Intl.DateTimeFormat("vi-VN", {
        weekday: "long"
    }).format(date);

    document.getElementById("hien-nam").textContent = nam;
    document.getElementById("hien-thang").textContent = "Tháng " + thang;
    document.getElementById("hien-ngay").textContent = ngay;
    document.getElementById("hien-thu").textContent = thuTiengViet;
}

capNhatLoiChao();
inToLich(24, 12, 2026);

document.getElementById("form-lich").addEventListener("submit", function (event) {
    event.preventDefault();

    const ngay = parseInt(document.getElementById("ngay").value, 10);
    const thang = parseInt(document.getElementById("thang").value, 10);
    const nam = parseInt(document.getElementById("nam").value, 10);

    inToLich(ngay, thang, nam);
});