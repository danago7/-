document.querySelectorAll(".menu-toggle").forEach(btn=>btn.addEventListener("click",()=>{const nav=document.querySelector(".nav");const open=nav.classList.toggle("is-open");btn.setAttribute("aria-expanded",String(open));}));document.querySelectorAll(".nav a").forEach(a=>a.addEventListener("click",()=>document.querySelector(".nav")?.classList.remove("is-open")));

/* V43: first-visit skin-care popup, optional local-day suppression. */
(function () {
  'use strict';
  const modal = document.getElementById('skin-promo-modal');
  if (!modal) return;

  const storageKey = 'danago-skin-promo-hide-date-v43';
  const closeButtons = modal.querySelectorAll('[data-skin-popup-close]');
  const todayButton = modal.querySelector('[data-skin-popup-day]');
  const promoLink = modal.querySelector('.skin-promo-image-link');
  let previousFocus = null;

  const localDay = () => {
    const d = new Date();
    const pad = n => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  };
  const hiddenToday = () => {
    try { return localStorage.getItem(storageKey) === localDay(); }
    catch (error) { return false; }
  };
  const closePopup = () => {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove('skin-promo-lock');
    if (previousFocus && typeof previousFocus.focus === 'function') previousFocus.focus({ preventScroll: true });
  };
  const openPopup = () => {
    previousFocus = document.activeElement;
    modal.hidden = false;
    document.body.classList.add('skin-promo-lock');
    const x = modal.querySelector('.skin-promo-x');
    if (x) x.focus({ preventScroll: true });
  };

  closeButtons.forEach(button => button.addEventListener('click', closePopup));
  if (todayButton) todayButton.addEventListener('click', () => {
    try { localStorage.setItem(storageKey, localDay()); } catch (error) { /* storage may be unavailable */ }
    closePopup();
  });
  if (promoLink) promoLink.addEventListener('click', closePopup);
  modal.addEventListener('click', event => {
    if (event.target === modal) closePopup();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !modal.hidden) closePopup();
  });

  if (!hiddenToday()) openPopup();
})();
