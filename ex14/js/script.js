const KY_QUAN = [
    {
        ten: "Vịnh Hạ Long",
        anh: "images/1-vinh-ha-long.jpg",
        rong: 264,
        cao: 148,
        moTa: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh."
    },
    {
        ten: "Hang Sơn Đoòng",
        anh: "images/2-son-doong.jpg",
        rong: 216,
        cao: 148,
        moTa: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình."
    },
    {
        ten: "Thác Bản Giốc",
        anh: "images/3-thac-ban-gioc.jpg",
        rong: 186,
        cao: 148,
        moTa: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng."
    },
    {
        ten: "Fansipan",
        anh: "images/4-fansipan.jpg",
        rong: 242,
        cao: 148,
        moTa: "\"Mái nhà Đông Dương\", cao 3.147 m, thuộc Lào Cai."
    },
    {
        ten: "Đồng bằng sông Cửu Long",
        anh: "images/5-mekong.jpg",
        rong: 738,
        cao: 415,
        moTa: "Vựa lúa, miệt vườn sông nước trù phú miền Nam."
    },
    {
        ten: "Động Phong Nha",
        anh: "images/6-phong-nha.jpg",
        rong: 196,
        cao: 148,
        moTa: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới."
    }
];

const luoiKyQuan = document.getElementById("luoi-ky-quan");

KY_QUAN.forEach(function (kq, i) {
    const the = document.createElement("article");
    the.className = "the";
    the.innerHTML =
        "<img src=\"" + kq.anh + "\" alt=\"Phong cảnh " + kq.ten + "\" width=\"" + kq.rong +
        "\" height=\"" + kq.cao + "\" loading=\"lazy\" decoding=\"async\">" +
        "<h2>" + (i + 1) + ". " + kq.ten + "</h2>" +
        "<p>" + kq.moTa + "</p>";
    luoiKyQuan.appendChild(the);
});
