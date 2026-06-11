import {
  getLocalStorage,
  setLocalStorage,
  updateCartCount,
} from './utils.mjs';
import { renderBreadcrumb } from './breadcrumbs.mjs';

export default class ProductDetails {
  constructor(productId, dataSource) {
    this.productId = productId;
    this.product = {};
    this.dataSource = dataSource;
  }

  async init() {
    this.product = await this.dataSource.findProductById(this.productId);

renderBreadcrumb(`
  <a href="/product_listing.html?category=${this.product.Category}">
    ${this.product.Category}
  </a>
`);

this.renderProductDetails();

    document
      .getElementById('addToCart')
      .addEventListener('click', this.addToCart.bind(this));
  }

  addProductToCart(product) {
    let cartItems = getLocalStorage('so-cart') || [];

    if (!Array.isArray(cartItems)) {
      cartItems = [];
    }

    cartItems.push(product);
    setLocalStorage('so-cart', cartItems);
    updateCartCount();

    alert('Item added to cart');
  }

  addToCart() {
    this.addProductToCart(this.product);
  }

  renderProductDetails() {
    document.getElementById('productName').textContent = this.product.Name;
    document.getElementById('productBrand').textContent =
      this.product.Brand.Name;
    document.getElementById('productPrice').textContent =
      `$${this.product.FinalPrice}`;
    document.getElementById('productImage').src =
      this.product.Images?.PrimaryLarge || this.product.Image;
    document.getElementById('productImage').alt = this.product.Name;
    document.getElementById('productDescription').innerHTML =
      this.product.DescriptionHtmlSimple;

    // calculate and show discount flag
    const discount = this.product.SuggestedRetailPrice - this.product.FinalPrice;
    if (discount > 0) {
      const discountFlag = document.getElementById('discountFlag');
      discountFlag.textContent = `Save $${discount.toFixed(2)}!`;
      discountFlag.style.display = 'block';
    }
  }
}