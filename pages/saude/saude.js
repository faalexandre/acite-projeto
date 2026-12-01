const header = document.querySelector(".header");
const menuToggle = document.querySelector(".menu-toggle");

function closeMenu() {
  header.classList.remove("menu-open");
  menuToggle.setAttribute("aria-expanded", "false");
}

menuToggle.addEventListener("click", () => {
  const isOpen = header.classList.toggle("menu-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

header.querySelectorAll("nav a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

window
  .matchMedia("(min-width: 901px)")
  .addEventListener("change", closeMenu);

const navigationLinks = Array.from(
  document.querySelectorAll(".side-nav a[href^='#']"),
);
const navigationSections = navigationLinks
  .map((link) => ({
    link,
    section: document.getElementById(link.hash.slice(1)),
  }))
  .filter((item) => item.section);

let updatePending = false;

function updateCurrentSection() {
  if (!navigationSections.length) return;

  const activationLine = Math.min(180, window.innerHeight * 0.3);
  let activeIndex = 0;

  navigationSections.forEach((item, index) => {
    if (item.section.getBoundingClientRect().top <= activationLine) {
      activeIndex = index;
    }
  });

  const atPageEnd =
    window.scrollY + window.innerHeight >=
    document.documentElement.scrollHeight - 2;
  if (atPageEnd) activeIndex = navigationSections.length - 1;

  navigationSections.forEach((item, index) => {
    if (index === activeIndex) {
      item.link.setAttribute("aria-current", "location");
    } else {
      item.link.removeAttribute("aria-current");
    }
  });
}

function scheduleCurrentSectionUpdate() {
  if (updatePending) return;
  updatePending = true;

  window.requestAnimationFrame(() => {
    updatePending = false;
    updateCurrentSection();
  });
}

window.addEventListener("scroll", scheduleCurrentSectionUpdate, {
  passive: true,
});
window.addEventListener("resize", scheduleCurrentSectionUpdate);
window.addEventListener("hashchange", scheduleCurrentSectionUpdate);

updateCurrentSection();
