import { getParam, loadHeaderFooter } from './utils.mjs';
import ExternalServices from './ExternalServices.mjs';
import ProductDetails from './ProductDetails.mjs';

// load header and footer
loadHeaderFooter();

// get product id from URL
const productId = getParam('id');

// create data source
const dataSource = new ExternalServices();

// create product details object
const product = new ProductDetails(productId, dataSource);

// initialize product page
product.init();
