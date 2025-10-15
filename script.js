function toggleTheme() {
  document.body.classList.toggle("dark-mode");
  document.querySelector(".theme-btn").textContent =
    document.body.classList.contains("dark-mode") ? "☀" : "🌙";
 
  if (document.body.classList.contains("dark-mode")) {
    localStorage.setItem("darkMode", "true");
  } else {
    localStorage.setItem("darkMode", "false");
  }
}

window.addEventListener("DOMContentLoaded", () => {
  if (localStorage.getItem("darkMode") === "true") {
    document.body.classList.add("dark-mode");
    document.querySelector(".theme-btn").textContent = "☀";
  }
});

window.addEventListener("DOMContentLoaded", () => {
  // theme handling (restored)
  if (localStorage.getItem("darkMode") === "true") {
    document.body.classList.add("dark-mode");
    document.querySelector(".theme-btn").textContent = "☀";
  }

  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");

  if (hamburger && navLinks) {
    // toggle mobile menu
    hamburger.addEventListener("click", () => {
      navLinks.classList.toggle("show");
    });

    // use event delegation so any click on a link inside navLinks closes the menu
    navLinks.addEventListener("click", (e) => {
      const link = e.target.closest('a');
      if (!link) return;

      // remove active from all, add to clicked
      document.querySelectorAll(".nav-link").forEach(l => l.classList.remove("active"));
      link.classList.add("active");

      // close the mobile menu
      navLinks.classList.remove("show");
    });
  }

  // reveal on scroll still attached
  window.addEventListener("scroll", () => {
    document.querySelectorAll(".reveal").forEach(el => {
      const top = el.getBoundingClientRect().top;
      if (top < window.innerHeight - 80) el.classList.add("active");
    });
  });
});