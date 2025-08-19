// mobile nav
const toggle = document.querySelector('.nav-toggle');
const menu = document.querySelector('.nav-links');
if (toggle && menu) {
  toggle.addEventListener('click', () => menu.classList.toggle('open'));
}

// close mobile menu on link click
document.querySelectorAll('.nav-link').forEach(a => {
  a.addEventListener('click', () => menu?.classList.remove('open'));
});

// active link on scroll
const sections = [...document.querySelectorAll('section[id]')];
const navLinks = [...document.querySelectorAll('.nav-link')];
const spy = () => {
  const y = window.scrollY + 110;
  let current = sections.findLast(s => s.offsetTop <= y);
  navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${current?.id}`));
};
window.addEventListener('scroll', spy);
spy();

// year in footer
document.getElementById('year').textContent = new Date().getFullYear();
// animate skill bars when section enters viewport
const skillSection = document.getElementById('skills');
const skillSpans = [...document.querySelectorAll('.skill-bar span')];

if ('IntersectionObserver' in window && skillSection && skillSpans.length) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        skillSpans.forEach(s => {
          const w = s.getAttribute('data-width') || '0';
          // trigger animation on next frame for smoothness
          requestAnimationFrame(() => s.style.width = `${w}%`);
        });
        io.disconnect(); // run once
      }
    });
  }, { threshold: 0.25 });
  io.observe(skillSection);
} else {
  // fallback (no IO support)
  skillSpans.forEach(s => s.style.width = `${s.getAttribute('data-width') || 0}%`);
}
// portfolio filters
const filters = [...document.querySelectorAll('.filter-btn')];
const cards = [...document.querySelectorAll('.work-card')];

filters.forEach(btn => {
  btn.addEventListener('click', () => {
    filters.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const cat = btn.getAttribute('data-filter');
    cards.forEach(c => {
      const match = cat === 'all' ? true : c.dataset.cat === cat;
      c.style.display = match ? '' : 'none';
    });
  });
});
// contact form → mailto fallback (opens user's mail app with prefilled content)
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = (document.getElementById('name')?.value || '').trim();
    const fromEmail = (document.getElementById('email')?.value || '').trim();
    const subject = (document.getElementById('subject')?.value || 'Portfolio inquiry').trim();
    const message = (document.getElementById('message')?.value || '').trim();

    const body = [
      `Hi Lekhan,`,
      ``,
      `Name: ${name}`,
      `Email: ${fromEmail}`,
      ``,
      message
    ].join('%0D%0A');

    const mailto = `mailto:lekhan2003puhania@gmai.com?subject=${encodeURIComponent(subject)}&body=${body}`;
    window.location.href = mailto;
  });
}

