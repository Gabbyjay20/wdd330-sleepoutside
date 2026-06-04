import ProductData from "./ProductData.mjs";
import ProductList from "./ProductList.mjs";

document.addEventListener("DOMContentLoaded", async () => {

    const params =
        new URLSearchParams(window.location.search);

    const searchTerm =
        params.get("q");

    if (!searchTerm) return;

    const title =
        document.querySelector("#results-title");

    title.textContent =
        `Search Results for "${searchTerm}"`;

    const dataSource =
        new ProductData();

    const listElement =
        document.querySelector(".product-list");

    const productList =
        new ProductList(
            null,
            dataSource,
            listElement
        );

    const categories = [
        "backpacks",
        "tents",
        "sleeping-bags",
        "hammocks"
    ];

    let allProducts = [];

    for (const category of categories) {
        const items =
            await dataSource.getData(category);

        allProducts =
            allProducts.concat(items);
    }

    const filtered =
        allProducts.filter(product =>
            product.Name
                .toLowerCase()
                .includes(
                    searchTerm.toLowerCase()
                )
        );

    if (filtered.length === 0) {
        listElement.innerHTML =
            "<p>No products found.</p>";
        return;
    }

    productList.renderList(filtered);

});