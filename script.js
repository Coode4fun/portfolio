const button = document.getElementById("explore");

button.addEventListener("click", () => {
  document.getElementById("projects").scrollIntoView({
    behavior: "smooth",
  });
});
console.log("Portfolio Version 2.2");


const themeButton = document.getElementById("theme-toggle");

function applyTheme(theme) {
    document.body.classList.toggle(
        "light",
        theme === "light"
    );

    themeButton.textContent =
        theme === "light"
            ? "☾ Dark Theme"
            : "☀ Light Theme";
}

const savedTheme = localStorage.getItem("theme") || "dark";

applyTheme(savedTheme);

themeButton.addEventListener("click", () => {
    const newTheme = document.body.classList.contains("light")
        ? "dark"
        : "light";

    applyTheme(newTheme);

    localStorage.setItem("theme", newTheme);
});