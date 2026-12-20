const toggleBtn = document.getElementById("nut-gat");
const statusEl = document.getElementById("trang-thai");

function updateThemeUi(isDark) {
    toggleBtn.setAttribute("aria-pressed", String(isDark));
    statusEl.textContent = isDark
        ? "Đây là giao diện ở chế độ TỐI (đang bật)."
        : "Đây là giao diện ở chế độ SÁNG (đang bật).";
}

toggleBtn.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("toi");
    updateThemeUi(isDark);
});

updateThemeUi(document.body.classList.contains("toi"));
