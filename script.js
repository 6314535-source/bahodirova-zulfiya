// Minimal, izohlangan vanilla JS
document.addEventListener('DOMContentLoaded', () => {
  /* Smooth scroll va nav active */
  const navLinks = document.querySelectorAll('nav a');
  navLinks.forEach(link => {
    link.addEventListener('click', e => {
      if (link.hash) {
        e.preventDefault();
        document.querySelector(link.hash)?.scrollIntoView({ behavior: 'smooth' });
        closeMobileNav();
      }
    });
  });

  /* Mobil menyu */
  const nav = document.querySelector('.nav');
  const toggle = document.querySelector('.nav-toggle');
  const closeMobileNav = () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  };
  toggle?.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  /* Portfolio modal ma'lumotlari */
  const projects = {
    1: {
      title: 'Brend identikasi',
      description: 'Minimal logotip, rang palitrasi va qo‘llanma. Mijoz uchun to‘liq brend paketi.',
      image: 'assets/project1.jpg',
      tags: ['Branding', 'Illustrator', 'Guidelines'],
      link: '#'
    },
    2: {
      title: 'Mobil UI dizayn',
      description: 'Fintech ilovasi uchun Figma dizayn, komponentlar va design system.',
      image: 'assets/project2.jpg',
      tags: ['UI', 'Figma', 'Design System'],
      link: '#'
    },
    3: {
      title: 'Social media pack',
      description: 'Instagram uchun kontent seti: post, story va highlight coverlar.',
      image: 'assets/project3.jpg',
      tags: ['Social', 'Canva', 'Content'],
      link: '#'
    }
  };

  /* Modal elementlari */
  const modal = document.querySelector('.modal');
  const modalImg = document.querySelector('.modal-image');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.querySelector('.modal-description');
  const modalTags = document.querySelector('.modal-tags');
  const modalLink = document.querySelector('.modal-link');
  const modalClose = document.querySelector('.modal-close');

  const openModal = id => {
    const data = projects[id];
    if (!data || !modal) return;
    modalImg.src = data.image;
    modalImg.alt = `${data.title} rasmi`;
    modalTitle.textContent = data.title;
    modalDesc.textContent = data.description;
    modalTags.innerHTML = data.tags.map(t => `<span>${t}</span>`).join('');
    modalLink.href = data.link;
    modal.hidden = false;
  };

  const closeModal = () => {
    if (!modal) return;
    modal.hidden = true;
  };

  document.querySelectorAll('.card.project .link-btn').forEach(btn => {
    btn.addEventListener('click', () => openModal(btn.dataset.project));
  });

  modalClose?.addEventListener('click', closeModal);
  modal?.addEventListener('click', e => {
    if (e.target === modal) closeModal();
  });

  /* Forma validatsiya va Telegramga yuborish */
  const form = document.querySelector('.contact-form');
  const statusEl = document.querySelector('.form-status');
  const TELEGRAM_TOKEN = '8286446803:AAE-m_H5trC5v5Gaf0xetDZyqU6EP699EIE';
  const TELEGRAM_CHAT_ID = '7359523976';

  const validators = {
    name: value => value.trim().length >= 2 ? '' : 'Ism kamida 2 ta belgidan iborat bo‘lsin.',
    email: value => /\S+@\S+\.\S+/.test(value) ? '' : 'Email formatini tekshiring.',
    message: value => value.trim().length >= 10 ? '' : 'Xabar kamida 10 ta belgi bo‘lsin.'
  };

  const showError = (input, message) => {
    const group = input.closest('.form-group');
    const errorEl = group?.querySelector('.error-message');
    input.classList.toggle('error', Boolean(message));
    if (errorEl) errorEl.textContent = message || '';
  };

  const validateField = input => {
    const rule = validators[input.name];
    if (!rule) return '';
    const error = rule(input.value);
    showError(input, error);
    return error;
  };

  form?.querySelectorAll('input, textarea').forEach(input => {
    input.addEventListener('blur', () => validateField(input));
  });

  form?.addEventListener('submit', async e => {
    e.preventDefault();
    if (!form) return;
    statusEl.textContent = '';

    const inputs = Array.from(form.querySelectorAll('input, textarea'));
    const errors = inputs.map(validateField).filter(Boolean);
    if (errors.length) {
      statusEl.textContent = 'Iltimos, qizil maydonlarni to‘ldiring.';
      return;
    }

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    const text = `Yangi xabar (portfolio sayt):%0AIsm: ${encodeURIComponent(name)}%0AEmail: ${encodeURIComponent(email)}%0AXabar: ${encodeURIComponent(message)}`;

    statusEl.textContent = 'Yuborilmoqda...';

    try {
      const res = await fetch(`https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: `chat_id=${TELEGRAM_CHAT_ID}&text=${text}&parse_mode=HTML`
      });

      if (!res.ok) throw new Error('Yuborishda xatolik');

      statusEl.textContent = 'Xabaringiz yuborildi! Tez orada javob beraman.';
      form.reset();
    } catch (err) {
      statusEl.textContent = 'Uzr, yuborishda muammo. Keyinroq urinib ko‘ring.';
    }
  });
});


