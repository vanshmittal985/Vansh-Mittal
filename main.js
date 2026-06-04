// Hamburger menu
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));
}

// Auto-hide alerts after 5s
document.querySelectorAll('.alert').forEach(el => {
  setTimeout(() => { el.style.opacity = '0'; el.style.transition = '.4s'; setTimeout(() => el.remove(), 400); }, 5000);
});

// Scroll navbar shadow
window.addEventListener('scroll', () => {
  const nb = document.querySelector('.navbar');
  if (nb) nb.style.boxShadow = window.scrollY > 15 ? '0 4px 30px rgba(0,0,0,.1)' : 'none';
});

// Animate on scroll
const obs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.style.opacity = '1'; e.target.style.transform = 'translateY(0)'; }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.srv-card,.pc,.plan-card,.sdc').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(28px)';
  el.style.transition = 'opacity .55s ease, transform .55s ease';
  obs.observe(el);
});
