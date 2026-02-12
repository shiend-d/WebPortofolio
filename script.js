const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const form = document.querySelector(".contact-form");
const formNote = document.querySelector(".form-note");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", isOpen);
  });
}

const smoothLinks = document.querySelectorAll('a[href^="#"]');
smoothLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href");
    const target = document.querySelector(targetId);
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
      navLinks?.classList.remove("open");
      navToggle?.setAttribute("aria-expanded", "false");
    }
  });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.2 },
);

const animatedSections = document.querySelectorAll(".section");
animatedSections.forEach((section) => {
  section.classList.add("fade-up");
  observer.observe(section);
});

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = form.elements.namedItem("name").value.trim();
    const email = form.elements.namedItem("email").value.trim();
    const message = form.elements.namedItem("message").value.trim();

    if (!name || !email || !message) {
      formNote.textContent = "Mohon lengkapi semua field sebelum mengirim.";
      formNote.style.color = "#b42318";
      return;
    }

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailOk) {
      formNote.textContent = "Format email belum valid.";
      formNote.style.color = "#b42318";
      return;
    }

    formNote.textContent = "Terima kasih! Pesan kamu sudah disiapkan.";
    formNote.style.color = "#0f3b82";
    form.reset();
  });
}
