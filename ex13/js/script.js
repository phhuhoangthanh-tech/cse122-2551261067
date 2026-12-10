function capNhat() {
    const bayGio = new Date();
    const gio = bayGio.getHours();
    const phut = bayGio.getMinutes();
    const giay = bayGio.getSeconds();

    datAnh("gio-chuc", Math.floor(gio / 10));
    datAnh("gio-don-vi", gio % 10);
    datAnh("phut-chuc", Math.floor(phut / 10));
    datAnh("phut-don-vi", phut % 10);
    datAnh("giay-chuc", Math.floor(giay / 10));
    datAnh("giay-don-vi", giay % 10);

    capNhatLoiChao(gio);

    document.getElementById("dong-ho").setAttribute(
        "aria-label",
        "Đồng hồ số " + haiChuSo(gio) + ":" + haiChuSo(phut) + ":" + haiChuSo(giay)
    );
}

function datAnh(id, so) {
    document.getElementById(id).src = "images/0" + so + ".gif";
}

function capNhatLoiChao(gio) {
    const loiChao = document.getElementById("loi-chao");

    if (gio < 12) {
        loiChao.textContent = "Chào buổi sáng";
    } else if (gio < 18) {
        loiChao.textContent = "Chào buổi chiều";
    } else {
        loiChao.textContent = "Chào buổi tối";
    }
}

function haiChuSo(so) {
    return so < 10 ? "0" + so : "" + so;
}

capNhat();
setInterval(capNhat, 1000);
