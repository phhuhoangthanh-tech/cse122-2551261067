const toggleBtn = document.getElementById("nut-gat");
const statusEl = document.getElementById("trang-thai");
const STORAGE_KEY = "cse122-ex22-theme";

function readSavedTheme() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved === "dark") return true;
        if (saved === "light") return false;
    } catch {
        // Ignore storage errors in restricted browsing contexts.
    }
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function saveTheme(isDark) {
    try {
        localStorage.setItem(STORAGE_KEY, isDark ? "dark" : "light");
    } catch {
        // Ignore storage errors in restricted browsing contexts.
    }
}

function updateThemeUi(isDark, button, outputEl) {
    button.setAttribute("aria-pressed", String(isDark));
    outputEl.textContent = isDark
        ? "Đây là giao diện ở chế độ TỐI (đang bật)."
        : "Đây là giao diện ở chế độ SÁNG (đang bật).";
}

function applyTheme(isDark) {
    document.body.classList.toggle("toi", isDark);
    updateThemeUi(isDark, toggleBtn, statusEl);
}

applyTheme(readSavedTheme());
requestAnimationFrame(() => {
    document.documentElement.classList.add("theme-ready");
});

toggleBtn.addEventListener("click", () => {
    const isDark = !document.body.classList.contains("toi");
    applyTheme(isDark);
    saveTheme(isDark);
});

window.addEventListener("storage", (event) => {
    if (event.key === STORAGE_KEY) {
        applyTheme(readSavedTheme());
    }
});
