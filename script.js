const themeToggle = document.getElementById("theme-toggle");
const body = document.body;

themeToggle.addEventListener("click", () => {
  body.classList.toggle("dark-mode");
  const isDark = body.classList.contains("dark-mode");
  localStorage.setItem("theme", isDark ? "dark" : "light");
  document.getElementById("theme-icon").className = isDark
    ? "fas fa-sun"
    : "fas fa-moon";
});

if (localStorage.getItem("theme") === "dark") {
  body.classList.add("dark-mode");
  document.getElementById("theme-icon").className = "fas fa-sun";
}
