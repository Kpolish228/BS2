const STORAGE_KEYS = {
  theme: 'barberTheme',
  lang: 'barberLang'
};

const translations = {
  en: {
    navServices: 'Services',
    navBarbers: 'Barbers',
    navPortfolio: 'Portfolio',
    navReviews: 'Reviews',
    navBooking: 'Booking',
    navContact: 'Contact',
    themeLabel: 'Theme',
    controlsLabel: 'Controls',
    heroEyebrow: 'Market-Leading Grooming House',
    heroTitle: 'Precision Haircraft For The Modern Gentleman',
    heroText: 'Editorial-grade cuts, ritual shaves, and signature styling delivered by award-winning barbers.',
    heroCtaPrimary: 'Book Appointment',
    heroCtaSecondary: 'View Portfolio',
    servicesEyebrow: 'Price List',
    servicesTitle: 'Services',
    service1Title: 'Classic Cut',
    service1Text: 'Tailored scissor and clipper blend with precision finishing.',
    service2Title: 'Ritual Shave',
    service2Text: 'Hot towel prep, straight razor shave, and skin-soothing treatment.',
    service3Title: 'Beard Sculpture',
    service3Text: 'Contouring, shaping, and nourishing oil finish.',
    service4Title: 'Executive Package',
    service4Text: 'Cut, beard refinement, wash, and premium styling consult.',
    barbersEyebrow: 'Our Team',
    barbersTitle: 'Master Barbers',
    barber1: 'Fade specialist and beard architecture expert.',
    barber2: 'Editorial styling and classic gentleman cuts.',
    barber3: 'Texture work, razor detailing, and scalp care.',
    portfolioEyebrow: 'Recent Work',
    portfolioTitle: 'Portfolio',
    reviewsEyebrow: 'Client Voice',
    reviewsTitle: 'Reviews',
    reviewsLoading: 'Loading reviews...',
    reviewsFallback: 'Live reviews unavailable, showing curated feedback.',
    reviewsLive: 'Live Google reviews loaded.',
    bookingEyebrow: 'Reservation',
    bookingTitle: 'Book Your Session',
    bookingText: 'Reserve a chair in less than one minute. Choose quick booking for a callback confirmation.',
    labelName: 'Name *',
    labelPhone: 'Phone *',
    labelQuick: 'Quick booking (disable detailed fields)',
    detailsLegend: 'Detailed Preferences',
    labelService: 'Service',
    optionService: 'Select service',
    labelBarber: 'Barber',
    optionBarber: 'No preference',
    labelDate: 'Date & time',
    labelNotes: 'Notes',
    labelConsent: 'I consent to personal data processing *',
    bookingSubmit: 'Send Booking Request',
    phName: 'Your name',
    phPhone: '+1 (555) 123-45-67',
    phNotes: 'Style preferences, allergies, requests',
    bookingErrorName: 'Please enter your name.',
    bookingErrorPhone: 'Please enter a valid phone number.',
    bookingErrorConsent: 'You must agree to personal data processing.',
    bookingErrorNetwork: 'Could not send request. Please try again.',
    bookingSuccess: 'Booking request sent successfully.',
    contactEyebrow: 'Visit Us',
    contactTitle: 'Contact',
    contactAddressTitle: 'Address',
    contactAddress: '14 Regent Arcade, Budapest',
    contactPhoneTitle: 'Phone',
    contactHoursTitle: 'Working Hours',
    contactHours: 'Mon-Sat 10:00-21:00',
    footerRights: 'All rights reserved.',
    mobileCta: 'Book Now'
  },
  ru: {
    navServices: 'Услуги',
    navBarbers: 'Барберы',
    navPortfolio: 'Портфолио',
    navReviews: 'Отзывы',
    navBooking: 'Запись',
    navContact: 'Контакты',
    themeLabel: 'Тема',
    controlsLabel: 'Управление',
    heroEyebrow: 'Премиальный дом барберинга',
    heroTitle: 'Точная мужская стрижка нового уровня',
    heroText: 'Редакционное качество стрижек, ритуальные бритья и фирменный стайлинг от мастеров.',
    heroCtaPrimary: 'Записаться',
    heroCtaSecondary: 'Смотреть работы',
    servicesEyebrow: 'Прайс',
    servicesTitle: 'Услуги',
    service1Title: 'Классическая стрижка',
    service1Text: 'Индивидуальная техника ножниц и машинки с точной финальной формой.',
    service2Title: 'Ритуальное бритье',
    service2Text: 'Горячее полотенце, опасная бритва и уход после бритья.',
    service3Title: 'Скульптура бороды',
    service3Text: 'Контур, форма и финиш с питательным маслом.',
    service4Title: 'Executive пакет',
    service4Text: 'Стрижка, уход за бородой, мытье головы и консультация по стилю.',
    barbersEyebrow: 'Наша команда',
    barbersTitle: 'Мастера',
    barber1: 'Специалист по фейдам и архитектуре бороды.',
    barber2: 'Редакционный стайлинг и классические мужские формы.',
    barber3: 'Текстурные стрижки, работа бритвой и уход за кожей головы.',
    portfolioEyebrow: 'Свежие работы',
    portfolioTitle: 'Портфолио',
    reviewsEyebrow: 'Голос клиентов',
    reviewsTitle: 'Отзывы',
    reviewsLoading: 'Загружаем отзывы...',
    reviewsFallback: 'Онлайн-отзывы недоступны, показываем отобранные мнения.',
    reviewsLive: 'Отзывы Google успешно загружены.',
    bookingEyebrow: 'Бронирование',
    bookingTitle: 'Запишитесь на сеанс',
    bookingText: 'Бронирование меньше чем за минуту. Быстрый режим оставляет только главное.',
    labelName: 'Имя *',
    labelPhone: 'Телефон *',
    labelQuick: 'Быстрая запись (отключить детальные поля)',
    detailsLegend: 'Детальные предпочтения',
    labelService: 'Услуга',
    optionService: 'Выберите услугу',
    labelBarber: 'Барбер',
    optionBarber: 'Без предпочтений',
    labelDate: 'Дата и время',
    labelNotes: 'Комментарий',
    labelConsent: 'Согласен на обработку персональных данных *',
    bookingSubmit: 'Отправить заявку',
    phName: 'Ваше имя',
    phPhone: '+7 (999) 123-45-67',
    phNotes: 'Пожелания по стилю, аллергии, запросы',
    bookingErrorName: 'Пожалуйста, укажите имя.',
    bookingErrorPhone: 'Введите корректный номер телефона.',
    bookingErrorConsent: 'Необходимо согласие на обработку данных.',
    bookingErrorNetwork: 'Не удалось отправить заявку. Попробуйте позже.',
    bookingSuccess: 'Заявка успешно отправлена.',
    contactEyebrow: 'Как нас найти',
    contactTitle: 'Контакты',
    contactAddressTitle: 'Адрес',
    contactAddress: 'Regent Arcade 14, Будапешт',
    contactPhoneTitle: 'Телефон',
    contactHoursTitle: 'Часы работы',
    contactHours: 'Пн-Сб 10:00-21:00',
    footerRights: 'Все права защищены.',
    mobileCta: 'Записаться'
  },
  hu: {
    navServices: 'Szolgaltatasok',
    navBarbers: 'Borbélyok',
    navPortfolio: 'Portfolio',
    navReviews: 'Velemenyek',
    navBooking: 'Foglalas',
    navContact: 'Kapcsolat',
    themeLabel: 'Tema',
    controlsLabel: 'Vezerlok',
    heroEyebrow: 'Piacvezeto barbershop haz',
    heroTitle: 'Preciz hajvagas a modern uriembernek',
    heroText: 'Editorial minosegu vagasok, ritualis borotvalas es karakteres styling mesterborbelyoktol.',
    heroCtaPrimary: 'Idopont foglalas',
    heroCtaSecondary: 'Portfolio megnezese',
    servicesEyebrow: 'Arlista',
    servicesTitle: 'Szolgaltatasok',
    service1Title: 'Klasszikus hajvagas',
    service1Text: 'Szemelyre szabott ollos es gepes technika preciz befejezessel.',
    service2Title: 'Ritualis borotvalas',
    service2Text: 'Forro torolkozo, beretvas borotvalas es nyugtato utokezeles.',
    service3Title: 'Szakall szobraszat',
    service3Text: 'Kontur, forma es taplalo olajos finish.',
    service4Title: 'Executive csomag',
    service4Text: 'Hajvagas, szakallformazas, hajmosas es premium styling konzultacio.',
    barbersEyebrow: 'Csapatunk',
    barbersTitle: 'Mesterborbelyok',
    barber1: 'Fade specialista es szakallforma szakerto.',
    barber2: 'Editorial styling es klasszikus uriember fazonok.',
    barber3: 'Texturalt vagasok, beretvas reszletek es fejbor apolas.',
    portfolioEyebrow: 'Friss munkak',
    portfolioTitle: 'Portfolio',
    reviewsEyebrow: 'Vendegvelemenyek',
    reviewsTitle: 'Velemenyek',
    reviewsLoading: 'Velemenyek betoltese...',
    reviewsFallback: 'Az elo velemenyek nem erhetoek el, valogatott visszajelzeseket mutatunk.',
    reviewsLive: 'Google velemenyek sikeresen betoltve.',
    bookingEyebrow: 'Foglalas',
    bookingTitle: 'Foglalj idopontot',
    bookingText: 'Foglalj szeket egy perc alatt. Gyors modban csak a lenyeg marad.',
    labelName: 'Nev *',
    labelPhone: 'Telefon *',
    labelQuick: 'Gyors foglalas (reszletes mezok kikapcsolasa)',
    detailsLegend: 'Reszletes preferenciak',
    labelService: 'Szolgaltatas',
    optionService: 'Valassz szolgaltatast',
    labelBarber: 'Borbely',
    optionBarber: 'Nincs preferencia',
    labelDate: 'Datum es ido',
    labelNotes: 'Megjegyzes',
    labelConsent: 'Hozzajarulok a szemelyes adatok kezeleshez *',
    bookingSubmit: 'Foglalas kuldese',
    phName: 'Neved',
    phPhone: '+36 (30) 123-45-67',
    phNotes: 'Stilus kivansagok, allergia, extra kerese',
    bookingErrorName: 'Kerdjuk add meg a neved.',
    bookingErrorPhone: 'Adj meg ervenyes telefonszamot.',
    bookingErrorConsent: 'A hozzajarulas kotelezo.',
    bookingErrorNetwork: 'A kuldes sikertelen. Probald ujra kesobb.',
    bookingSuccess: 'A foglalasi kerest sikeresen elkuldtuk.',
    contactEyebrow: 'Latogass meg',
    contactTitle: 'Kapcsolat',
    contactAddressTitle: 'Cim',
    contactAddress: 'Regent Arcade 14, Budapest',
    contactPhoneTitle: 'Telefon',
    contactHoursTitle: 'Nyitvatartas',
    contactHours: 'Hetfo-Szombat 10:00-21:00',
    footerRights: 'Minden jog fenntartva.',
    mobileCta: 'Foglalok'
  }
};

