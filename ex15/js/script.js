const phepTinhEl = document.getElementById("phep-tinh");
const ketQuaEl = document.getElementById("ket-qua");
const banPhimEl = document.querySelector(".ban-phim");

const TOAN_TU = new Set(["+", "−", "×", "÷", "%"]);

let bieuThuc = "";
let vuaTinh = false;

function capNhatManHinh(ketQuaHienThi) {
    if (phepTinhEl) {
        phepTinhEl.textContent = bieuThuc || "0";
    }
    if (ketQuaEl && ketQuaHienThi !== undefined) {
        ketQuaEl.textContent = ketQuaHienThi;
    }
}

function dinhDangSo(giaTri) {
    if (!Number.isFinite(giaTri)) {
        return "Lỗi";
    }
    const lamTron = Math.round((giaTri + Number.EPSILON) * 1e10) / 1e10;
    if (lamTron === 0) {
        return "0";
    }
    if (Math.abs(lamTron) < 1e15) {
        return lamTron.toFixed(10).replace(/\.?0+$/, "");
    }
    return String(lamTron);
}

/**
 * Tokenize and evaluate arithmetic expression safely without eval().
 */
function tinhBieuThuc(chuoi) {
    const chuanHoa = chuoi.replace(/-/g, "−");
    const tokens = [];
    let i = 0;

    while (i < chuanHoa.length) {
        const ch = chuanHoa[i];
        if (ch === " ") {
            i += 1;
            continue;
        }

        if ((ch >= "0" && ch <= "9") || ch === ".") {
            let so = ch;
            i += 1;
            while (i < chuanHoa.length && ((chuanHoa[i] >= "0" && chuanHoa[i] <= "9") || chuanHoa[i] === ".")) {
                so += chuanHoa[i];
                i += 1;
            }
            const num = Number(so);
            if (Number.isNaN(num)) {
                throw new Error("Số không hợp lệ");
            }
            tokens.push(num);
            continue;
        }

        if (TOAN_TU.has(ch) || ch === "(" || ch === ")") {
            tokens.push(ch);
            i += 1;
            continue;
        }

        throw new Error("Ký tự không hợp lệ");
    }

    let pos = 0;
    const peek = () => tokens[pos];
    const consume = () => tokens[pos++];

    function parseExpr() {
        let left = parseTerm();
        while (peek() === "+" || peek() === "−") {
            const op = consume();
            const right = parseTerm();
            left = op === "+" ? left + right : left - right;
        }
        return left;
    }

    function parseTerm() {
        let left = parseFactor();
        while (peek() === "×" || peek() === "÷" || peek() === "%") {
            const op = consume();
            const right = parseFactor();
            if ((op === "÷" || op === "%") && right === 0) {
                throw new Error("Chia cho 0");
            }
            if (op === "×") {
                left *= right;
            } else if (op === "÷") {
                left /= right;
            } else {
                left %= right;
            }
        }
        return left;
    }

    function parseFactor() {
        const tok = peek();
        if (tok === "−") {
            consume();
            return -parseFactor();
        }
        if (tok === "(") {
            consume();
            const val = parseExpr();
            if (consume() !== ")") {
                throw new Error("Thiếu ngoặc đóng");
            }
            return val;
        }
        if (typeof tok === "number") {
            return consume();
        }
        throw new Error("Biểu thức không hợp lệ");
    }

    if (tokens.length === 0) {
        return 0;
    }

    const result = parseExpr();
    if (pos !== tokens.length) {
        throw new Error("Biểu thức dư thừa");
    }
    return result;
}

