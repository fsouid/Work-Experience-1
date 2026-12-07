const burgerBtn = document.querySelector('.burger-btn');
const navLinks = document.querySelector('.nav-links');
const links = document.querySelectorAll('.nav-links a');

function closeMenu() {
  navLinks.classList.remove('active');
  burgerBtn.classList.remove('active');
  burgerBtn.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

burgerBtn.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('active');
  burgerBtn.classList.toggle('active');
  burgerBtn.setAttribute('aria-expanded', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

links.forEach(link => {
  link.addEventListener('click', closeMenu);
});