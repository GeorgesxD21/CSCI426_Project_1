import express from "express";
import mysql from "mysql2";
import cors from "cors";
import multer from "multer";
import path from "path";


const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createPool({
  connectionLimit: 5,
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'defaultdb',
  port: process.env.DB_PORT || 3306,
  connectTimeout: 20000,
  ssl: {
    rejectUnauthorized: false
  }
});

db.getConnection((err, connection) => {
  if (err) {
    console.error('❌ FATAL: Error connecting to database:', err.code, err.message);
  } else {
    console.log('✅ Successfully connected to MySQL Database via Pool');
    connection.release();
  }
});

app.get('/', (req, res) => {
  res.json("Hello! The TasteBuds Backend is running successfully.");
});

app.get('/api/menu', (req, res) => {
  const sql = "SELECT * FROM menu_items";
  db.query(sql, (err, data) => {
    if (err) {
      console.error("❌ DATABASE ERROR (Get Menu):", err.sqlMessage || err.code);
      return res.status(500).json({ error: "Database failed to fetch menu", details: err });
    }
    return res.json(data);
  });
});

app.post('/api/menu', (req, res) => {
  const sql = "INSERT INTO menu_items (`name`, `price`, `category`, `description`, `image`) VALUES (?, ?, ?, ?, ?)";
  const values = [req.body.name, req.body.price, req.body.category, req.body.description, req.body.image];
  db.query(sql, values, (err, data) => {
    if(err) {
      console.error("❌ DATABASE ERROR (Add Item):", err);
      return res.status(500).json(err);
    }
    return res.json("Item added successfully");
  });
});

app.put('/api/menu/:id', (req, res) => {
  const sql = "UPDATE menu_items SET `price` = ? WHERE id = ?";
  db.query(sql, [req.body.price, req.params.id], (err, data) => {
    if(err) return res.status(500).json(err);
    return res.json("Price updated");
  });
});

app.put('/api/menu/:id/hidden', (req, res) => {
  const sql = "UPDATE menu_items SET `hidden` = ? WHERE id = ?";
  db.query(sql, [req.body.hidden, req.params.id], (err, data) => {
    if(err) return res.status(500).json(err);
    return res.json("Visibility updated");
  });
});

app.post('/api/signup', (req, res) => {
  const sql = "INSERT INTO users (`full_name`, `email`, `password`) VALUES (?, ?, ?)";
  const values = [req.body.name, req.body.email, req.body.password];
  db.query(sql, values, (err, data) => {
    if(err) {
      console.error("❌ DATABASE ERROR (Signup):", err);
      return res.status(500).json(err);
    }
    return res.json("User registered");
  });
});

app.post('/api/login', (req, res) => {
  const sql = "SELECT * FROM users WHERE email = ? AND password = ?";
  db.query(sql, [req.body.email, req.body.password], (err, data) => {
    if(err) {
      console.error("❌ DATABASE ERROR (Login):", err);
      return res.status(500).json(err);
    }
    if(data.length > 0) {
      return res.json(data[0]);
    } else {
      return res.status(401).json("Invalid credentials");
    }
  });
});

app.post('/api/orders', (req, res) => {
  const sql = "INSERT INTO orders (`user_id`, `total`, `status`) VALUES (?, ?, ?)";
  const values = [req.body.userId, req.body.total, 'Pending'];
  db.query(sql, values, (err, data) => {
    if(err) {
      console.error("❌ DATABASE ERROR (Place Order):", err);
      return res.status(500).json(err);
    }
    return res.json("Order placed");
  });
});

app.get('/api/orders', (req, res) => {
  const sql = "SELECT orders.*, users.email FROM orders JOIN users ON orders.user_id = users.id";
  db.query(sql, (err, data) => {
    if(err) return res.status(500).json(err);
    return res.json(data);
  });
});

app.put('/api/orders/:id', (req, res) => {
  const sql = "UPDATE orders SET `status` = ? WHERE id = ?";
  const status = req.body.status;
  const id = req.params.id;

  db.query(sql, [status, id], (err, data) => {
    if(err) {
      console.error("Database Error:", err);
      return res.status(500).json(err);
    }
    return res.json("Status updated");
  });
});

app.post('/api/messages', (req, res) => {
  const sql = "INSERT INTO messages (`name`, `email`, `message`) VALUES (?, ?, ?)";
  const values = [req.body.name, req.body.email, req.body.message];
  db.query(sql, values, (err, data) => {
    if(err) return res.status(500).json(err);
    return res.json("Message sent");
  });
});

app.get('/api/messages', (req, res) => {
  const sql = "SELECT * FROM messages";
  db.query(sql, (err, data) => {
    if(err) return res.status(500).json(err);
    return res.json(data);
  });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
