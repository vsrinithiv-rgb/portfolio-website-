/* ==========================================================================
   Apex & Asphalt — interactions
   1. Menu
   2. Newsletter
   3. Legal placeholders
   4. Colophon year
   ========================================================================== */
'use strict';

/* 1. Menu
   ========================================================================== */
const menuToggle = document.getElementById('menu-toggle');
const menu = document.getElementById('site-menu');
const menuLabel = menuToggle ? menuToggle.querySelector('.menu-toggle__label') : null;
const pageMain = document.getElementById('main');
const pageFooter = document.querySelector('.footer');
let lastFocused = null;

function setMenu(open) {
  if (!menuToggle || !menu) return;

  menuToggle.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-hidden', String(!open));
  menu.classList.toggle('is-open', open);
  document.body.classList.toggle('menu-open', open);

  if (menuLabel) menuLabel.textContent = open ? 'Close' : 'Menu';

  // Keep keyboard focus out of the page behind the overlay.
  if (pageMain) pageMain.inert = open;
  if (pageFooter) pageFooter.inert = open;

  if (open) {
    lastFocused = document.activeElement;
    window.setTimeout(function () {
      const firstLink = menu.querySelector('.menu__link');
      if (firstLink) firstLink.focus({ preventScroll: true });
    }, 60);
  } else if (lastFocused) {
    lastFocused.focus({ preventScroll: true });
    lastFocused = null;
  }
}

if (menuToggle && menu) {
  menuToggle.addEventListener('click', function () {
    setMenu(menuToggle.getAttribute('aria-expanded') !== 'true');
  });

  menu.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      setMenu(false);
    });
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && menu.classList.contains('is-open')) {
      setMenu(false);
    }
  });
}

/* 2. Newsletter
   ========================================================================== */
const newsletterForm = document.getElementById('newsletter-form');

if (newsletterForm) {
  const emailInput = document.getElementById('newsletter-email');
  const status = document.getElementById('newsletter-status');
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  if (emailInput) {
    emailInput.addEventListener('input', function () {
      if (status) {
        status.textContent = '';
        status.className = 'newsletter__status';
      }
      emailInput.removeAttribute('aria-invalid');
    });
  }

  newsletterForm.addEventListener('submit', function (event) {
    event.preventDefault();
    if (!emailInput || !status) return;

    const value = emailInput.value.trim();

    if (!emailPattern.test(value)) {
      status.textContent = 'Please enter a valid email address.';
      status.className = 'newsletter__status is-error';
      emailInput.setAttribute('aria-invalid', 'true');
      emailInput.focus();
      return;
    }

    status.textContent = 'Thank you — you are on the list for the next dispatch.';
    status.className = 'newsletter__status is-success';
    emailInput.removeAttribute('aria-invalid');
    newsletterForm.reset();
  });
}

/* 3. Legal placeholders
   ========================================================================== */
const notice = document.getElementById('notice');
let noticeTimer = null;

function showNotice(message) {
  if (!notice) return;

  notice.textContent = message;
  notice.classList.add('is-visible');

  window.clearTimeout(noticeTimer);
  noticeTimer = window.setTimeout(function () {
    notice.classList.remove('is-visible');
  }, 2800);
}

document.querySelectorAll('[data-legal]').forEach(function (link) {
  link.addEventListener('click', function (event) {
    event.preventDefault();
    showNotice(link.dataset.legal + ' page is a placeholder in this edition.');
  });
});

/* 4. Colophon year
   ========================================================================== */
const year = document.getElementById('year');
if (year) year.textContent = String(new Date().getFullYear());
