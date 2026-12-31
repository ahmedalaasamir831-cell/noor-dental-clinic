# Noor Dental Clinic — bilingual landing page

A production-ready landing page for a dental clinic: Arabic-first with a full English version, right-to-left and left-to-right layouts from the same markup, and a working booking form.

![Desktop preview, Arabic](screenshots/desktop-hero-ar.jpg)

## What it does

- **Arabic and English from one page.** A single toggle switches every headline, label, placeholder, error message, page title and meta description, and flips the layout direction between RTL and LTR. The choice is remembered on the next visit.
- **Booking form with real validation.** Name, mobile, service, preferred date and notes, with inline Arabic and English error messages, a date that cannot be set in the past, and a confirmation state after submit.
- **Responsive by design.** Separate layouts for desktop, tablet and mobile, including a drawer menu and a floating WhatsApp button on small screens.
- **Built to be edited.** Colours, spacing and type sizes live in CSS custom properties at the top of `styles.css`; all copy lives in one dictionary in `app.js`.
- **No dependencies.** No frameworks, no build step, no CDN. Fonts are self-hosted, so the page renders identically offline.

## Sections

Hero with rating and next-available-slot cards · services grid · about the clinic with key figures · doctors · patient reviews · booking form with contact details · FAQ accordion · footer.

## Run it locally

The page is static, but it needs to be served over HTTP so the self-hosted fonts load (browsers block web fonts on `file://`):

```bash
cd noor-dental-landing
python3 -m http.server 8000
# open http://localhost:8000
```

Any static host works for deployment: GitHub Pages, Netlify, Vercel, or a normal web server. Upload the folder as it is.

## Structure

```
index.html                 markup, inline SVG icon sprite, Arabic copy
assets/css/styles.css      design system + layout, logical properties for RTL/LTR
assets/css/fonts.css       @font-face rules for the self-hosted font
assets/js/app.js           language switching, form validation, nav, scroll effects
assets/fonts/              IBM Plex Sans Arabic (woff2, arabic + latin subsets) + licence
assets/img/favicon.svg
screenshots/               desktop, tablet and mobile captures
```

## Customising it for a client

| What | Where |
| --- | --- |
| Brand colours, radius, shadows | `styles.css`, the `:root` block |
| Every text string | `app.js` — Arabic is captured from the markup, English is the `EN` dictionary |
| Phone, WhatsApp, address, hours | `index.html` (search for `966`) and the matching keys in `app.js` |
| Logo | the `.brand__mark` inline SVG in `index.html` and `assets/img/favicon.svg` |
| Social links | the `.footer__social` block in `index.html` |

### Connecting the form

The form is front-end only, so it works as a layout and a demo without a server. To receive real bookings, replace the marked block in the submit handler in `app.js`:

```js
form.addEventListener('submit', function (e) {
  e.preventDefault();
  // ...validation...
  fetch('https://formspree.io/f/YOUR_ID', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(Object.fromEntries(new FormData(form)))
  }).then(function () { success.hidden = false; });
});
```

Formspree, Getform, Basin or your own API endpoint all fit. A WhatsApp deep link (`https://wa.me/9665XXXXXXXX?text=...`) is another option that needs no backend.

## Notes

- The clinic, doctors, reviews and phone numbers are **fictional demo content**. Replace them before using the page for a real business.
- The page ships no analytics, no tracking pixels and no third-party requests.
- Accessibility: semantic landmarks, a skip link, visible focus rings, labelled form fields, `aria-live` on the confirmation, and full support for `prefers-reduced-motion`.

## Screenshots

| Desktop, Arabic | Desktop, English |
| --- | --- |
| ![Desktop Arabic](screenshots/desktop-hero-ar.jpg) | ![Desktop English](screenshots/desktop-hero-en.jpg) |

| Mobile, Arabic | Mobile menu | Form validation | Confirmation |
| --- | --- | --- | --- |
| ![Mobile Arabic](screenshots/mobile-hero-ar.jpg) | ![Mobile menu](screenshots/mobile-nav-ar.jpg) | ![Form errors](screenshots/form-errors-en.jpg) | ![Form success](screenshots/form-success-en.jpg) |

Full pages: [desktop AR](screenshots/desktop-full-ar.jpg) · [desktop EN](screenshots/desktop-full-en.jpg) · [mobile AR](screenshots/mobile-full-ar.jpg) · [mobile EN](screenshots/mobile-full-en.jpg) · [tablet](screenshots/tablet-full-ar.jpg)

## Fonts

IBM Plex Sans Arabic, self-hosted woff2 (Arabic and Latin subsets). Licensed under the SIL Open Font License 1.1 — see `assets/fonts/OFL.txt`.

---

## نسخة عربية

صفحة هبوط لعيادة أسنان، عربية بالكامل مع نسخة إنجليزية، واتجاه RTL/LTR من نفس الملف، ونموذج حجز يعمل مع تحقق من المدخلات ورسالة تأكيد.

- التبديل بين العربية والإنجليزية يشمل كل النصوص وعناوين الصفحة ورسائل الخطأ، ويتذكر اختيار الزائر.
- التصميم متجاوب لسطح المكتب والتابلت والجوال، مع قائمة جانبية وزر واتساب عائم على الجوال.
- بدون أي مكتبات خارجية أو خطوة بناء، والخطوط مستضافة داخل المشروع.

للتشغيل محليًا: `python3 -m http.server 8000` ثم افتح `http://localhost:8000`.
