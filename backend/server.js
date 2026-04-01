const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const multer = require('multer');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json({ limit: '50mb' }));
app.use(bodyParser.urlencoded({ limit: '50mb', extended: true }));
app.use(express.static(path.join(__dirname, '../')));

// File upload configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../uploads'));
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ storage });

// Database initialization
const db = new sqlite3.Database(path.join(__dirname, '../database.db'), (err) => {
  if (err) console.error('Database error:', err);
  else console.log('Connected to SQLite database');
});

// Create tables
const initDatabase = () => {
  db.serialize(() => {
    // Suppliers table
    db.run(`
      CREATE TABLE IF NOT EXISTS suppliers (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        company_name TEXT NOT NULL,
        contact_person TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        phone TEXT NOT NULL,
        address TEXT,
        city TEXT,
        state TEXT,
        country TEXT,
        products TEXT,
        kyc_status TEXT DEFAULT 'pending',
        kyc_document TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Buyers table
    db.run(`
      CREATE TABLE IF NOT EXISTS buyers (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        company_name TEXT NOT NULL,
        contact_person TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        phone TEXT NOT NULL,
        country TEXT,
        product_interest TEXT,
        inquiry TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Products/Listings table
    db.run(`
      CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        supplier_id INTEGER,
        product_name TEXT NOT NULL,
        category TEXT,
        description TEXT,
        quantity TEXT,
        unit TEXT,
        price_per_unit REAL,
        currency TEXT DEFAULT 'USD',
        available BOOLEAN DEFAULT 1,
        certifications TEXT,
        image_url TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY(supplier_id) REFERENCES suppliers(id)
      )
    `);

    // Inquiries table
    db.run(`
      CREATE TABLE IF NOT EXISTS inquiries (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        buyer_id INTEGER,
        product_id INTEGER,
        message TEXT,
        status TEXT DEFAULT 'new',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY(buyer_id) REFERENCES buyers(id),
        FOREIGN KEY(product_id) REFERENCES products(id)
      )
    `);

    // Admin users table
    db.run(`
      CREATE TABLE IF NOT EXISTS admin_users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `, () => {
      // Create default admin user
      const defaultPassword = 'admin123';
      bcrypt.hash(defaultPassword, 10, (err, hashedPassword) => {
        if (!err) {
          db.run(`INSERT OR IGNORE INTO admin_users (username, password, email) VALUES (?, ?, ?)`,
            ['admin', hashedPassword, 'admin@africanbroker.com']);
        }
      });
    });

    console.log('Database tables initialized');
  });
};

initDatabase();

// Routes

// GET all suppliers
app.get('/api/suppliers', (req, res) => {
  db.all('SELECT * FROM suppliers WHERE kyc_status = ?', ['approved'], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// GET all products
app.get('/api/products', (req, res) => {
  db.all(`
    SELECT p.*, s.company_name, s.email, s.phone 
    FROM products p 
    JOIN suppliers s ON p.supplier_id = s.id 
    WHERE p.available = 1
  `, (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// GET products by category
app.get('/api/products/category/:category', (req, res) => {
  const { category } = req.params;
  db.all(`
    SELECT p.*, s.company_name, s.email, s.phone 
    FROM products p 
    JOIN suppliers s ON p.supplier_id = s.id 
    WHERE p.category = ? AND p.available = 1
  `, [category], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// POST new supplier registration
app.post('/api/suppliers/register', (req, res) => {
  const { company_name, contact_person, email, phone, address, city, state, country, products } = req.body;
  
  db.run(`
    INSERT INTO suppliers (company_name, contact_person, email, phone, address, city, state, country, products)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `, [company_name, contact_person, email, phone, address, city, state, country, products],
  function(err) {
    if (err) return res.status(400).json({ error: 'Email already registered' });
    res.status(201).json({ id: this.lastID, message: 'Registration submitted. Awaiting KYC verification.' });
  });
});

// POST buyer inquiry
app.post('/api/inquiries', (req, res) => {
  const { company_name, contact_person, email, phone, country, product_interest, message } = req.body;
  
  db.run(`
    INSERT INTO buyers (company_name, contact_person, email, phone, country, product_interest, inquiry)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `, [company_name, contact_person, email, phone, country, product_interest, message],
  function(err) {
    if (err) return res.status(400).json({ error: err.message });
    res.status(201).json({ id: this.lastID, message: 'Inquiry received. We will contact you shortly.' });
  });
});

// POST product listing
app.post('/api/products', (req, res) => {
  const { supplier_id, product_name, category, description, quantity, unit, price_per_unit, currency, certifications } = req.body;
  
  db.run(`
    INSERT INTO products (supplier_id, product_name, category, description, quantity, unit, price_per_unit, currency, certifications)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `, [supplier_id, product_name, category, description, quantity, unit, price_per_unit, currency, certifications],
  function(err) {
    if (err) return res.status(400).json({ error: err.message });
    res.status(201).json({ id: this.lastID, message: 'Product listing created' });
  });
});

// POST file upload for KYC
app.post('/api/suppliers/:id/kyc-upload', upload.single('document'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
  
  const fileName = req.file.filename;
  db.run('UPDATE suppliers SET kyc_document = ? WHERE id = ?', [fileName, req.params.id], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Document uploaded successfully', document: fileName });
  });
});

// Admin login
app.post('/api/admin/login', (req, res) => {
  const { username, password } = req.body;
  
  db.get('SELECT * FROM admin_users WHERE username = ?', [username], (err, user) => {
    if (err || !user) return res.status(401).json({ error: 'Invalid credentials' });
    
    bcrypt.compare(password, user.password, (err, isMatch) => {
      if (err || !isMatch) return res.status(401).json({ error: 'Invalid credentials' });
      
      const token = jwt.sign({ id: user.id, username: user.username }, 'SECRET_KEY', { expiresIn: '7d' });
      res.json({ token, message: 'Login successful' });
    });
  });
});

// GET admin dashboard stats
app.get('/api/admin/stats', (req, res) => {
  const stats = {};
  
  db.get('SELECT COUNT(*) as count FROM suppliers', (err, supplierCount) => {
    stats.suppliers = supplierCount ? supplierCount.count : 0;
    
    db.get('SELECT COUNT(*) as count FROM buyers', (err, buyerCount) => {
      stats.buyers = buyerCount ? buyerCount.count : 0;
      
      db.get('SELECT COUNT(*) as count FROM products', (err, productCount) => {
        stats.products = productCount ? productCount.count : 0;
        
        db.get('SELECT COUNT(*) as count FROM inquiries WHERE status = ?', ['new'], (err, inquiryCount) => {
          stats.pending_inquiries = inquiryCount ? inquiryCount.count : 0;
          res.json(stats);
        });
      });
    });
  });
});

// GET all inquiries for admin
app.get('/api/admin/inquiries', (req, res) => {
  db.all(`
    SELECT i.*, b.company_name, b.email, p.product_name 
    FROM inquiries i 
    JOIN buyers b ON i.buyer_id = b.id 
    LEFT JOIN products p ON i.product_id = p.id
    ORDER BY i.created_at DESC
  `, (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// UPDATE inquiry status
app.put('/api/admin/inquiries/:id', (req, res) => {
  const { status } = req.body;
  db.run('UPDATE inquiries SET status = ? WHERE id = ?', [status, req.params.id], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Inquiry updated' });
  });
});

// GET all suppliers for admin (including pending)
app.get('/api/admin/suppliers', (req, res) => {
  db.all('SELECT * FROM suppliers ORDER BY created_at DESC', (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// UPDATE supplier KYC status
app.put('/api/admin/suppliers/:id/kyc', (req, res) => {
  const { kyc_status } = req.body;
  db.run('UPDATE suppliers SET kyc_status = ? WHERE id = ?', [kyc_status, req.params.id], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Supplier KYC status updated' });
  });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server running' });
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on http://0.0.0.0:${PORT}`);
  console.log('Default admin credentials: admin / admin123');
});