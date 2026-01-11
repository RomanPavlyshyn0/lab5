document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("product-form");
  const isEditPage = window.location.pathname.includes("edit.html");

  if (isEditPage) {
    populateFormForEdit();
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const category = document.getElementById("category").value;
    const price = parseFloat(document.getElementById("price").value);
    const quantity = parseInt(document.getElementById("quantity").value);
    const imageUrl = document.getElementById("imageUrl").value;
    const date = document.getElementById("date").value;

    // JS validation (as in lab requirements)
    if (name.trim().length < 3) {
      alert("Error: Product Name must be at least 3 characters long.");
      return;
    }
    if (category.trim().length === 0) {
      alert("Error: Category cannot be empty.");
      return;
    }
    if (isNaN(price) || price <= 0) {
      alert("Error: Price must be a positive number.");
      return;
    }
    if (isNaN(quantity) || quantity < 0) {
      alert("Error: Quantity must be zero or more.");
      return;
    }
    if (imageUrl.trim().length === 0) {
      alert("Error: Image URL cannot be empty.");
      return;
    }
    try {
      new URL(imageUrl);
    } catch (_) {
      alert("Error: Please enter a valid Image URL (e.g., https://example.com/image.png)");
      return;
    }
    if (!date) {
      alert("Error: You must select a date.");
      return;
    }

    const payload = { name, category, price, quantity, imageUrl, date };

    try {
      if (isEditPage) {
        const params = new URLSearchParams(window.location.search);
        const productId = Number(params.get("id"));
        await updateProduct(productId, payload); // API call (PUT)
        alert(`Saved! Product #${productId} updated (PUT).`);
      } else {
        const created = await createProduct(payload); // API call (POST)
        alert(`Created! Product #${created.id} added (POST).`);
      }
      window.location.href = "index.html";
    } catch (err) {
      alert(`Request failed: ${err.message}`);
    }
  });
});

async function populateFormForEdit() {
  const params = new URLSearchParams(window.location.search);
  const productId = Number(params.get("id"));

  if (!productId) {
    alert("Error: No product ID provided!");
    window.location.href = "index.html";
    return;
  }

  try {
    const product = await getProductById(productId); // API call (GET by id)
    document.getElementById("name").value = product.name;
    document.getElementById("category").value = product.category;
    document.getElementById("price").value = product.price;
    document.getElementById("quantity").value = product.quantity;
    document.getElementById("imageUrl").value = product.imageUrl;
    document.getElementById("date").value = product.date;
  } catch (err) {
    alert(`Error: Product not found (${err.message})`);
    window.location.href = "index.html";
  }
}
