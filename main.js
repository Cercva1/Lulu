// Nav scroll
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 30);
});

// Mobile menu
function toggleMenu() {
  document.getElementById("navLinks").classList.toggle("open");
}

// Menu tabs
function switchTab(name, btn) {
  document
    .querySelectorAll(".menu-category")
    .forEach((el) => el.classList.remove("active"));
  document
    .querySelectorAll(".menu-tab")
    .forEach((el) => el.classList.remove("active"));
  document.getElementById("tab-" + name).classList.add("active");
  btn.classList.add("active");
}

// Scroll reveal
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.1 },
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
