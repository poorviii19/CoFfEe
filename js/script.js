// ===== DARK MODE TOGGLE  =====

const toggleBtn = document.getElementById("modeToggle");

if (localStorage.getItem("mode") === "dark") {
  document.body.classList.add("dark-mode");
}

if (toggleBtn) {
  toggleBtn.onclick = () => {
    document.body.classList.toggle("dark-mode");

    localStorage.setItem(
      "mode",
      document.body.classList.contains("dark-mode") ? "dark" : "light"
    );
  };
}

// ===== NAVBAR SHADOW ON SCROLL =====

window.addEventListener("scroll", () => {
  const nav = document.querySelector(".navbar");
  if (window.scrollY > 40) {
    nav.style.boxShadow = "0 8px 30px rgba(0,0,0,0.35)";
  } else {
    nav.style.boxShadow = "0 4px 20px rgba(0,0,0,0.3)";
  }
});
