/* Main site JS: navigation toggle, active link highlighting, scroll reveal, forms, lightbox */

// Mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.site-nav');
if (navToggle && nav){
  navToggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
}

// Active link highlighting
(function(){
  const links = document.querySelectorAll('[data-nav]');
  const here = location.pathname.split('/').pop() || 'index.html';
  links.forEach(a => {
    const href = a.getAttribute('href');
    if (href === here) a.classList.add('active');
  });
})();

// Scroll-reveal animations
(function(){
  const items = document.querySelectorAll('.animate-in');
  const reveal = (entries, obs) => {
    entries.forEach(e => {
      if (e.isIntersecting){
        e.target.classList.add('visible');
        obs.unobserve(e.target);
      }
    });
  };
  const io = new IntersectionObserver(reveal, { threshold: 0.15 });
  items.forEach(el => io.observe(el));
})();

// Newsletter mini validation (footer)
(function(){
  const form = document.getElementById('newsletter');
  if(!form) return;
  const email = form.querySelector('input[name="email"]');
  const msg = form.querySelector('.form-msg');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    msg.textContent = '';
    if (!email.value || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)){
      msg.style.color = '#feb2b2';
      msg.textContent = 'Please enter a valid email address.';
      email.focus();
      return;
    }
    msg.style.color = '#9ae6b4';
    msg.textContent = 'Thanks! You are subscribed.';
    form.reset();
  });
})();

// Quote dialog on Services
(function(){
  const dialog = document.getElementById('quoteDialog');
  if(!dialog) return;
  const serviceBtns = document.querySelectorAll('[data-quote]');
  const serviceSpan = document.getElementById('quoteService');
  const msg = dialog.querySelector('.form-msg');
  const name = dialog.querySelector('#q-name');
  const email = dialog.querySelector('#q-email');

  serviceBtns.forEach(btn => btn.addEventListener('click', () => {
    serviceSpan.textContent = btn.getAttribute('data-quote') || '—';
    msg.textContent = '';
    dialog.showModal();
  }));

  dialog.addEventListener('close', () => {
    if(dialog.returnValue === 'submit'){
      msg.style.color = '#9ae6b4';
      msg.textContent = 'Quote request sent! We will email you soon.';
      // In a real app, submit to a server here.
      setTimeout(() => dialog.close(''), 1200);
    }
  });
})();

// Contact form validation
(function(){
  const form = document.getElementById('contactForm');
  if(!form) return;
  const fields = {
    name: form.querySelector('#name'),
    email: form.querySelector('#email'),
    message: form.querySelector('#message'),
    consent: form.querySelector('#consent'),
  };
  const errors = {
    name: form.querySelector('[data-for="name"]'),
    email: form.querySelector('[data-for="email"]'),
    message: form.querySelector('[data-for="message"]'),
    consent: form.querySelector('[data-for="consent"]'),
  };
  const setError = (key, text='') => { errors[key].textContent = text; };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let ok = true;
    setError('name'); setError('email'); setError('message'); setError('consent');

    if(!fields.name.value.trim()){ setError('name', 'Please enter your name.'); ok = false; }
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.value)){ setError('email', 'Enter a valid email.'); ok = false; }
    if(fields.message.value.trim().length < 10){ setError('message', 'Message should be at least 10 characters.'); ok = false; }
    if(!fields.consent.checked){ setError('consent', 'Consent is required.'); ok = false; }

    const msg = form.querySelector('.form-msg');
    if(ok){
      msg.style.color = '#9ae6b4';
      msg.textContent = 'Thanks for reaching out! Your message has been sent.';
      form.reset();
    } else {
      msg.style.color = '#feb2b2';
      msg.textContent = 'Please fix the highlighted fields and try again.';
    }
  });
})();

// Simple Lightbox for Gallery
(function(){
  const lightbox = document.getElementById('lightbox');
  if(!lightbox) return;
  const imgEl = lightbox.querySelector('.lightbox-image');
  const capEl = lightbox.querySelector('.lightbox-caption');
  const closeBtn = lightbox.querySelector('.lightbox-close');

  document.querySelectorAll('[data-lightbox]').forEach(a => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const img = a.getAttribute('href');
      const alt = a.querySelector('img')?.getAttribute('alt') || '';
      imgEl.src = img;
      imgEl.alt = alt;
      capEl.textContent = a.parentElement.querySelector('figcaption')?.textContent || '';
      lightbox.hidden = false;
      document.body.style.overflow = 'hidden';
    });
  });

  const close = () => {
    lightbox.hidden = true;
    imgEl.src = '';
    capEl.textContent = '';
    document.body.style.overflow = '';
  };
  closeBtn.addEventListener('click', close);
  lightbox.addEventListener('click', (e) => { if(e.target === lightbox) close(); });
  document.addEventListener('keydown', (e) => { if(!lightbox.hidden && e.key === 'Escape') close(); });
})();
