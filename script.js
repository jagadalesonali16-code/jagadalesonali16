const header = document.querySelector('.site-header');
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
const navItems = document.querySelectorAll('.nav-link');
const themeToggle = document.querySelector('.theme-toggle');
const cursorGlow = document.querySelector('.cursor-glow');

const savedTheme = localStorage.getItem('portfolio-theme');
if (savedTheme === 'light') {
  document.body.classList.add('light');
  themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
  themeToggle.setAttribute('aria-label', 'Switch to dark mode');
}

themeToggle.addEventListener('click', () => {
  const isLight = document.body.classList.toggle('light');
  localStorage.setItem('portfolio-theme', isLight ? 'light' : 'dark');
  themeToggle.innerHTML = isLight
    ? '<i class="fa-solid fa-sun"></i>'
    : '<i class="fa-solid fa-moon"></i>';
  themeToggle.setAttribute('aria-label', isLight ? 'Switch to dark mode' : 'Switch to light mode');
});

navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.classList.toggle('open', isOpen);
  navToggle.setAttribute('aria-expanded', String(isOpen));
  navToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 20);
});

window.addEventListener('pointermove', event => {
  if (!cursorGlow) return;
  cursorGlow.style.left = `${event.clientX}px`;
  cursorGlow.style.top = `${event.clientY}px`;
});

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));

const skillsSection = document.querySelector('#skills');
const skillObserver = new IntersectionObserver(entries => {
  if (!entries[0].isIntersecting) return;
  document.querySelectorAll('.skill-card').forEach((card, index) => {
    const progress = card.dataset.progress;
    window.setTimeout(() => {
      card.querySelector('.progress span').style.width = `${progress}%`;
    }, index * 70);
  });
  skillObserver.disconnect();
}, { threshold: 0.2 });
skillObserver.observe(skillsSection);

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navItems.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
    });
  });
}, { rootMargin: '-35% 0px -55%', threshold: 0 });

document.querySelectorAll('main section[id]').forEach(section => sectionObserver.observe(section));

const filterButtons = document.querySelectorAll('.filter-button');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    filterButtons.forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    const filter = button.dataset.filter;

    projectCards.forEach(card => {
      const categories = card.dataset.category.split(' ');
      card.classList.toggle('hidden', filter !== 'all' && !categories.includes(filter));
    });
  });
});

const form = document.querySelector('#contact-form');
const status = document.querySelector('.form-status');

const validateField = field => {
  const wrapper = field.closest('.field');
  const error = wrapper.querySelector('.error');
  let message = '';

  if (!field.value.trim()) {
    message = 'This field is required.';
  } else if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim())) {
    message = 'Enter a valid email address.';
  } else if (field.name === 'message' && field.value.trim().length < 10) {
    message = 'Please add at least 10 characters.';
  }

  wrapper.classList.toggle('invalid', Boolean(message));
  error.textContent = message;
  field.setAttribute('aria-invalid', Boolean(message));
  return !message;
};

form.querySelectorAll('input, textarea').forEach(field => {
  field.addEventListener('blur', () => validateField(field));
  field.addEventListener('input', () => {
    if (field.closest('.field').classList.contains('invalid')) validateField(field);
  });
});

form.addEventListener('submit', event => {
  event.preventDefault();

  const fields = [...form.querySelectorAll('input, textarea')];
  const isValid = fields.every(validateField);

  if (!isValid) {
    status.textContent = 'Please check the highlighted fields.';
    return;
  }

  const submitButton = form.querySelector('.form-submit');
  submitButton.disabled = true;
  submitButton.innerHTML = 'Sending... <i class="fa-solid fa-spinner fa-spin"></i>';

  window.setTimeout(() => {
    status.textContent = 'Thanks! Your message is ready to be sent.';
    submitButton.disabled = false;
    submitButton.innerHTML = 'Send message <i class="fa-solid fa-paper-plane"></i>';
    form.reset();
  }, 700);
});

document.querySelector('#year').textContent = new Date().getFullYear();