const fallbackReviews = [
  {
    author: 'Daniel F.',
    rating: 5,
    text: 'Best fade in town. Attention to detail is unreal.',
    relative_time_description: '2 weeks ago'
  },
  {
    author: 'Milan R.',
    rating: 5,
    text: 'Premium atmosphere and very precise beard work.',
    relative_time_description: '1 month ago'
  },
  {
    author: 'Oliver N.',
    rating: 4,
    text: 'Quick booking process and excellent styling advice.',
    relative_time_description: '1 month ago'
  }
];

const refs = {
  root: document.documentElement,
  menuToggle: document.getElementById('menuToggle'),
  nav: document.getElementById('primaryNav'),
  controlsDropdown: document.getElementById('controlsDropdown'),
  controlsToggle: document.getElementById('controlsToggle'),
  controlsMenu: document.getElementById('controlsMenu'),
  langSwitches: document.querySelectorAll('.lang-switch'),
  themeToggles: document.querySelectorAll('.theme-toggle'),
  heroParallax: document.querySelector('.hero-parallax'),
  galleryItems: document.querySelectorAll('.portfolio-item'),
  lightbox: document.getElementById('lightbox'),
  lightboxClose: document.getElementById('lightboxClose'),
  lightboxImage: document.getElementById('lightboxImage'),
  lightboxCaption: document.getElementById('lightboxCaption'),
  reviewsList: document.getElementById('reviewsList'),
  reviewsStatus: document.getElementById('reviewsStatus'),
  bookingForm: document.getElementById('bookingForm'),
  bookingSubmitBtn: document.getElementById('bookingSubmitBtn'),
  bookingMessage: document.getElementById('bookingMessage'),
  phoneInput: document.getElementById('phone'),
  quickMode: document.getElementById('quickMode'),
  detailedFields: document.getElementById('detailedFields'),
  year: document.getElementById('year')
};

