import {
  getLocalStorage,
  setLocalStorage,
  loadHeaderFooter,
  updateCartCount,
} from './utils.mjs';

loadHeaderFooter();

const cartList = document.querySelector('.product-list');
const cartFooter = document.querySelector('.cart-footer');

function cartItemTemplate(item, index) {
  return `
    <li class="cart-card divider">
      <img
        src="${item.Images.PrimaryMedium}"
        alt="${item.Name}"
        class="cart-card__image"
      />

      <h2 class="card__name">${item.Name}</h2>

      <p class="cart-card__color">
        ${item.Colors?.[0]?.ColorName || ''}
      </p>

      <p class="cart-card__quantity">qty: 1</p>

      <p class="cart-card__price">$${item.FinalPrice}</p>

      <button class="cart-card__remove" data-index="${index}">
        X
      </button>
    </li>
  `;
}

function renderCart() {
  const cartItems = getLocalStorage('so-cart') || [];

  cartList.innerHTML = '';

  if (cartItems.length === 0) {
    cartList.innerHTML = `
      <li class="empty-cart-message">
        Your cart is empty.
      </li>
    `;

    cartFooter.classList.add('hide');
    updateCartCount();
    return;
  }

  cartList.innerHTML = cartItems
    .map((item, index) => cartItemTemplate(item, index))
    .join('');

  const total = cartItems.reduce(
    (sum, item) => sum + item.FinalPrice,
    0,
  );

  document.querySelector('.cart-total').textContent =
    `Total: $${total.toFixed(2)}`;

  cartFooter.classList.remove('hide');

  document.querySelectorAll('.cart-card__remove').forEach((button) => {
    button.addEventListener('click', removeItem);
  });

  updateCartCount();
}

function removeItem(event) {
  const itemIndex = Number(event.target.dataset.index);
  const cartItems = getLocalStorage('so-cart') || [];

  cartItems.splice(itemIndex, 1);

  setLocalStorage('so-cart', cartItems);

  renderCart();
}

renderCart();