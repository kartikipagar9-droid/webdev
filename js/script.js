const form = document.querySelector("form");

if (form) {
    form.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const message = document.getElementById("message").value;

        if (name && email && message) {
            alert("Thank you! Your message has been submitted.");
            form.reset();
        }
    });
}

// Light and Dark Theme Toggle

/* const themeButton = document.getElementById("theme-toggle");

if (themeButton) {
    themeButton.addEventListener("click", function () {
        const currentTheme = document.documentElement.getAttribute("data-theme");

        if (currentTheme === "dark") {
            document.documentElement.setAttribute("data-theme", "light");
            themeButton.textContent = "🌙 Dark Mode";
            themeButton.setAttribute("aria-label", "Switch to dark mode");
        } else {
            document.documentElement.setAttribute("data-theme", "dark");
            themeButton.textContent = "☀️ Light Mode";
            themeButton.setAttribute("aria-label", "Switch to light mode");
        }
    });
} */

// Persistent Light and Dark Mode

const themeButton = document.getElementById("theme-toggle");

const savedTheme = localStorage.getItem("portfolio-theme") || "light";

document.documentElement.setAttribute("data-theme", savedTheme);

function updateThemeButton(theme) {
    if (themeButton) {
        themeButton.textContent =
            theme === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode";

        themeButton.setAttribute(
            "aria-label",
            theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
        );
    }
}

updateThemeButton(savedTheme);

if (themeButton) {
    themeButton.addEventListener("click", function () {
        const currentTheme =
            document.documentElement.getAttribute("data-theme");

        const newTheme = currentTheme === "dark" ? "light" : "dark";

        document.documentElement.setAttribute("data-theme", newTheme);

        localStorage.setItem("portfolio-theme", newTheme);

        updateThemeButton(newTheme);
    });
} 