let currentLang = 'en';
let currentLightboxTrigger = null;
let quickModeBound = false;
const controlsCollapseMedia = window.matchMedia('(min-width: 1221px)');

function getText(key) {
  return translations[currentLang][key] || translations.en[key] || key;
}

function applyTranslations(lang) {
  currentLang = translations[lang] ? lang : 'en';
  refs.root.setAttribute('lang', currentLang);

  document.querySelectorAll('[data-i18n]').forEach((node) => {
    const key = node.dataset.i18n;
    node.textContent = getText(key);
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((node) => {
    const key = node.dataset.i18nPlaceholder;
    node.placeholder = getText(key);
  });

  localStorage.setItem(STORAGE_KEYS.lang, currentLang);
}

function updateLanguageSwitchUi(lang) {
  refs.langSwitches.forEach((switchElement) => {
    const chips = Array.from(switchElement.querySelectorAll('.lang-chip'));
    const activeIndex = Math.max(0, chips.findIndex((chip) => chip.dataset.lang === lang));
    switchElement.style.setProperty('--lang-index', String(activeIndex));

    chips.forEach((chip) => {
      const isActive = chip.dataset.lang === lang;
      chip.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });
  });
}

function initializeLanguage() {
  const savedLang = localStorage.getItem(STORAGE_KEYS.lang);
  const lang = translations[savedLang] ? savedLang : 'en';
  applyTranslations(lang);
  updateLanguageSwitchUi(lang);

  refs.langSwitches.forEach((switchElement) => {
    switchElement.addEventListener('click', (event) => {
      const chip = event.target.closest('.lang-chip');
      if (!chip) {
        return;
      }

      const nextLang = chip.dataset.lang;
      applyTranslations(nextLang);
      updateLanguageSwitchUi(nextLang);
    });
  });
}

function applyTheme(theme) {
  refs.root.dataset.theme = theme;
  refs.themeToggles.forEach((toggle) => {
    toggle.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
  });
  localStorage.setItem(STORAGE_KEYS.theme, theme);
}

function initializeTheme() {
  const storedTheme = localStorage.getItem(STORAGE_KEYS.theme);
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const nextTheme = storedTheme || (prefersDark ? 'dark' : 'light');
  applyTheme(nextTheme);

  refs.themeToggles.forEach((toggle) => {
    toggle.addEventListener('click', () => {
      const activeTheme = refs.root.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme(activeTheme);
    });
  });
}

function setMenuState(open) {
  document.body.classList.toggle('nav-open', open);
  refs.menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  if (open) {
    setControlsMenuState(false);
  }
}

function setControlsMenuState(open) {
  if (!refs.controlsToggle) {
    return;
  }

  document.body.classList.toggle('controls-open', open);
  refs.controlsToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
}

function getPageZoomFactor() {
  const viewportScale = window.visualViewport?.scale || 1;
  const widthScale = window.visualViewport && window.innerWidth
    ? window.innerWidth / window.visualViewport.width
    : 1;

  return Math.max(viewportScale, widthScale, 1);
}

function evaluateControlsCollapse() {
  const isDesktopLayout = controlsCollapseMedia.matches;
  const shouldCollapse = isDesktopLayout && getPageZoomFactor() > 1.1;
  document.body.classList.toggle('zoom-controls-collapsed', shouldCollapse);

  if (!shouldCollapse) {
    setMenuState(false);
    setControlsMenuState(false);
  }
}

function initializeControlsDropdown() {
  if (!refs.controlsToggle || !refs.controlsMenu || !refs.controlsDropdown) {
    return;
  }

  refs.controlsToggle.addEventListener('click', (event) => {
    event.stopPropagation();
    const shouldOpen = !document.body.classList.contains('controls-open');
    setControlsMenuState(shouldOpen);
  });

  refs.controlsMenu.addEventListener('click', (event) => {
    event.stopPropagation();
  });

  document.addEventListener('click', () => {
    setControlsMenuState(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && document.body.classList.contains('controls-open')) {
      setControlsMenuState(false);
    }
  });
}

function initializeControlsCollapse() {
  initializeControlsDropdown();
  evaluateControlsCollapse();

  window.addEventListener('resize', evaluateControlsCollapse);
  window.visualViewport?.addEventListener('resize', evaluateControlsCollapse);
  controlsCollapseMedia.addEventListener('change', evaluateControlsCollapse);
}

function initializeMenu() {
  refs.menuToggle.addEventListener('click', () => {
    const shouldOpen = !document.body.classList.contains('nav-open');
    setMenuState(shouldOpen);
  });

  document.querySelectorAll('.nav a').forEach((link) => {
    link.addEventListener('click', () => setMenuState(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && document.body.classList.contains('nav-open')) {
      setMenuState(false);
    }
  });
}

function initializeSmoothAnchors() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const id = anchor.getAttribute('href');
      if (!id || id === '#') {
        return;
      }
      const target = document.querySelector(id);
      if (!target) {
        return;
      }
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

function initializeParallax() {
  if (!refs.heroParallax) {
    return;
  }

  const update = () => {
    const offset = window.scrollY * 0.18;
    refs.heroParallax.style.transform = `translate3d(0, ${offset}px, 0) scale(1.12)`;
  };

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) {
      return;
    }
    ticking = true;
    window.requestAnimationFrame(() => {
      update();
      ticking = false;
    });
  });
}

