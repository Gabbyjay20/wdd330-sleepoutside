import { renderListWithTemplate } from './utils.mjs';

function productCardTemplate(product) {
    const discount = product.SuggestedRetailPrice - product.FinalPrice;
    const discountPercent = Math.round((discount / product.SuggestedRetailPrice) * 100);
    const discountBadge = discount > 0
      ? `<span class="discount-badge">${discountPercent}% off</span>`
      : '';

    return `
    <li class="product-card">
      ${discountBadge}
      <a href="/product_pages/index.html?id=${product.Id}">
        <img src="${product.Images.PrimaryMedium}" alt="${product.Name}" />
        <h3 class="card__brand">${product.Brand.Name}</h3>
        <h2 class="card__name">${product.Name}</h2>
        <p class="product-card__price">$${product.FinalPrice}</p>
      </a>
    </li>
  `;
}

export default class ProductList {
    constructor(category, dataSource, listElement) {
        this.category = category;
        this.dataSource = dataSource;
        this.listElement = listElement;
    }

    async init() {
    const list = await this.dataSource.getData(this.category);
    this.renderList(list);

    return list;
}

    renderList(list) {
        renderListWithTemplate(productCardTemplate, this.listElement, list);
    }
}