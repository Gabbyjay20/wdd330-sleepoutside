export default class ProductData {
  async getData(category) {
    const response = await fetch(
      `https://wdd330-backend.onrender.com/products/search/${category}`
    );

    const data = await response.json();
    return data.Result;
  }
}