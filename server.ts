import express from "express";
import { createServer as createViteServer } from "vite";
import db from "./src/db";
import { GoogleGenAI } from "@google/genai";

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini
// Note: In a real app, we would handle the missing key more gracefully or prompt the user.
// For this environment, we assume it's injected or we handle the error if not.
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;
if (apiKey) {
  ai = new GoogleGenAI({ apiKey });
}

// API Routes

// Get all products
app.get("/api/products", (req, res) => {
  try {
    const products = db.prepare('SELECT * FROM products').all();
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch products" });
  }
});

// Create an order
app.post("/api/orders", (req, res) => {
  const { items, total } = req.body;
  
  try {
    const insertOrder = db.prepare('INSERT INTO orders (total) VALUES (?)');
    const insertItem = db.prepare('INSERT INTO order_items (order_id, product_id, quantity, price_at_purchase) VALUES (?, ?, ?, ?)');
    
    const transaction = db.transaction(() => {
      const info = insertOrder.run(total);
      const orderId = info.lastInsertRowid;
      
      for (const item of items) {
        insertItem.run(orderId, item.id, item.quantity, item.price);
      }
      return orderId;
    });

    const orderId = transaction();
    res.json({ success: true, orderId });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to create order" });
  }
});

// Get recommendations using Gemini
app.post("/api/recommendations", async (req, res) => {
  const { cartItems, budget, currentTotal } = req.body;

  if (!ai) {
    return res.json({ recommendations: [] }); // Fallback if no API key
  }

  try {
    const products = db.prepare('SELECT id, name, price, category FROM products').all();
    
    const prompt = `
      I am a smart grocery shopping assistant.
      The user has a budget of ${budget} and has currently spent ${currentTotal}.
      
      Items in cart: ${JSON.stringify(cartItems)}
      
      Available products in store: ${JSON.stringify(products)}
      
      Based on the items in the cart and the remaining budget, recommend 3 specific products from the available list that:
      1. Complement the current selection (e.g., if they have milk, suggest cookies or cereal).
      2. Fit within the remaining budget.
      3. Are not already in the cart.
      
      Return ONLY a JSON array of product IDs. Example: [1, 5, 9]
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });

    const text = response.text;
    // Extract JSON from response
    const match = text.match(/\[.*\]/s);
    if (match) {
      const recommendedIds = JSON.parse(match[0]);
      const recommendedProducts = db.prepare(`SELECT * FROM products WHERE id IN (${recommendedIds.join(',')})`).all();
      res.json({ recommendations: recommendedProducts });
    } else {
      res.json({ recommendations: [] });
    }
  } catch (error) {
    console.error("Gemini Error:", error);
    res.json({ recommendations: [] });
  }
});

// Vite middleware for development
if (process.env.NODE_ENV !== "production") {
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: "spa",
  });
  app.use(vite.middlewares);
}

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
