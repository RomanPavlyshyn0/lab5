// CRUD JavaScript App - Main Logic (Lab 5: REST API integration)
class ProductManager {
  constructor() {
    this.products = [];
    this.filteredProducts = [];
    this.currentSearchTerm = "";
    this.currentSortOption = "name";

    this.bindEvents();
    this.init();
  }

  async init() {
    await this.loadProducts();
    this.applyFiltersAndSort();
  }

  bindEvents() {
    // Search functionality
    const searchInput = document.getElementById("searchInput");
    const clearSearch = document.getElementById("clearSearch");

    searchInput.addEventListener("input", (e) => {
      this.handleSearch(e.target.value);
    });

    clearSearch.addEventListener("click", () => {
      searchInput.value = "";
      this.handleSearch("");
    });

    // Sort functionality
    const sortSelect = document.getElementById("sortSelect");
    sortSelect.addEventListener("change", (e) => {
      this.handleSort(e.target.value);
    });

    // Delete via event delegation
    const productsGrid = document.getElementById("productsGrid");
    productsGrid.addEventListener("click", async (e) => {
      const btn = e.target.closest("[data-action='delete']");
      if (!btn) return;

      const id = Number(btn.getAttribute("data-id"));
      if (!id) return;

      const ok = confirm(`Delete product #${id}?`);
      if (!ok) return;

      try {
        await deleteProduct(id); // API call (DELETE)
        await this.loadProducts();
        this.applyFiltersAndSort();
      } catch (err) {
        alert(`Delete failed: ${err.message}`);
      }
    });
  }

  async loadProducts() {
    try {
      this.products = await getProducts(); // API call (GET)
      this.filteredProducts = [...this.products];
      this.updateStats();
      this.renderProducts();
    } catch (err) {
      console.error(err);
      alert("Cannot load products. Make sure backend is running on http://localhost:3001");
    }
  }

  handleSearch(searchTerm) {
    this.currentSearchTerm = searchTerm.toLowerCase().trim();
    this.applyFiltersAndSort();
  }

  handleSort(sortOption) {
    this.currentSortOption = sortOption;
    this.applyFiltersAndSort();
  }

  applyFiltersAndSort() {
    // First apply search filter
    this.filteredProducts = this.products.filter((product) => {
      if (!this.currentSearchTerm) return true;

      return (
        product.name.toLowerCase().includes(this.currentSearchTerm) ||
        product.category.toLowerCase().includes(this.currentSearchTerm) ||
        product.price.toString().includes(this.currentSearchTerm) ||
        product.quantity.toString().includes(this.currentSearchTerm)
      );
    });

    // Then apply sorting
    this.filteredProducts.sort((a, b) => {
      switch (this.currentSortOption) {
        case "name":
          return a.name.localeCompare(b.name);
        case "name-desc":
          return b.name.localeCompare(a.name);
        case "price":
          return a.price - b.price;
        case "price-desc":
          return b.price - a.price;
        case "quantity":
          return a.quantity - b.quantity;
        case "quantity-desc":
          return b.quantity - a.quantity;
        case "date":
          return new Date(a.date) - new Date(b.date);
        case "date-desc":
          return new Date(b.date) - new Date(a.date);
        default:
          return 0;
      }
    });

    this.renderProducts();
    this.updateStats();
  }

  renderProducts() {
    const productsGrid = document.getElementById("productsGrid");
    const noResults = document.getElementById("noResults");

    if (this.filteredProducts.length === 0) {
      productsGrid.style.display = "none";
      noResults.style.display = "block";
      return;
    }

    productsGrid.style.display = "grid";
    noResults.style.display = "none";

    const productsHTML = this.filteredProducts
      .map((product) => this.createProductCard(product))
      .join("");

    productsGrid.innerHTML = productsHTML;
  }

  createProductCard(product) {
    const formattedDate = new Date(product.date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });

    return `
      <div class="product-card">
        <img src="${product.imageUrl}" alt="${product.name}" class="product-image">
        <div class="product-content">
          <div class="product-header">
            <h3 class="product-name">${product.name}</h3>
            <span class="product-id">#${product.id}</span>
          </div>
          <div class="product-category">${product.category}</div>
          <div class="product-details">
            <div class="product-detail">
              <span class="detail-label">Price:</span>
              <span class="detail-value price">$${Number(product.price).toFixed(2)}</span>
            </div>
            <div class="product-detail">
              <span class="detail-label">Quantity:</span>
              <span class="detail-value quantity">${product.quantity}</span>
            </div>
            <div class="product-detail">
              <span class="detail-label">Total Value:</span>
              <span class="detail-value price">$${(product.price * product.quantity).toFixed(2)}</span>
            </div>
            <div class="product-detail">
              <span class="detail-label">Date Added:</span>
              <span class="detail-value date">${formattedDate}</span>
            </div>
          </div>
          <div class="product-actions">
            <a href="edit.html?id=${product.id}" class="btn btn-edit">Edit Product</a>
            <button class="btn btn-delete" data-action="delete" data-id="${product.id}">Delete</button>
          </div>
        </div>
      </div>
    `;
  }

  updateStats() {
    const stats = this.filteredProducts.reduce(
      (acc, product) => {
        acc.totalCount += 1;
        acc.totalValue += product.price * product.quantity;
        acc.totalQuantity += product.quantity;
        return acc;
      },
      { totalCount: 0, totalValue: 0, totalQuantity: 0 }
    );

    document.getElementById("totalCount").textContent = stats.totalCount;
    document.getElementById("totalValue").textContent = `$${stats.totalValue.toFixed(2)}`;
    document.getElementById("totalQuantity").textContent = stats.totalQuantity;
  }
}

document.addEventListener("DOMContentLoaded", function () {
  console.log("CRUD JavaScript App (Lab 5) initialized!");
  window.productManager = new ProductManager();
});
