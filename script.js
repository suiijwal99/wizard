const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
  setActiveLink();
});

const hamburger     = document.getElementById('hamburger');
const mobileDrawer  = document.getElementById('mobile-drawer');

hamburger.addEventListener('click', () => {
  const isOpen = hamburger.classList.toggle('active');
  mobileDrawer.style.display = 'flex';
  requestAnimationFrame(() => {
    mobileDrawer.classList.toggle('open', isOpen);
  });
  hamburger.setAttribute('aria-expanded', isOpen);
});

document.querySelectorAll('.drawer-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    mobileDrawer.classList.remove('open');
    hamburger.setAttribute('aria-expanded', false);
  });
});

const sections = document.querySelectorAll('section');
const navLinks  = document.querySelectorAll('.nav-link');
const drawerLinks = document.querySelectorAll('.drawer-link');

function setActiveLink() {
  const navH = navbar.querySelector('.nav-container').offsetHeight;
  let current = '';

  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - navH - 10) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
  drawerLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
}

setActiveLink();

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

sections.forEach(s => observer.observe(s));

document.querySelectorAll('.expandable').forEach(item => {
  item.addEventListener('click', () => {
    document.querySelectorAll('.expandable.open').forEach(open => {
      if (open !== item) open.classList.remove('open');
    });
    item.classList.toggle('open');
  });
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const id = anchor.getAttribute('href').slice(1);
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    const navH = navbar.querySelector('.nav-container').offsetHeight;
    window.scrollTo({ top: target.offsetTop - navH, behavior: 'smooth' });
  });
});