function openLightbox(sourceButton) {
  const imageSource = sourceButton.dataset.full;
  const caption = sourceButton.dataset.caption || '';
  const thumbImage = sourceButton.querySelector('img');

  refs.lightboxImage.src = imageSource;
  refs.lightboxImage.alt = thumbImage ? thumbImage.alt : caption;
  refs.lightboxCaption.textContent = caption;
  refs.lightbox.classList.add('is-open');
  refs.lightbox.setAttribute('aria-hidden', 'false');
  currentLightboxTrigger = sourceButton;
  refs.lightboxClose.focus();
}

function closeLightbox() {
  refs.lightbox.classList.remove('is-open');
  refs.lightbox.setAttribute('aria-hidden', 'true');
  refs.lightboxImage.src = '';
  if (currentLightboxTrigger) {
    currentLightboxTrigger.focus();
    currentLightboxTrigger = null;
  }
}

function initializeLightbox() {
  refs.galleryItems.forEach((item) => {
    item.addEventListener('click', () => openLightbox(item));
  });

  refs.lightboxClose.addEventListener('click', closeLightbox);

  refs.lightbox.addEventListener('click', (event) => {
    if (event.target === refs.lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && refs.lightbox.classList.contains('is-open')) {
      closeLightbox();
    }
  });
}

