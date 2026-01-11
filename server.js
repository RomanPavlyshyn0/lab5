const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());

const DB_PATH = path.join(__dirname, "db.json");

function readDB() {
  const raw = fs.readFileSync(DB_PATH, "utf-8");
  return JSON.parse(raw);
}

function writeDB(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), "utf-8");
}

// Healthcheck
app.get("/", (req, res) => {
  res.json({ status: "ok" });
});

// READ all
app.get("/products", (req, res) => {
  const db = readDB();
  res.json(db.products || []);
});

// READ one
app.get("/products/:id", (req, res) => {
  const db = readDB();
  const id = Number(req.params.id);
  const product = (db.products || []).find(p => Number(p.id) === id);
  if (!product) return res.status(404).json({ message: "Not found" });
  res.json(product);
});

// CREATE
app.post("/products", (req, res) => {
  const db = readDB();
  const products = db.products || [];

  const { name, category, price, quantity, date, imageUrl } = req.body;

  if (!name || !category || price === undefined || quantity === undefined || !date || !imageUrl) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  const nextId = products.length ? Math.max(...products.map(p => Number(p.id))) + 1 : 1;

  const newProduct = {
    id: nextId,
    name: String(name),
    category: String(category),
    price: Number(price),
    quantity: Number(quantity),
    date: String(date),
    imageUrl: String(imageUrl),
  };

  products.push(newProduct);
  db.products = products;
  writeDB(db);

  res.status(201).json(newProduct);
});

// UPDATE
app.put("/products/:id", (req, res) => {
  const db = readDB();
  const id = Number(req.params.id);
  const idx = (db.products || []).findIndex(p => Number(p.id) === id);
  if (idx === -1) return res.status(404).json({ message: "Not found" });

  const { name, category, price, quantity, date, imageUrl } = req.body;

  if (!name || !category || price === undefined || quantity === undefined || !date || !imageUrl) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  db.products[idx] = {
    ...db.products[idx],
    name: String(name),
    category: String(category),
    price: Number(price),
    quantity: Number(quantity),
    date: String(date),
    imageUrl: String(imageUrl),
  };

  writeDB(db);
  res.json(db.products[idx]);
});

// DELETE
app.delete("/products/:id", (req, res) => {
  const db = readDB();
  const id = Number(req.params.id);
  const before = (db.products || []).length;
  db.products = (db.products || []).filter(p => Number(p.id) !== id);

  if (db.products.length === before) {
    return res.status(404).json({ message: "Not found" });
  }

  writeDB(db);
  res.json({ message: "Deleted" });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
