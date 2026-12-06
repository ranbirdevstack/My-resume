document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.querySelector('.menu-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const cursorGlow = document.querySelector('.cursor-glow');
  const tiltCard = document.querySelector('.tilt-card');
  const year = document.getElementById('year');

  year.textContent = new Date().getFullYear();

  menuToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    menuToggle.classList.toggle('active', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    document.body.classList.toggle('menu-open', isOpen);
  });

  navLinks.forEach(link => link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    menuToggle.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
  }));

  window.addEventListener('mousemove', event => {
    if (cursorGlow) {
      cursorGlow.style.left = `${event.clientX}px`;
      cursorGlow.style.top = `${event.clientY}px`;
    }
  });

  if (tiltCard && window.matchMedia('(pointer: fine)').matches) {
    const heroVisual = tiltCard.closest('.hero-visual');
    heroVisual.addEventListener('mousemove', event => {
      const rect = heroVisual.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      tiltCard.style.transform = `rotateY(${x * 14 - 8}deg) rotateX(${y * -10 + 4}deg)`;
    });
    heroVisual.addEventListener('mouseleave', () => {
      tiltCard.style.transform = 'rotateY(-8deg) rotateX(4deg)';
    });
  }

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal, .skill-card').forEach(element => revealObserver.observe(element));

  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    navbar.style.boxShadow = window.scrollY > 30
      ? '0 12px 45px rgba(23,28,43,.12)' 
      : '0 10px 40px rgba(23,28,43,.08)';
  }, { passive: true });
});