function renderReviews(items) {
  refs.reviewsList.innerHTML = '';

  items.slice(0, 6).forEach((review) => {
    const card = document.createElement('article');
    card.className = 'review-card reveal in-view';

    const rating = Number(review.rating) || 5;
    const stars = '★★★★★'.slice(0, rating) + '☆☆☆☆☆'.slice(0, 5 - rating);

    card.innerHTML = `
      <h3>${review.author || review.author_name || 'Guest'}</h3>
      <p>${review.text || ''}</p>
      <div class="review-meta">
        <span aria-label="${rating} out of 5">${stars}</span>
        <span>${review.relative_time_description || ''}</span>
      </div>
    `;

    refs.reviewsList.appendChild(card);
  });
}

async function loadGoogleReviews() {
  const key = window.GOOGLE_PLACES_API_KEY;
  const placeId = window.GOOGLE_PLACE_ID;

  if (!key || !placeId) {
    throw new Error('Missing credentials');
  }

  const endpoint = `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}?fields=displayName,reviews&key=${encodeURIComponent(key)}`;
  const response = await fetch(endpoint, {
    headers: {
      'X-Goog-FieldMask': 'reviews'
    }
  });

  if (!response.ok) {
    throw new Error('Google reviews request failed');
  }

  const payload = await response.json();
  const reviews = Array.isArray(payload.reviews)
    ? payload.reviews.map((item) => ({
        author: item.authorAttribution?.displayName,
        rating: item.rating,
        text: item.originalText?.text || item.text?.text,
        relative_time_description: item.relativePublishTimeDescription || ''
      }))
    : [];

  if (!reviews.length) {
    throw new Error('No reviews available');
  }

  return reviews;
}

