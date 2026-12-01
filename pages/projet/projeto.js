const header = document.querySelector('.header');
const menuToggle = document.querySelector('.menu-toggle');

function closeMenu() {
  header.classList.remove('menu-open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Abrir menu');
}

menuToggle.addEventListener('click', () => {
  const isOpen = header.classList.toggle('menu-open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
});

header.querySelectorAll('.main-nav a').forEach((link) => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeMenu();
});
window.matchMedia('(min-width: 769px)').addEventListener('change', closeMenu);

document.querySelectorAll('.project-toggle').forEach((button) => {
  const details = document.getElementById(button.getAttribute('aria-controls'));

  button.addEventListener('click', () => {
    const isExpanded = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!isExpanded));
    button.setAttribute('aria-label', isExpanded ? 'Ver detalhes do Projeto 01' : 'Fechar detalhes do Projeto 01');
    details.hidden = isExpanded;
    button.closest('.project-card').classList.toggle('is-expanded', !isExpanded);
  });
});

const photoInput = document.querySelector('.project-photo-input');
const photoPreview = document.querySelector('.project-photo-preview');
const photoPlaceholder = document.querySelector('.project-photo-placeholder');
const photoStatus = document.querySelector('.project-photo-status');
let photoObjectUrl;

photoInput.addEventListener('change', () => {
  const file = photoInput.files[0];
  if (!file) return;

  if (!file.type.toLowerCase().startsWith('image/')) {
    photoInput.value = '';
    photoStatus.textContent = 'O ficheiro selecionado não é uma imagem. Escolha um ficheiro de imagem.';
    return;
  }

  if (photoObjectUrl) URL.revokeObjectURL(photoObjectUrl);
  photoObjectUrl = URL.createObjectURL(file);
  photoPreview.src = photoObjectUrl;
  photoPreview.hidden = false;
  photoPlaceholder.hidden = true;
  photoStatus.textContent = `Fotografia carregada: ${file.name}`;
});
