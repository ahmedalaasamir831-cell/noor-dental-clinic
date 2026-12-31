/* ==========================================================================
   Noor Dental Clinic — UI behaviour
   - Arabic is the source language in the markup; English comes from the
     dictionary below, and the Arabic strings are captured on load.
   ========================================================================== */
(function () {
  'use strict';

  var EN = {
    'a11y.skip': 'Skip to content',
    'topbar.address': 'Riyadh, Al Yasmin',
    'topbar.hours': 'Sat – Thu · 10am – 10pm',
    'brand.name': 'Noor',
    'brand.tag': 'Dental Clinic',
    'nav.services': 'Services',
    'nav.about': 'About',
    'nav.doctors': 'Doctors',
    'nav.reviews': 'Reviews',
    'nav.faq': 'FAQ',
    'nav.contact': 'Contact',
    'cta.book': 'Book a visit',
    'cta.bookNow': 'Book your visit',
    'cta.whatsapp': 'Chat on WhatsApp',
    'hero.eyebrow': '<span class="dot"></span> Specialist dental clinic in Riyadh',
    'hero.title': 'A smile you trust<br><span class="hl">done calmly</span>',
    'hero.lead': 'Implants, clear aligners and cosmetic dentistry, with modern equipment and a team that explains every step before it starts. No pressure, no rushed decisions.',
    'hero.trustRating': 'Google rating · 412 reviews',
    'hero.trustPatients': 'patients since 2013',
    'hero.trustYears': 'years of practice',
    'hero.badge': 'Licensed by the Ministry of Health',
    'hero.card1': '412 reviews on Google',
    'hero.card2label': 'Next available slot',
    'hero.card2value': 'Today · 6:30 pm',
    'strip.1': 'Hospital-grade sterilisation',
    'strip.2': '3D imaging on site',
    'strip.3': 'Approved medical insurance',
    'strip.4': 'Evening slots, no waiting',
    'services.eyebrow': '<span class="dot"></span> Our services',
    'services.title': 'Everything your teeth need in one place',
    'services.lead': 'We start with a diagnosis and a clear explanation, then show you the options and their prices before any treatment.',
    'svc.1.t': 'Dental implants',
    'svc.1.d': 'Same-day implants planned in 3D before surgery.',
    'svc.1.c': '60-minute session',
    'svc.2.t': 'Clear aligners',
    'svc.2.d': 'Invisible braces with a digital plan you see before you start.',
    'svc.2.c': 'Review every 6 weeks',
    'svc.3.t': 'Laser whitening',
    'svc.3.d': 'Safe whitening with visible results in one session, no sensitivity.',
    'svc.3.c': '45-minute session',
    'svc.4.t': 'Cosmetic fillings',
    'svc.4.d': 'Tooth-coloured fillings that keep the tooth’s shape and function.',
    'svc.4.c': '30–45 minutes',
    'svc.5.t': 'Root canal',
    'svc.5.d': 'Painless root canal treatment with a microscope and modern materials.',
    'svc.5.c': 'One to two sessions',
    'svc.6.t': 'Children’s dentistry',
    'svc.6.d': 'A calm first visit for kids, with a short meet-and-greet before treatment.',
    'svc.6.c': '30-minute session',
    'about.eyebrow': '<span class="dot"></span> About the clinic',
    'about.title': 'Treatment starts with you understanding it',
    'about.lead': 'At Noor we explain the diagnosis in plain language and show you the options, the timeline and the cost before we begin. You leave the consultation knowing exactly what happens and why.',
    'about.b1': 'A written treatment plan before anything starts',
    'about.b2': 'Hospital-grade sterilisation for every instrument',
    'about.b3': 'Appointment reminders on WhatsApp',
    'about.b4': '0% instalments over 3 and 6 months',
    'about.cta': 'Book your first consultation',
    'about.s1': 'patient satisfaction after treatment',
    'about.s2': 'average reply time to booking requests',
    'about.s3': 'specialties under one roof',
    'about.s4': 'waiting without notice',
    'docs.eyebrow': '<span class="dot"></span> Our team',
    'docs.title': 'Doctors you know by name before you walk in',
    'docs.lead': 'One doctor follows each case from the first consultation to the last review.',
    'doc.1.n': 'Dr. Sara Alotaibi',
    'doc.1.r': 'Orthodontist',
    'doc.1.m': '14 years · clear aligner fellowship',
    'doc.2.n': 'Dr. Khalid Alharbi',
    'doc.2.r': 'Implant consultant',
    'doc.2.m': '11 years · same-day implants',
    'doc.3.n': 'Dr. Noura Alqahtani',
    'doc.3.r': 'Cosmetic dentist',
    'doc.3.m': '9 years · whitening and cosmetic fillings',
    'rev.eyebrow': '<span class="dot"></span> Patient reviews',
    'rev.title': 'Real visits, in their words',
    'rev.1.q': 'First time I left a dental clinic understanding every step. They explained the plan and the cost before we started, and I felt no pain.',
    'rev.1.i': 'S',
    'rev.1.n': 'Sara M.',
    'rev.1.r': 'Clear aligners',
    'rev.2.q': 'Appointments run on time and I never waited more than five minutes. Two implants, and the follow-up was organised every week.',
    'rev.2.i': 'A',
    'rev.2.n': 'Abdullah A.',
    'rev.2.r': 'Dental implants',
    'rev.3.q': 'I came with my daughter, who was scared of dentists. They let her meet the clinic first with no treatment at all. She left laughing.',
    'rev.3.i': 'N',
    'rev.3.n': 'Noura F.',
    'rev.3.r': 'Children’s dentistry',
    'contact.eyebrow': '<span class="dot"></span> Book a visit',
    'contact.title': 'Pick a time that suits you, we will confirm it',
    'contact.lead': 'Send the request and we will get back to you during working hours to lock the appointment. Nothing to pay before the consultation.',
    'contact.phoneL': 'Call',
    'contact.waL': 'WhatsApp',
    'contact.addrL': 'Address',
    'contact.addr': 'Prince Mohammed bin Salman Rd, Al Yasmin, Riyadh',
    'contact.hoursL': 'Working hours',
    'contact.hours1': 'Sat – Thu 10am – 10pm',
    'contact.hours2': 'Fri 4pm – 10pm',
    'form.name': 'Full name',
    'form.namePh': 'e.g. Noura Alotaibi',
    'form.phone': 'Mobile number',
    'form.service': 'Service',
    'form.servicePh': 'Choose a service',
    'form.serviceOther': 'General consultation',
    'form.date': 'Preferred date',
    'form.notes': 'Notes',
    'form.optional': '(optional)',
    'form.notesPh': 'Anything that helps us prepare: a preferred time, previous treatment, or a question.',
    'form.consent': 'I agree to be contacted on WhatsApp or by phone to confirm the appointment.',
    'form.submit': 'Send request',
    'form.note': 'Your details are used only to confirm the appointment.',
    'form.successT': 'Request received',
    'form.successD': 'We will contact you during working hours to confirm the appointment. You can also call us on the number above.',
    'form.err.name': 'Enter your full name',
    'form.err.phone': 'Enter a valid mobile number',
    'form.err.service': 'Choose a service',
    'form.err.date': 'Choose a date from today onwards',
    'faq.eyebrow': '<span class="dot"></span> FAQ',
    'faq.title': 'Before you book',
    'faq.1.q': 'Is the first consultation paid?',
    'faq.1.a': 'The first consultation and diagnosis are free when you book any treatment. It includes an exam, initial imaging and a written treatment plan.',
    'faq.2.q': 'Do you accept medical insurance?',
    'faq.2.a': 'We work with the major insurers in the Kingdom. Send us your insurer’s name on WhatsApp and we will confirm your cover before the appointment.',
    'faq.3.q': 'How long does clear aligner treatment take?',
    'faq.3.a': 'Usually 6 to 14 months depending on the case. After the digital scan you see the movement plan and the expected result before you start.',
    'faq.4.q': 'Do you offer instalments?',
    'faq.4.a': 'Yes, 0% instalments over 3 or 6 months for treatment plans above SAR 1,500.',
    'footer.line': 'A specialist dental clinic in Riyadh. Implants, orthodontics and cosmetic dentistry, with a clear plan before any treatment.',
    'footer.navT': 'Quick links',
    'footer.contactT': 'Contact us',
    'footer.rights': 'Noor Dental Clinic. All rights reserved.'
  };

  var EN_TITLE = 'Noor Dental Clinic | Riyadh';
  var EN_DESC = 'A specialist dental clinic in Riyadh: implants, clear aligners, cosmetic dentistry and root canal treatment, with a clear plan before any procedure.';

  var html = document.documentElement;
  var AR = {};          // Arabic strings captured from the markup
  var AR_PH = {};       // Arabic placeholders
  var nodes = document.querySelectorAll('[data-i18n]');
  var phNodes = document.querySelectorAll('[data-i18n-ph]');
  var arTitle = document.title;
  var arDesc = (document.querySelector('meta[name="description"]') || {}).content || '';
  var current = 'ar';

  nodes.forEach(function (el) { AR[el.getAttribute('data-i18n')] = el.innerHTML; });
  phNodes.forEach(function (el) { AR_PH[el.getAttribute('data-i18n-ph')] = el.getAttribute('placeholder'); });

  function applyLang(lang) {
    current = lang;
    html.setAttribute('lang', lang);
    html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');

    nodes.forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (lang === 'en' && EN[key] != null) el.innerHTML = EN[key];
      else if (AR[key] != null) el.innerHTML = AR[key];
    });
    phNodes.forEach(function (el) {
      var key = el.getAttribute('data-i18n-ph');
      var val = lang === 'en' && EN[key] != null ? EN[key] : AR_PH[key];
      if (val != null) el.setAttribute('placeholder', val);
    });

    document.title = lang === 'en' ? EN_TITLE : arTitle;
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', lang === 'en' ? EN_DESC : arDesc);

    var l1 = document.getElementById('langLabel');
    var l2 = document.getElementById('langLabel2');
    if (l1) l1.textContent = lang === 'en' ? 'العربية' : 'EN';
    if (l2) l2.textContent = lang === 'en' ? 'العربية' : 'English';
    try { localStorage.setItem('noor-lang', lang); } catch (e) {}
    // Validation messages already shown should follow the language too.
    if (typeof window.revalidate === 'function') window.revalidate();
  }

  var saved = null;
  try { saved = localStorage.getItem('noor-lang'); } catch (e) {}
  if (saved === 'en') applyLang('en');

  ['langToggle', 'langToggle2'].forEach(function (id) {
    var b = document.getElementById(id);
    if (b) b.addEventListener('click', function () { applyLang(current === 'ar' ? 'en' : 'ar'); });
  });

  /* ---------- Header state ---------- */
  var header = document.getElementById('header');
  function onScroll() {
    if (window.scrollY > 8) header.classList.add('is-scrolled');
    else header.classList.remove('is-scrolled');
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Mobile nav ---------- */
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');
  var burgerIcon = burger ? burger.querySelector('use') : null;

  function closeNav() {
    if (!nav) return;
    nav.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
    if (burgerIcon) burgerIcon.setAttribute('href', '#i-menu');
  }
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (burgerIcon) burgerIcon.setAttribute('href', open ? '#i-close' : '#i-menu');
    });
    nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeNav); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeNav(); });
    window.addEventListener('resize', function () { if (window.innerWidth > 1000) closeNav(); });
  }

  /* ---------- Reveal on scroll ---------- */
  var reveals = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var siblings = Array.prototype.slice.call(el.parentNode.children).filter(function (n) {
          return n.classList && n.classList.contains('reveal');
        });
        var i = Math.max(0, siblings.indexOf(el));
        el.style.transitionDelay = Math.min(i, 3) * 70 + 'ms';
        el.classList.add('is-in');
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- Booking form ---------- */
  var form = document.getElementById('bookingForm');
  if (form) {
    var success = document.getElementById('formSuccess');
    var dateInput = document.getElementById('f-date');

    function todayISO() {
      var d = new Date();
      var m = String(d.getMonth() + 1).padStart(2, '0');
      var day = String(d.getDate()).padStart(2, '0');
      return d.getFullYear() + '-' + m + '-' + day;
    }
    if (dateInput) dateInput.setAttribute('min', todayISO());

    function msg(key) {
      return current === 'en' && EN[key] ? EN[key] : (AR_MSG[key] || '');
    }
    var AR_MSG = {
      'form.err.name': 'اكتب اسمك الكامل',
      'form.err.phone': 'أدخل رقم جوال صحيح',
      'form.err.service': 'اختر الخدمة',
      'form.err.date': 'اختر تاريخًا من اليوم أو بعده'
    };

    function setError(input, key) {
      var field = input.closest('.field');
      var err = form.querySelector('[data-err-for="' + input.id + '"]');
      if (key) {
        field.classList.add('is-invalid');
        input.setAttribute('aria-invalid', 'true');
        if (err) { err.dataset.key = key; err.textContent = msg(key); err.hidden = false; }
      } else {
        field.classList.remove('is-invalid');
        input.removeAttribute('aria-invalid');
        if (err) { err.hidden = true; err.textContent = ''; delete err.dataset.key; }
      }
    }

    function validateField(el) {
      var key = null;
      if (el.id === 'f-name' && el.value.trim().length < 2) key = 'form.err.name';
      if (el.id === 'f-phone') {
        var digits = el.value.replace(/[^\d]/g, '');
        if (digits.length < 9 || digits.length > 15) key = 'form.err.phone';
      }
      if (el.id === 'f-service' && !el.value) key = 'form.err.service';
      if (el.id === 'f-date' && (!el.value || el.value < todayISO())) key = 'form.err.date';
      setError(el, key);
      return key;
    }

    var fields = ['f-name', 'f-phone', 'f-service', 'f-date'].map(function (id) {
      return document.getElementById(id);
    }).filter(Boolean);

    function checkAll() {
      return fields.filter(function (el) { return validateField(el); });
    }

    // Keep visible errors in the language currently on screen.
    function revalidate() {
      if (!form.dataset.touched) return;
      Array.prototype.forEach.call(form.querySelectorAll('.is-invalid input, .is-invalid select'), function (el) {
        var err = form.querySelector('[data-err-for="' + el.id + '"]');
        if (err && err.dataset.key) { err.textContent = msg(err.dataset.key); err.hidden = false; }
      });
    }
    window.revalidate = revalidate;

    fields.forEach(function (el) {
      el.addEventListener('blur', function () {
        form.dataset.touched = '1';
        validateField(el);
      });
      el.addEventListener('input', function () {
        if (el.closest('.field').classList.contains('is-invalid')) validateField(el);
      });
      el.addEventListener('change', function () {
        if (el.closest('.field').classList.contains('is-invalid')) validateField(el);
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      form.dataset.touched = '1';
      var problems = checkAll();
      if (problems.length) { problems[0].focus(); return; }
      // Demo build: no server call. Replace this block with your endpoint
      // (Formspree, your own API, a WhatsApp deep link) to go live.
      success.hidden = false;
      form.reset();
      if (dateInput) dateInput.setAttribute('min', todayISO());
      success.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  /* ---------- Footer year ---------- */
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
