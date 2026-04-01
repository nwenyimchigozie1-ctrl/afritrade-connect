# African Broker - B2B Commodity Trading Platform

A modern, responsive web platform connecting Nigerian exporters with international buyers. Built with Node.js, Express, and SQLite.

## 🌟 Features

- **Supplier Management**: Verified supplier network with KYC verification
- **Product Listings**: Browse 1000+ commodities from cashew to cocoa to minerals
- **Buyer Inquiries**: Direct communication between buyers and suppliers
- **Admin Dashboard**: Complete platform management and analytics
- **Secure Transactions**: Encrypted communications and secure documentation
- **WhatsApp Integration**: Quick contact via WhatsApp
- **Mobile Responsive**: Works on all devices
- **SEO Optimized**: Built for search engine visibility

## 📁 Project Structure

```
/workspace/
├── backend/
│   └── server.js          # Express.js API server
├── index.html             # Homepage
├── about.html             # About Us page
├── services.html          # Services overview
├── products.html          # Product listings
├── supplier-register.html # Supplier registration
├── contact.html           # Contact form
├── how-it-works.html      # Platform process guide
├── terms.html             # Terms & Conditions
├── privacy.html           # Privacy Policy
├── admin-login.html       # Admin portal login
├── admin-dashboard.html   # Admin dashboard
├── styles.css             # Main stylesheet
├── app.js                 # Frontend JavaScript
├── products.js            # Products page script
├── admin-login.js         # Admin login script
├── admin-dashboard.js     # Dashboard management
├── package.json           # Dependencies
└── database.db            # SQLite database (created on first run)
```

## 🚀 Technology Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Node.js, Express.js 4.18
- **Database**: SQLite3
- **Authentication**: JWT & bcryptjs
- **File Upload**: Multer
- **CORS**: Enabled for cross-origin requests

## 🔧 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation Steps

1. Install dependencies:
```bash
npm install
```

2. Start the server:
```bash
npm start
```

3. Access the application:
```
http://localhost:3000
```

## 📊 Database Schema

### Tables

**suppliers**
- id, company_name, contact_person, email, phone
- address, city, state, country, products
- kyc_status (pending/approved/rejected)
- kyc_document, created_at, updated_at

**buyers**
- id, company_name, contact_person, email, phone
- country, product_interest, inquiry, created_at

**products**
- id, supplier_id, product_name, category, description
- quantity, unit, price_per_unit, currency
- available (1/0), certifications, image_url, created_at

**inquiries**
- id, buyer_id, product_id, message, status, created_at

**admin_users**
- id, username, password, email, created_at

## 🔑 Default Admin Credentials

```
Username: admin
Password: admin123
```

## 📡 API Endpoints

### Public Endpoints
- `GET /api/products` - Get all available products
- `GET /api/products/category/:category` - Filter by category
- `GET /api/suppliers` - Get approved suppliers
- `POST /api/suppliers/register` - Register new supplier
- `POST /api/inquiries` - Submit buyer inquiry

### Admin Endpoints
- `POST /api/admin/login` - Admin login
- `GET /api/admin/stats` - Dashboard statistics
- `GET /api/admin/suppliers` - All suppliers
- `GET /api/admin/inquiries` - All inquiries
- `PUT /api/admin/inquiries/:id` - Update inquiry status
- `PUT /api/admin/suppliers/:id/kyc` - Approve/reject supplier

## 💼 Business Model

### Commission Rates
- **Standard Suppliers**: 3% per transaction
- **Premium Suppliers** (10+ deals): 2% per transaction
- **VIP Suppliers** (high volume): 1% per transaction
- **Buyers**: FREE (no platform fees)

## 🔐 Security Features

✓ KYC verification for all suppliers
✓ End-to-end encrypted communications
✓ Bcryptjs password hashing
✓ JWT authentication
✓ Secure file upload handling
✓ CORS protection
✓ SQL injection prevention

## 🌍 Supported Products

- Cashew nuts, cocoa beans, sesame seeds
- Rice, ginger, shea butter
- Iron ore, zinc, tin, barite
- Textiles, arts & crafts, processed foods

## 📱 Responsive Design

- Desktop, Tablet, Mobile optimized
- Works on all modern browsers

## 🎨 Color Scheme

- Primary Green: #10b981
- Secondary Green: #059669
- Accent Gold: #fbbf24

---

**Made for African Trade** | African Broker 2024