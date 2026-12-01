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

window.matchMedia("(min-width: 901px)").addEventListener("change", closeMenu);

const navigationLinks = Array.from(
  document.querySelectorAll('.side-nav a[href^="#"]'),
);
const navigationSections = navigationLinks
  .map((link) => ({ link, section: document.getElementById(link.hash.slice(1)) }))
  .filter((item) => item.section);

function updateCurrentSection() {
  if (!navigationSections.length) return;

  const activationLine = Math.min(180, window.innerHeight * 0.3);
  let activeIndex = 0;

  navigationSections.forEach((item, index) => {
    if (item.section.getBoundingClientRect().top <= activationLine) {
      activeIndex = index;
    }
  });

  navigationSections.forEach((item, index) => {
    item.link.toggleAttribute("aria-current", index === activeIndex);
    if (index === activeIndex) item.link.setAttribute("aria-current", "location");
  });
}

window.addEventListener("scroll", updateCurrentSection, { passive: true });
window.addEventListener("resize", updateCurrentSection);
window.addEventListener("hashchange", updateCurrentSection);
updateCurrentSection();

const galleryInput = document.querySelector("#gallery-photo-input");
const galleryCards = Array.from(document.querySelectorAll(".gallery-card"));
let selectedGalleryCard = null;

function requestPhotoChange(card) {
  selectedGalleryCard = card;
  galleryInput.click();
}

galleryCards.forEach((card) => {
  card.addEventListener("click", () => requestPhotoChange(card));
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      requestPhotoChange(card);
    }
  });
});

galleryInput.addEventListener("change", () => {
  const [file] = galleryInput.files;
  const image = selectedGalleryCard?.querySelector("img");

  if (!file || !image) return;

  if (image.dataset.objectUrl) {
    URL.revokeObjectURL(image.dataset.objectUrl);
  }

  const objectUrl = URL.createObjectURL(file);
  image.src = objectUrl;
  image.dataset.objectUrl = objectUrl;
  image.alt = file.name;
  galleryInput.value = "";
});
