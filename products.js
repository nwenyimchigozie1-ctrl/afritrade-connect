// Products Page Script
const API_URL = 'http://localhost:3000';

let allProducts = [];

document.addEventListener('DOMContentLoaded', () => {
  loadProducts();
  setupFilters();
});

function loadProducts() {
  const productsGrid = document.getElementById('products-grid');
  productsGrid.innerHTML = '<div class="loading">Loading products...</div>';
  
  fetch(`${API_URL}/api/products`)
    .then(res => res.json())
    .then(products => {
      allProducts = products;
      renderProducts(products);
    })
    .catch(error => {
      console.error('Error loading products:', error);
      productsGrid.innerHTML = '<div class="error">Error loading products. Please refresh the page.</div>';
    });
}

function renderProducts(products) {
  const productsGrid = document.getElementById('products-grid');
  
  if (products.length === 0) {
    productsGrid.innerHTML = '<div class="no-products" style="grid-column: 1/-1; text-align: center; padding: 40px;"><p>No products found matching your criteria.</p></div>';
    return;
  }
  
  productsGrid.innerHTML = products.map(product => `
    <div class="product-card">
      <div class="product-image" style="background: linear-gradient(135deg, #10b981, #059669); height: 200px; display: flex; align-items: center; justify-content: center; color: white; font-size: 3rem;">
        📦
      </div>
      <div class="product-info">
        <h3>${product.product_name}</h3>
        <p class="product-meta"><strong>Category:</strong> ${product.category || 'General'}</p>
        <p class="product-meta"><strong>Supplier:</strong> ${product.company_name}</p>
        <p class="product-meta"><strong>Available:</strong> ${product.quantity} ${product.unit}</p>
        <p class="product-price">$${parseFloat(product.price_per_unit).toFixed(2)}/${product.unit}</p>
        <p class="product-meta" style="margin-top: 10px; color: #059669;"><strong>✓ Certified</strong></p>
        <div style="margin-top: 15px; display: flex; gap: 10px;">
          <a href="contact.html" class="btn btn-primary" style="flex: 1; text-align: center;">Get Quote</a>
          <a href="https://wa.me/${product.phone.replace(/\D/g, '')}?text=Hi%20I'm%20interested%20in%20${encodeURIComponent(product.product_name)}" target="_blank" class="btn btn-secondary" style="flex: 1; text-align: center;">WhatsApp</a>
        </div>
      </div>
    </div>
  `).join('');
}

function setupFilters() {
  // Category filter
  const categoryRadios = document.querySelectorAll('input[name="category"]');
  categoryRadios.forEach(radio => {
    radio.addEventListener('change', applyFilters);
  });
  
  // Price range
  const priceRange = document.querySelector('.price-range');
  if (priceRange) {
    priceRange.addEventListener('change', (e) => {
      document.querySelector('.price-display').textContent = e.target.value;
      applyFilters();
    });
  }
  
  // Quantity filters
  const quantityCheckboxes = document.querySelectorAll('.quantity-filter');
  quantityCheckboxes.forEach(checkbox => {
    checkbox.addEventListener('change', applyFilters);
  });
  
  // Sort options
  const sortSelect = document.getElementById('sort-select');
  if (sortSelect) {
    sortSelect.addEventListener('change', applyFilters);
  }
}

function applyFilters() {
  let filtered = [...allProducts];
  
  // Category filter
  const selectedCategory = document.querySelector('input[name="category"]:checked').value;
  if (selectedCategory !== 'all') {
    filtered = filtered.filter(p => p.category === selectedCategory);
  }
  
  // Price filter
  const maxPrice = parseFloat(document.querySelector('.price-range').value);
  filtered = filtered.filter(p => parseFloat(p.price_per_unit) <= maxPrice);
  
  // Quantity filter
  const selectedQuantities = Array.from(document.querySelectorAll('.quantity-filter:checked')).map(cb => cb.value);
  if (selectedQuantities.length > 0) {
    filtered = filtered.filter(p => {
      const qty = parseFloat(p.quantity);
      return selectedQuantities.some(q => {
        if (q === 'small') return qty < 100;
        if (q === 'medium') return qty >= 100 && qty <= 500;
        if (q === 'large') return qty > 500;
      });
    });
  }
  
  // Sorting
  const sortOption = document.getElementById('sort-select').value;
  switch (sortOption) {
    case 'price-low':
      filtered.sort((a, b) => parseFloat(a.price_per_unit) - parseFloat(b.price_per_unit));
      break;
    case 'price-high':
      filtered.sort((a, b) => parseFloat(b.price_per_unit) - parseFloat(a.price_per_unit));
      break;
    case 'newest':
    default:
      filtered.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  }
  
  renderProducts(filtered);
}

// Sample data if API fails
function loadSampleProducts() {
  const sampleData = [
    {
      id: 1,
      product_name: 'Premium Cashew Nuts',
      category: 'agriculture',
      quantity: '500',
      unit: 'tons',
      price_per_unit: 2500,
      company_name: 'Delta Agro Export',
      phone: '+2349012345678',
      certifications: 'ISO 9001, FSSC 22000',
      created_at: new Date().toISOString()
    },
    {
      id: 2,
      product_name: 'Premium Cocoa Beans',
      category: 'agriculture',
      quantity: '250',
      unit: 'tons',
      price_per_unit: 3200,
      company_name: 'Ondo Cocoa Producers',
      phone: '+2349876543210',
      certifications: 'ISO 9001, FDA Approved',
      created_at: new Date().toISOString()
    },
    {
      id: 3,
      product_name: 'Sesame Seeds (White)',
      category: 'agriculture',
      quantity: '100',
      unit: 'tons',
      price_per_unit: 1800,
      company_name: 'Northern Seeds Ltd',
      phone: '+2349012345678',
      certifications: 'ISO 9001, ECOWAS',
      created_at: new Date().toISOString()
    },
    {
      id: 4,
      product_name: 'Iron Ore (Hematite)',
      category: 'minerals',
      quantity: '1000',
      unit: 'tons',
      price_per_unit: 850,
      company_name: 'Plateau Mining Corp',
      phone: '+2349876543210',
      certifications: 'ISO 9001, Mining License',
      created_at: new Date().toISOString()
    }
  ];
  
  allProducts = sampleData;
  renderProducts(sampleData);
}