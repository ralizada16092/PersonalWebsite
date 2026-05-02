// Mobile nav toggle
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');
const mobileClose = document.getElementById('mobileClose');

if (hamburger) hamburger.addEventListener('click', () => mobileNav.classList.add('open'));
if (mobileClose) mobileClose.addEventListener('click', () => mobileNav.classList.remove('open'));

// Close mobile nav on link click
document.querySelectorAll('.mobile-nav a').forEach(link => {
  link.addEventListener('click', () => mobileNav.classList.remove('open'));
});
// Lightbox
document.querySelector('.hero-photo img').addEventListener('click', function() {
  document.getElementById('lightbox').classList.add('open');
});

document.getElementById('lightboxClose').addEventListener('click', function() {
  document.getElementById('lightbox').classList.remove('open');
});

document.getElementById('lightbox').addEventListener('click', function(e) {
  if (e.target === this) this.classList.remove('open');
});