const toggleBtn = document.getElementById("nut-gat");
const statusEl = document.getElementById("trang-thai");
const STORAGE_KEY = "cse122-ex22-theme";

function readSavedTheme() {
    try {
        return localStorage.getItem(STORAGE_KEY) === "dark";
    } catch {
        return false;
    }
}

function saveTheme(isDark) {
    try {
        localStorage.setItem(STORAGE_KEY, isDark ? "dark" : "light");
    } catch {
        // Ignore storage errors in restricted browsing contexts.
    }
}

function updateThemeUi(isDark) {
    toggleBtn.setAttribute("aria-pressed", String(isDark));
    statusEl.textContent = isDark
        ? "Đây là giao diện ở chế độ TỐI (đang bật)."
        : "Đây là giao diện ở chế độ SÁNG (đang bật).";
}

const initialDark = readSavedTheme();
document.body.classList.toggle("toi", initialDark);
updateThemeUi(initialDark);

toggleBtn.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("toi");
    saveTheme(isDark);
    updateThemeUi(isDark);
});
