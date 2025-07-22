// =================== toggle icon navbar ===========================
const menuIcon = document.querySelector('#menu-icon');
const navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
  menuIcon.classList.toggle('fa-xmark');
  navbar.classList.toggle('active');
};

// =================== scroll section active link ===========================
let sections = document.querySelectorAll('section'); // fixed typo: setions → sections
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
  sections.forEach(sec => {
    let top = window.scrollY;
    let offset = sec.offsetTop - 150; // fixed: should subtract, not assign
    let height = sec.offsetHeight;
    let id = sec.getAttribute('id');

    if (top >= offset && top < offset + height) {
      navLinks.forEach(link => {
        link.classList.remove('active');
      });

      // fixed query selector syntax
      const activeLink = document.querySelector(`header nav a[href*="${id}"]`);
      if (activeLink) activeLink.classList.add('active');
    }
  });

  // =================== sticky navbar ===========================
  let header = document.querySelector('header');
  header.classList.toggle('sticky', window.scrollY > 100);

  // =================== remove toggle icon and navbar ===========================
  menuIcon.classList.remove('fa-xmark');
  navbar.classList.remove('active');
};

// =================== scroll reveal ===========================
ScrollReveal({
  distance: '80px',
  duration: 2000,
  delay: 200,
});

ScrollReveal().reveal('.home-content, .heading', { origin: 'top' });
ScrollReveal().reveal('.home-img, .services-container, .portfolio-box, .contact form', { origin: 'bottom' });
ScrollReveal().reveal('.home-content h1', { origin: 'left' });
ScrollReveal().reveal('.home-content p, .about-content', { origin: 'right' }); // fixed typo: 'rigt' → 'right'

// =================== typed js ===========================
const typed = new Typed('.multiple-text', {
  strings: ['Frontend Developer', 'Web Developer', 'YouTuber', 'Software Engineer', 'Blogger', 'Script Writter', 'Monogramming Engineer!'],
  typeSpeed: 70,
  backSpeed: 70,
  backDelay: 1000,
  loop: true,
});
