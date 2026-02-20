import Database from 'better-sqlite3';

const db = new Database('grocery.db');

// Initialize tables
db.exec(`
  CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    price REAL NOT NULL,
    category TEXT NOT NULL,
    image TEXT,
    tags TEXT
  );

  CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    total REAL NOT NULL
  );

  CREATE TABLE IF NOT EXISTS order_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id INTEGER NOT NULL,
    product_id INTEGER NOT NULL,
    quantity INTEGER NOT NULL,
    price_at_purchase REAL NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id),
    FOREIGN KEY (product_id) REFERENCES products(id)
  );
`);

// Seed data if empty
const count = db.prepare('SELECT count(*) as count FROM products').get() as { count: number };

if (count.count === 0) {
  const seedProducts = [
    { name: 'Organic Bananas', price: 60, category: 'Fruits', image: 'https://images.unsplash.com/photo-1603833665858-e61d17a86224?auto=format&fit=crop&w=300&q=80', tags: 'Best Choice,Healthy' },
    { name: 'Whole Milk (1L)', price: 75, category: 'Dairy', image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=300&q=80', tags: 'Essential' },
    { name: 'Brown Bread', price: 50, category: 'Bakery', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=300&q=80', tags: 'Budget Friendly' },
    { name: 'Farm Fresh Eggs (6pcs)', price: 55, category: 'Dairy', image: 'https://images.unsplash.com/photo-1506976785307-8732e854ad03?auto=format&fit=crop&w=300&q=80', tags: 'Protein' },
    { name: 'Basmati Rice (1kg)', price: 120, category: 'Grains', image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=300&q=80', tags: 'Premium' },
    { name: 'Tomatoes (1kg)', price: 40, category: 'Vegetables', image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=300&q=80', tags: 'Fresh' },
    { name: 'Potatoes (1kg)', price: 30, category: 'Vegetables', image: 'https://images.unsplash.com/photo-1518977676601-b53f82a6b696?auto=format&fit=crop&w=300&q=80', tags: 'Budget Friendly' },
    { name: 'Chicken Breast (500g)', price: 220, category: 'Meat', image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&w=300&q=80', tags: 'Protein' },
    { name: 'Cheddar Cheese', price: 150, category: 'Dairy', image: 'https://images.unsplash.com/photo-1618164436241-4473940d1f5c?auto=format&fit=crop&w=300&q=80', tags: 'Tasty' },
    { name: 'Green Apples (1kg)', price: 180, category: 'Fruits', image: 'https://images.unsplash.com/photo-1609780447631-05b93e5a78af?auto=format&fit=crop&w=300&q=80', tags: 'Healthy' },
    { name: 'Oats (500g)', price: 90, category: 'Grains', image: 'https://images.unsplash.com/photo-1517093725432-a9367132415a?auto=format&fit=crop&w=300&q=80', tags: 'Breakfast' },
    { name: 'Almonds (200g)', price: 250, category: 'Snacks', image: 'https://images.unsplash.com/photo-1508061253366-f7da158b6d46?auto=format&fit=crop&w=300&q=80', tags: 'Healthy Snack' },
  ];

  const insert = db.prepare('INSERT INTO products (name, price, category, image, tags) VALUES (@name, @price, @category, @image, @tags)');
  const insertMany = db.transaction((products) => {
    for (const product of products) insert.run(product);
  });
  insertMany(seedProducts);
}

export default db;
