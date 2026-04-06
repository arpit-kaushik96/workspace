import express from "express";
import cors from "cors";

const app = express();
const PORT = 5174;

app.use(cors());
app.use(express.json());

// Mock product data
const products = [
  {
    id: 1,
    title: "React Retail T-Shirt",
    price: 19.99,
    description: "A comfy tee for frontend devs.",
    image: "https://placehold.co/300x200?text=React+Retail+T-Shirt",
    category: "Apparel",
  },
  {
    id: 2,
    title: "JavaScript Hoodie",
    price: 49.99,
    description: "Stay warm while coding.",
    image: "https://placehold.co/300x200?text=JavaScript+Hoodie",
    category: "Apparel",
  },
  {
    id: 3,
    title: "React Mug",
    price: 14.99,
    description: "Your favorite beverage in a React-themed mug.",
    image: "https://placehold.co/300x200?text=React+Mug",
    category: "Accessories",
  },
  {
    id: 4,
    title: "Web Dev Sticker Pack",
    price: 9.99,
    description: "Express yourself with web dev stickers.",
    image: "https://placehold.co/300x200?text=Sticker+Pack",
    category: "Stickers",
  },
  {
    id: 5,
    title: "Node.js Cap",
    price: 24.99,
    description: "Rock the Node.js community.",
    image: "https://placehold.co/300x200?text=Node.js+Cap",
    category: "Apparel",
  },
  {
    id: 6,
    title: "CSS Grid Notebook",
    price: 12.99,
    description: "Plan your layouts on paper.",
    image: "https://placehold.co/300x200?text=CSS+Notebook",
    category: "Accessories",
  },
];

// In-memory order storage
let orders = [];
let nextOrderId = 1;

// GET /api/products - Return all products
app.get("/api/products", (req, res) => {
  res.json(products);
});

// GET /api/products/:id - Return a single product
app.get("/api/products/:id", (req, res) => {
  const product = products.find((p) => p.id === parseInt(req.params.id));
  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }
  res.json(product);
});

// POST /api/orders - Create a new order
app.post("/api/orders", (req, res) => {
  const { items, customer } = req.body;

  if (!items || !customer) {
    return res
      .status(400)
      .json({ error: "Missing items or customer information" });
  }

  const order = {
    id: nextOrderId++,
    items,
    customer,
    status: "confirmed",
    createdAt: new Date().toISOString(),
  };

  orders.push(order);
  res.status(201).json(order);
});

// GET /api/orders/:id - Get order details (optional)
app.get("/api/orders/:id", (req, res) => {
  const order = orders.find((o) => o.id === parseInt(req.params.id));
  if (!order) {
    return res.status(404).json({ error: "Order not found" });
  }
  res.json(order);
});

app.listen(PORT, () => {
  console.log(`Mock API server running at http://localhost:${PORT}`);
});
