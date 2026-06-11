import ExternalServices from './ExternalServices.mjs';
import ProductList from './ProductList.mjs';
import { loadHeaderFooter, showRegistrationBanner } from './utils.mjs';
import "./newsletter.mjs";

loadHeaderFooter().then(() => {
    showRegistrationBanner();
});

const dataSource = new ExternalServices();
const listElement = document.querySelector('.product-list');
const myList = new ProductList('tents', dataSource, listElement);
myList.init();
