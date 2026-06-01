// wrapper for querySelector
export function qs(selector, parent = document) {
  return parent.querySelector(selector);
}

// retrieve data from localStorage
export function getLocalStorage(key) {
  return JSON.parse(localStorage.getItem(key));
}

// save data to localStorage
export function setLocalStorage(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

// get URL parameter
export function getParam(param) {
  const queryString = window.location.search;

  const urlParams = new URLSearchParams(queryString);

  return urlParams.get(param);
}

// click listener
export function setClick(selector, callback) {
  qs(selector).addEventListener(
    'touchend',
    (event) => {
      event.preventDefault();
      callback();
    },
  );

  qs(selector).addEventListener(
    'click',
    callback,
  );
}

// render list with template
export function renderListWithTemplate(
  templateFn,
  parentElement,
  list,
  position = 'afterbegin',
  clear = false,
) {
  if (clear) {
    parentElement.innerHTML = '';
  }

  const htmlStrings = list.map(templateFn);

  parentElement.insertAdjacentHTML(
    position,
    htmlStrings.join(''),
  );
}

// update cart count
export function updateCartCount() {
  let cartItems =
    getLocalStorage('so-cart') || [];

  if (!Array.isArray(cartItems)) {
    cartItems = [];
  }

  const countElement =
    document.querySelector('#cart-count');

  if (countElement) {
    countElement.textContent =
      cartItems.length;
  }
}

// load header/footer
export async function loadHeaderFooter() {
  const header = await fetch(
    '/partials/header.html',
  );

  const footer = await fetch(
    '/partials/footer.html',
  );

  const headerText = await header.text();

  const footerText = await footer.text();

  const mainHeader =
    document.querySelector('#main-header');

  const mainFooter =
    document.querySelector('#main-footer');

  if (mainHeader) {
    mainHeader.innerHTML = headerText;
  }

  if (mainFooter) {
    mainFooter.innerHTML = footerText;
  }

  updateCartCount();
}

export function alertMessage(message, scroll = true) {
  // remove any existing alert first
  const existing = document.querySelector('.alert-message');
  if (existing) existing.remove();

  const alert = document.createElement('p');
  alert.classList.add('alert-message');
  alert.innerHTML = `${message} <span>X</span>`;

  alert.addEventListener('click', function (e) {
    if (e.target.tagName === 'SPAN') {
      const main = document.querySelector('main');
      main.removeChild(this);
    }
  });

  const main = document.querySelector('main');
  main.prepend(alert);

  if (scroll) window.scrollTo(0, 0);
}

export function showRegistrationBanner() {
  const seen = localStorage.getItem('banner-seen');
  if (seen) return;

  const banner = document.querySelector('#register-banner');
  if (!banner) return;

  banner.classList.add('visible');

  document.querySelector('#dismiss-banner')
    .addEventListener('click', () => {
      banner.classList.remove('visible');
      localStorage.setItem('banner-seen', 'true');
    });
}