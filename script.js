const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll(".nav__link");

if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    const targetId = link.getAttribute("href");
    const targetElement = document.querySelector(targetId);

    if (targetElement) {
      e.preventDefault();
      targetElement.scrollIntoView({ behavior: "smooth" });
    }

    navMenu.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("show");
    });
  },
  { threshold: 0.15 }
);

revealElements.forEach((el) => observer.observe(el));

function handleImageError(img) {
  img.onerror = null;
  img.src =
    "data:image/svg+xml;charset=UTF-8," +
    encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
        <rect width="800" height="600" fill="#d9e1ea"/>
        <text x="50%" y="48%" text-anchor="middle" font-family="Arial, sans-serif" font-size="30" fill="#4f667f">Gambar belum ditambahkan</text>
        <text x="50%" y="56%" text-anchor="middle" font-family="Arial, sans-serif" font-size="18" fill="#6d8297">Silakan ganti dengan gambar yang sesuai</text>
      </svg>
    `);
}

const sidebarToggle = document.getElementById("sidebarToggle");
const sidebarMenu = document.getElementById("sidebarMenu");

if (sidebarToggle && sidebarMenu) {
  sidebarToggle.addEventListener("click", () => {
    sidebarMenu.classList.toggle("is-open");
  });
}

const chapterItems = document.querySelectorAll(".chapter-item");

chapterItems.forEach((item) => {
  const btn = item.querySelector(".chapter-btn");
  if (!btn) return;

  const symbol = btn.querySelector("span:last-child");

  btn.addEventListener("click", () => {
    const isActive = item.classList.contains("active");

    chapterItems.forEach((otherItem) => {
      otherItem.classList.remove("active");
      const otherSymbol = otherItem.querySelector(".chapter-btn span:last-child");
      if (otherSymbol) otherSymbol.textContent = "+";
    });

    if (!isActive) {
      item.classList.add("active");
      if (symbol) symbol.textContent = "−";
    }
  });
});

document.querySelectorAll(".subchapter-list a").forEach((link) => {
  link.addEventListener("click", (e) => {
    const target = document.querySelector(link.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});