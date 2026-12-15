const formViec = document.getElementById("form-viec");
const nhapViec = document.getElementById("nhap-viec");
const danhSachViec = document.getElementById("danh-sach-viec");
const thongKe = document.getElementById("thong-ke");

let danhSach = [
    { id: 1, ten: "Đọc chương HTML5 cơ bản", done: true },
    { id: 2, ten: "Làm bài tập CSS Grid", done: false },
    { id: 3, ten: "Quay video OBS nộp bài", done: false }
];

function capNhatThongKe() {
    const chuaXong = danhSach.filter((viec) => !viec.done).length;
    thongKe.textContent = `Còn ${chuaXong} việc chưa hoàn thành`;
}

function renderDanhSach() {
    danhSachViec.innerHTML = "";

    danhSach.forEach((viec) => {
        const li = document.createElement("li");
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
            viec.done = !viec.done;
            renderDanhSach();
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