async function initializeReviews() {
  try {
    const liveReviews = await loadGoogleReviews();
    renderReviews(liveReviews);
    refs.reviewsStatus.textContent = getText('reviewsLive');
  } catch (error) {
    renderReviews(fallbackReviews);
    refs.reviewsStatus.textContent = getText('reviewsFallback');
  }
}

function formatPhone(value) {
  const digits = value.replace(/\D/g, '').slice(0, 11);
  if (!digits) {
    return '';
  }

  const country = digits[0];
  const part1 = digits.slice(1, 4);
  const part2 = digits.slice(4, 7);
  const part3 = digits.slice(7, 9);
  const part4 = digits.slice(9, 11);

  let masked = `+${country}`;
  if (part1) {
    masked += ` (${part1}`;
  }
  if (part1.length === 3) {
    masked += ')';
  }
  if (part2) {
    masked += ` ${part2}`;
  }
  if (part3) {
    masked += `-${part3}`;
  }
  if (part4) {
    masked += `-${part4}`;
  }

  return masked;
}

function initializePhoneMask() {
  refs.phoneInput.addEventListener('input', (event) => {
    event.target.value = formatPhone(event.target.value);
  });
}

function setDetailedFieldsDisabled(disabled) {
  refs.detailedFields.classList.toggle('is-disabled', disabled);
  refs.detailedFields.setAttribute('aria-disabled', disabled ? 'true' : 'false');

  refs.detailedFields
    .querySelectorAll('select, input, textarea')
    .forEach((field) => {
      field.disabled = disabled;
    });
}

function initializeQuickMode() {
  const apply = () => setDetailedFieldsDisabled(refs.quickMode.checked);
  if (!quickModeBound) {
    refs.quickMode.addEventListener('change', apply);
    quickModeBound = true;
  }
  apply();
}

function setBookingMessage(type, text) {
  refs.bookingMessage.className = `booking-message ${type}`;
  refs.bookingMessage.textContent = text;
}

function updateBookingSubmitState() {
  const consentChecked = refs.bookingForm.elements.consent.checked;
  refs.bookingSubmitBtn.disabled = !consentChecked;
}

function validateBooking() {
  const name = refs.bookingForm.elements.name.value.trim();
  const phoneDigits = refs.bookingForm.elements.phone.value.replace(/\D/g, '');
  const consentChecked = refs.bookingForm.elements.consent.checked;

  if (!name) {
    return { ok: false, message: getText('bookingErrorName') };
  }

  if (phoneDigits.length < 10) {
    return { ok: false, message: getText('bookingErrorPhone') };
  }

  if (!consentChecked) {
    return { ok: false, message: getText('bookingErrorConsent') };
  }

  return { ok: true, message: '' };
}

async function initializeBookingForm() {
  refs.bookingForm.elements.consent.addEventListener('change', updateBookingSubmitState);
  updateBookingSubmitState();

  refs.bookingForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    setBookingMessage('', '');

    const validation = validateBooking();
    if (!validation.ok) {
      setBookingMessage('error', validation.message);
      return;
    }

    const formData = new FormData(refs.bookingForm);
    formData.set('form-name', refs.bookingForm.getAttribute('name') || 'booking');
    const encoded = new URLSearchParams();

    formData.forEach((value, key) => {
      encoded.append(key, String(value));
    });

    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8'
        },
        body: encoded.toString()
      });

      if (!response.ok) {
        throw new Error('Form submit failed');
      }

      refs.bookingForm.reset();
      initializeQuickMode();
      updateBookingSubmitState();
      setBookingMessage('success', getText('bookingSuccess'));
    } catch (error) {
      setBookingMessage('error', getText('bookingErrorNetwork'));
    }
  });
}

function initializeRevealOnScroll() {
  const revealItems = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.2,
    rootMargin: '0px 0px -40px 0px'
  });

  revealItems.forEach((item) => observer.observe(item));
}

function initializeYear() {
  refs.year.textContent = String(new Date().getFullYear());
}

async function initialize() {
  initializeLanguage();
  initializeTheme();
  initializeMenu();
  initializeControlsCollapse();
  initializeSmoothAnchors();
  initializeParallax();
  initializeLightbox();
  initializePhoneMask();
  initializeQuickMode();
  await initializeBookingForm();
  initializeRevealOnScroll();
  initializeYear();
  await initializeReviews();
}

initialize();
