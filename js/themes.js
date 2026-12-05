// =================================
// 🎨 SUDOKU PRO THEME SWITCHER
// =================================


function changeTheme(theme) {

    const allowedThemes = [
        "purple",
        "dark",
        "light",
        "ocean"
    ];

    if (!allowedThemes.includes(theme)) {
        return;
    }

    // Apply selected theme.
    document.body.setAttribute("data-theme", theme);

    // Save selected theme.
    try {
        localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (error) {
        console.error("Could not save theme:", error);
    }

    // Update dropdown selection.
    const themeSelector = document.getElementById("themeSelector");

    if (themeSelector) {
        themeSelector.value = theme;
    }
}


// LOAD SAVED THEME

function loadSavedTheme() {

    let savedTheme = "purple";

    try {
        const storedTheme = localStorage.getItem(THEME_STORAGE_KEY);

        if (
            ["purple", "dark", "light", "ocean"].includes(storedTheme)
        ) {
            savedTheme = storedTheme;
        }

    } catch (error) {
        console.error("Could not load saved theme:", error);
    }

    changeTheme(savedTheme);
}


// INITIALIZE THEME

loadSavedTheme();
