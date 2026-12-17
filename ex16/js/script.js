const formViec = document.getElementById("form-viec");
const nhapViec = document.getElementById("nhap-viec");
const danhSachViec = document.getElementById("danh-sach-viec");
const thongKe = document.getElementById("thong-ke");

let danhSach = [
    { id: 1, ten: "Đọc chương HTML5 cơ bản", done: true },
    { id: 2, ten: "Làm bài tập CSS Grid", done: false },
    { id: 3, ten: "Quay video OBS nộp bài", done: false }
];

let nextId = 4;

function capNhatThongKe() {
    const chuaXong = danhSach.filter((viec) => !viec.done).length;
    thongKe.textContent = `Còn ${chuaXong} việc chưa hoàn thành`;
}

function daoTrangThai(id) {
    danhSach = danhSach.map((viec) =>
        viec.id === id ? { ...viec, done: !viec.done } : viec
    );
    renderDanhSach();
}

function renderDanhSach() {
    danhSachViec.innerHTML = "";

    danhSach.forEach((viec) => {
        const li = document.createElement("li");
        li.tabIndex = 0;
        li.setAttribute("role", "checkbox");
        li.setAttribute("aria-checked", String(viec.done));
        if (viec.done) {
            li.classList.add("done");
        }

        const oKiem = document.createElement("span");
        oKiem.className = "o-kiem";
        oKiem.setAttribute("aria-hidden", "true");

        const tenViec = document.createElement("span");
        tenViec.className = "ten-viec";
        tenViec.textContent = viec.ten;

        const nutXoa = document.createElement("button");
        nutXoa.type = "button";
        nutXoa.className = "nut-xoa";
        nutXoa.textContent = "Xoá";
        nutXoa.setAttribute("aria-label", `Xoá công việc: ${viec.ten}`);

        li.addEventListener("click", () => {
            daoTrangThai(viec.id);
        });

        li.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                daoTrangThai(viec.id);
            }
        });

        nutXoa.addEventListener("click", (event) => {
            event.stopPropagation();
            danhSach = danhSach.filter((item) => item.id !== viec.id);
            renderDanhSach();
        });

        li.appendChild(oKiem);
        li.appendChild(tenViec);
        li.appendChild(nutXoa);
        danhSachViec.appendChild(li);
    });

    capNhatThongKe();
}

if (formViec && nhapViec && danhSachViec && thongKe) {
    formViec.addEventListener("submit", (event) => {
        event.preventDefault();
        const tenMoi = nhapViec.value.trim();
        if (!tenMoi) {
            nhapViec.focus();
            return;
        }

        danhSach.push({ id: nextId, ten: tenMoi, done: false });
        nextId += 1;
        nhapViec.value = "";
        nhapViec.focus();
        renderDanhSach();
    });

    renderDanhSach();
}
