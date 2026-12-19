let button = document.querySelector("#theme-button");
let page = document.querySelector("body");

function changeTheme() {
    page.classList.toggle("dark-mode");
    if (page.classList.contains("dark-mode")) {
        button.textContent = "☀";
        button.setAttribute("aria-label", "Switch to light mode");
        localStorage.setItem("theme", "dark");
    } else {
        button.textContent = "☾";
        button.setAttribute("aria-label", "Switch to dark mode");
        localStorage.setItem("theme", "light");
    }
}

if (button) {
    if (localStorage.getItem("theme") === "dark") {
        page.classList.add("dark-mode");
        button.textContent = "☀";
        button.setAttribute("aria-label", "Switch to light mode");

    }
    button.addEventListener("click", changeTheme);

}
