import { getLocalStorage, alertMessage } from './utils.mjs';
import ExternalServices from './ExternalServices.mjs';

const services = new ExternalServices();

// simplifies cart items to only what the server needs
function packageItems(items) {
  return items.map((item) => ({
    id: item.Id,
    name: item.Name,
    price: item.FinalPrice,
    quantity: item.quantity || 1,
  }));
}

// converts a form element into a plain object
function formDataToJSON(formElement) {
  const formData = new FormData(formElement);
  const convertedJSON = {};
  formData.forEach((value, key) => {
    convertedJSON[key] = value;
  });
  return convertedJSON;
}

export default class CheckoutProcess {
  constructor() {
    this.items = getLocalStorage('so-cart') || [];
    this.subtotal = 0;
    this.tax = 0;
    this.shipping = 0;
    this.total = 0;
  }

  init() {
    this.calculateSubtotal();

    const zip = document.querySelector('#zip');
    if (zip) {
      zip.addEventListener('blur', () => {
        this.calculateOrderTotal();
      });
    }
  }

  calculateSubtotal() {
    this.subtotal = this.items.reduce(
      (sum, item) => sum + item.FinalPrice,
      0
    );
    document.querySelector('#subtotal').textContent =
      `$${this.subtotal.toFixed(2)}`;
  }

  calculateOrderTotal() {
    this.tax = this.subtotal * 0.06;
    this.shipping =
      this.items.length > 0
        ? 10 + (this.items.length - 1) * 2
        : 0;
    this.total = this.subtotal + this.tax + this.shipping;

    document.querySelector('#tax').textContent =
      `$${this.tax.toFixed(2)}`;
    document.querySelector('#shipping').textContent =
      `$${this.shipping.toFixed(2)}`;
    document.querySelector('#orderTotal').textContent =
      `$${this.total.toFixed(2)}`;
  }

  async checkout(form) {
    try {
      // build order object from form
      const order = formDataToJSON(form);

      // add calculated fields
      order.orderDate = new Date().toISOString();
      order.orderTotal = this.total.toFixed(2);
      order.tax = this.tax.toFixed(2);
      order.shipping = this.shipping;
      order.items = packageItems(this.items);

      // send to server
      await services.checkout(order);

      // success — clear cart and redirect
      localStorage.removeItem('so-cart');
      window.location.href = '/checkout/success.html';
    } catch(err) {
      const errorObj = err.message;
      const msg = typeof errorObj === 'object'
        ? Object.values(errorObj).join(', ')
        : errorObj || 'Something went wrong. Please try again.';

      alertMessage(msg);
    }
  }
}