function chenNgoac() {
    if (vuaTinh) {
        bieuThuc = "";
        vuaTinh = false;
    }

    const soMo = (bieuThuc.match(/\(/g) || []).length;
    const soDong = (bieuThuc.match(/\)/g) || []).length;
    const kyTuCuoi = bieuThuc.slice(-1);

    if (
        soMo > soDong &&
        kyTuCuoi !== "" &&
        kyTuCuoi !== "(" &&
        !TOAN_TU.has(kyTuCuoi)
    ) {
        bieuThuc += ")";
    } else {
        if (kyTuCuoi !== "" && !TOAN_TU.has(kyTuCuoi) && kyTuCuoi !== "(") {
            bieuThuc += "×";
        }
        bieuThuc += "(";
    }
    capNhatManHinh();
}

function xuLyGiaTri(val) {
    if (vuaTinh) {
        if (TOAN_TU.has(val)) {
            vuaTinh = false;
        } else {
            bieuThuc = "";
            vuaTinh = false;
        }
    }

    const kyTuCuoi = bieuThuc.slice(-1);

    if (TOAN_TU.has(val)) {
        if ((bieuThuc === "" || kyTuCuoi === "(") && val !== "−") {
            return;
        }
        if (TOAN_TU.has(kyTuCuoi)) {
            bieuThuc = bieuThuc.slice(0, -1) + val;
            capNhatManHinh();
            return;
        }
    } else if (val !== ")" && kyTuCuoi === ")") {
        bieuThuc += "×";
    }

    if (val === ".") {
        const phanCuoi = bieuThuc.split(/[+−×÷%()]/).pop();
        if (phanCuoi.includes(".")) {
            return;
        }
        if (phanCuoi === "") {
            bieuThuc += "0.";
            capNhatManHinh();
            return;
        }
    }

    bieuThuc += val;
    capNhatManHinh();
}

function xoaTatCa() {
    bieuThuc = "";
    vuaTinh = false;
    capNhatManHinh("0");
}

function xoaMotKyTu() {
    if (vuaTinh) {
        xoaTatCa();
        return;
    }
    bieuThuc = bieuThuc.slice(0, -1);
    capNhatManHinh(bieuThuc ? undefined : "0");
}

function tinhKetQua() {
    if (!bieuThuc) {
        return;
    }
    try {
        const kq = tinhBieuThuc(bieuThuc);
        const chuoiKq = dinhDangSo(kq);
        if (phepTinhEl) {
            phepTinhEl.textContent = `${bieuThuc} =`;
        }
        if (ketQuaEl) {
            ketQuaEl.textContent = chuoiKq;
        }
        bieuThuc = chuoiKq === "Lỗi" ? "" : chuoiKq;
        vuaTinh = true;
    } catch {
        if (ketQuaEl) {
            ketQuaEl.textContent = "Lỗi";
        }
        vuaTinh = true;
    }
}

if (banPhimEl) {
    banPhimEl.addEventListener("click", (event) => {
        const nut = event.target.closest("button");
        if (!nut) {
            return;
        }

        const action = nut.dataset.action;
        const val = nut.dataset.value;

        if (action === "clear") {
            xoaTatCa();
        } else if (action === "paren") {
            chenNgoac();
        } else if (action === "equals") {
            tinhKetQua();
        } else if (val) {
            xuLyGiaTri(val);
        }
    });
}

document.addEventListener("keydown", (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey) {
        return;
    }

    const keyMap = {
        "*": "×",
        "/": "÷",
        "-": "−",
    };

    if ((event.key >= "0" && event.key <= "9") || event.key === ".") {
        xuLyGiaTri(event.key);
    } else if (event.key === "+" || event.key === "%") {
        xuLyGiaTri(event.key);
    } else if (keyMap[event.key]) {
        xuLyGiaTri(keyMap[event.key]);
    } else if (event.key === "(" || event.key === ")") {
        xuLyGiaTri(event.key);
    } else if (event.key === "Enter" || event.key === "=") {
        event.preventDefault();
        tinhKetQua();
    } else if (event.key === "Backspace") {
        xoaMotKyTu();
    } else if (event.key === "Escape" || event.key.toLowerCase() === "c") {
        xoaTatCa();
    }
});
