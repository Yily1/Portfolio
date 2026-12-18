// Mobile menu
const btn = document.querySelector('.menu-btn');
const menu = document.querySelector('.nav ul');
if (btn && menu) {
  btn.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });
}

// Typing animation (Home page only)
const target = document.getElementById('typed');
if (target) {
  const roles = ['IT Student', 'Web Developer'];
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) {
    target.textContent = roles[0];
  } else {
    let r = 0, i = 0, deleting = false;
    const tick = () => {
      const word = roles[r];
      target.textContent = word.slice(0, i);
      if (!deleting && i < word.length) { i++; setTimeout(tick, 90); }
      else if (!deleting) { deleting = true; setTimeout(tick, 1400); }
      else if (i > 0) { i--; setTimeout(tick, 45); }
      else { deleting = false; r = (r + 1) % roles.length; setTimeout(tick, 300); }
    };
    tick();
  }
}

// Contact form: opens the visitor's email app with the message filled in
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const msg = form.message.value.trim();
    const body = encodeURIComponent(`${msg}\n\nFrom: ${name} (${email})`);
    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    window.location.href = `mailto:youremail@example.com?subject=${subject}&body=${body}`;
  });
}

// Close mobile menu after tapping a link
document.querySelectorAll('.nav ul a').forEach((a) => {
  a.addEventListener('click', () => {
    if (menu) menu.classList.remove('open');
    if (btn) btn.setAttribute('aria-expanded', 'false');
  });
});

// Highlight the navbar link of the section currently on screen
const links = document.querySelectorAll('.nav ul a');
const sections = document.querySelectorAll('.page-section');
if ('IntersectionObserver' in window && sections.length) {
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        links.forEach((l) => {
          const on = l.getAttribute('href') === '#' + entry.target.id;
          l.classList.toggle('active', on);
          if (on) l.setAttribute('aria-current', 'true'); else l.removeAttribute('aria-current');
        });
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach((s) => spy.observe(s));
}
