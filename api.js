// Lab 5: API helper (fetch CRUD)
const API_BASE = "http://localhost:3001";

async function apiRequest(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options,
  });

  if (!res.ok) {
    let msg = `HTTP ${res.status}`;
    try {
      const data = await res.json();
      if (data && data.message) msg = data.message;
    } catch (_) {}
    throw new Error(msg);
  }

  // 204 no content
  if (res.status === 204) return null;
  return res.json();
}

async function getProducts() {
  return apiRequest("/products");
}

async function getProductById(id) {
  return apiRequest(`/products/${id}`);
}

async function createProduct(product) {
  return apiRequest("/products", { method: "POST", body: JSON.stringify(product) });
}

async function updateProduct(id, product) {
  return apiRequest(`/products/${id}`, { method: "PUT", body: JSON.stringify(product) });
}

async function deleteProduct(id) {
  return apiRequest(`/products/${id}`, { method: "DELETE" });
}
