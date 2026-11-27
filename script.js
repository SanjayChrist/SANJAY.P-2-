const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#primary-navigation");
const navItems = document.querySelectorAll(".nav-link, .nav-links .button");
const joinForm = document.querySelector("#join-form");
const formStatus = document.querySelector("#form-status");

document.querySelector("#current-year").textContent = new Date().getFullYear();

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation menu" : "Close navigation menu");
  navLinks.classList.toggle("is-open", !isExpanded);
});

navItems.forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
    navLinks.classList.remove("is-open");
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || menuToggle.getAttribute("aria-expanded") !== "true") return;
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
  navLinks.classList.remove("is-open");
  menuToggle.focus();
});

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const nameInput = joinForm.elements.name;
const emailInput = joinForm.elements.email;
const departmentInput = joinForm.elements.department;

joinForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formStatus.textContent = "";

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const department = departmentInput.value.trim();

  nameInput.setCustomValidity(name.length >= 2 ? "" : "Enter your name using at least two characters.");
  emailInput.setCustomValidity(emailPattern.test(email) ? "" : "Enter a valid email address.");
  departmentInput.setCustomValidity(department ? "" : "Enter your department.");

  if (!joinForm.reportValidity()) return;

  formStatus.textContent = "Your details look good. This demo form did not send or save them.";
});

joinForm.addEventListener("input", (event) => {
  if (event.target instanceof HTMLInputElement) event.target.setCustomValidity("");
  formStatus.textContent = "";
});

joinForm.addEventListener("change", (event) => {
  if (event.target instanceof HTMLSelectElement) event.target.setCustomValidity("");
  formStatus.textContent = "";
});

const sections = document.querySelectorAll("main section[id]");
if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const activeLink = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
        if (!activeLink) return;
        document.querySelectorAll(".nav-link").forEach((link) => {
          link.classList.toggle("is-active", link === activeLink);
        });
      });
    },
    { rootMargin: "-35% 0px -55% 0px" },
  );
  sections.forEach((section) => sectionObserver.observe(section));
}
