document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.querySelector('.menu-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const cursorGlow = document.querySelector('.cursor-glow');
  const tiltCard = document.querySelector('.tilt-card');
  const year = document.getElementById('year');

  year.textContent = new Date().getFullYear();

  // Add additional public repositories to the visible portfolio projects section.
  const projectList = document.querySelector('.project-list');
  const additionalProjects = [
    { name: 'minor-project', description: 'Medical appointment and prescription application', languages: 'Java', url: 'https://github.com/ranbirdevstack/minor-project/tree/main/medicalappointmentandprescription' },
    { name: 'pitch-forge', description: 'Pitch creation and presentation project', languages: 'CSS · JavaScript · HTML', url: 'https://github.com/ranbirdevstack/pitch-forge' },
    { name: 'spentwise', description: 'Personal finance and spending project', languages: 'JavaScript · CSS · HTML', url: 'https://github.com/ranbirdevstack/spentwise' },
    { name: 'Spider-it', description: 'Web project built with frontend technologies', languages: 'CSS · HTML · JavaScript', url: 'https://github.com/ranbirdevstack/Spider-it' },
    { name: 'Greenwood-website', description: 'Website project', languages: 'HTML · JavaScript', url: 'https://github.com/ranbirdevstack/Greenwood-website' }
  ];

  if (projectList && !projectList.dataset.additionalReposRendered) {
    projectList.dataset.additionalReposRendered = 'true';
    additionalProjects.forEach((project, index) => {
      const card = document.createElement('a');
      card.className = 'project-card reveal';
      card.href = project.url;
      card.target = '_blank';
      card.rel = 'noopener noreferrer';
      card.setAttribute('aria-label', `View ${project.name} on GitHub`);

      const preview = document.createElement('div');
      preview.className = 'project-preview';
      preview.style.cssText = 'min-height:220px;background:linear-gradient(135deg,#171923,#32266b);color:white;font-family:monospace;font-size:clamp(20px,3vw,34px);font-weight:700;letter-spacing:-1px;padding:24px;text-align:center;';
      preview.textContent = `< ${project.name} />`;

      const info = document.createElement('div');
      info.className = 'project-info';
      const number = document.createElement('div');
      number.className = 'project-index';
      number.textContent = String(index + 3).padStart(2, '0');
      const details = document.createElement('div');
      const description = document.createElement('p');
      description.textContent = project.description;
      const title = document.createElement('h3');
      title.textContent = project.name;
      const tags = document.createElement('div');
      tags.className = 'tags';
      project.languages.split(' · ').forEach(language => {
        const tag = document.createElement('span');
        tag.textContent = language;
        tags.append(tag);
      });
      details.append(description, title, tags);
      const arrow = document.createElement('span');
      arrow.className = 'project-arrow';
      arrow.textContent = '↗';
      info.append(number, details, arrow);
      card.append(preview, info);
      projectList.append(card);
      requestAnimationFrame(() => card.classList.add('visible'));
    });
  }

  // Add the two recently shared roles to the website timeline.
  const timeline = document.querySelector('.timeline');
  const recentRoles = [
    { date: 'Oct — Present', type: 'Work Experience', title: 'Acceso', role: 'Backend App Developer' },
    { date: 'Aug — Oct', type: 'Work Experience', title: 'LastBencher Associations', role: 'Web Developer' }
  ];
  if (timeline && !timeline.dataset.recentRolesRendered) {
    timeline.dataset.recentRolesRendered = 'true';
    recentRoles.forEach(item => {
      const entry = document.createElement('article');
      entry.className = 'timeline-item reveal visible';
      const date = document.createElement('div');
      date.className = 'timeline-date';
      date.textContent = item.date;
      const dot = document.createElement('div');
      dot.className = 'timeline-dot';
      const details = document.createElement('div');
      const type = document.createElement('p');
      type.textContent = item.type;
      const title = document.createElement('h3');
      title.textContent = item.title;
      const role = document.createElement('span');
      role.textContent = item.role;
      details.append(type, title, role);
      entry.append(date, dot, details);
      timeline.prepend(entry);
    });
  }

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
