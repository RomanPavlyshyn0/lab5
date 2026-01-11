# Lab 5 — CRUD JavaScript App: Backend (REST API) + Frontend integration

This project contains:
- **backend/**: Express REST API with CRUD via HTTP methods (GET/POST/PUT/DELETE)
- **frontend/**: Your Lab 4 UI updated to work with the REST API (fetch)

## 1) Run backend
Open terminal in **backend** folder:

```bash
npm install
npm run dev
```

Backend runs on: http://localhost:3001  
Test:
- http://localhost:3001/  -> {"status":"ok"}
- http://localhost:3001/products

## 2) Run frontend
Recommended: use **VS Code Live Server**.
- Open **frontend/index.html**
- Right click -> **Open with Live Server**

Now you can:
- View products (GET)
- Create product (POST)
- Edit product (PUT)
- Delete product (DELETE)

## Endpoints
- GET    /products
- GET    /products/:id
- POST   /products
- PUT    /products/:id
- DELETE /products/:id

Data is stored in **backend/db.json**.
