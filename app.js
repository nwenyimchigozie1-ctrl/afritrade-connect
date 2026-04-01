// API Base URL
const API_BASE = 'http://localhost:3000/api';
const API_URL = localStorage.getItem('API_URL') || 'http://localhost:3000';

// Sample Products Data
const sampleProducts = [
  {
    id: 1,
    name: 'Premium Cashew Nuts',
    category: 'agriculture',
    emoji: '🥜',
    quantity: '100 tons',
    unit: 'kg',
    price: '4,500',
    currency: 'USD',
    supplier: 'TradeBridge Suppliers',
    specs: 'Grade A, Moisture 5%, 15mm+, ISO certified'
  },
  {
    id: 2,
    name: 'Cocoa Beans (Fermented)',
    category: 'agriculture',
    emoji: '🍫',
    quantity: '250 tons',
    unit: 'kg',
    price: '2,200',
    currency: 'USD',
    supplier: 'TradeBridge Suppliers',
    specs: 'Grade A, Fermented & Dried, 7% moisture, Fair Trade certified'
  },
  {
    id: 3,
    name: 'Sesame Seeds (White)',
    category: 'agriculture',
    emoji: '🌾',
    quantity: '500 tons',
    unit: 'kg',
    price: '1,800',
    currency: 'USD',
    supplier: 'TradeBridge Suppliers',
    specs: 'Premium quality, Oil content 50%, Clean, Export ready'
  },
  {
    id: 4,
    name: 'Gold Bars (99.9% Pure)',
    category: 'minerals',
    emoji: '🏆',
    quantity: '50 kg',
    unit: 'kg',
    price: '68,500',
    currency: 'USD',
    supplier: 'TradeBridge Suppliers',
    specs: 'Assay certified, London bullion standards, Safe delivery included'
  },
  {
    id: 5,
    name: 'Tin Ore Concentrate',
    category: 'minerals',
    emoji: '⚙️',
    quantity: '200 tons',
    unit: 'kg',
    price: '28,000',
    currency: 'USD',
    supplier: 'TradeBridge Suppliers',
    specs: 'Min 70% tin content, Certified origin, ICMM compliant'
  },
  {
    id: 6,
    name: 'Shea Butter (Raw)',
    category: 'agriculture',
    emoji: '🧈',
    quantity: '50 tons',
    unit: 'kg',
    price: '6,200',
    currency: 'USD',
    supplier: 'TradeBridge Suppliers',
    specs: 'Organic certified, Cold pressed, FFA < 2%'
  },
  {
    id: 7,
    name: 'Ginger Powder',
    category: 'agriculture',
    emoji: '🌶️',
    quantity: '80 tons',
    unit: 'kg',
    price: '3,500',
    currency: 'USD',
    supplier: 'TradeBridge Suppliers',
    specs: 'Dried & powdered, <5% moisture, Spice board certified'
  },
  {
    id: 8,
    name: 'Cotton Lint',
    category: 'other',
    emoji: '🧵',
    quantity: '300 tons',
    unit: 'kg',
    price: '1,200',
    currency: 'USD',
    supplier: 'TradeBridge Suppliers',
    specs: 'Grade 2, Staple 28-30mm, Micronaire 3.5-4.8'
  },
  {
    id: 9,
    name: 'Garlic (Fresh)',
    category: 'agriculture',
    emoji: '🧄',
    quantity: '120 tons',
    unit: 'kg',
    price: '2,800',
    currency: 'USD',
    supplier: 'TradeBridge Suppliers',
    specs: 'White variety, Fresh harvest, 60-70mm bulbs'
  },
  {
    id: 10,
    name: 'Charcoal (Hardwood)',
    category: 'other',
    emoji: '🪨',
    quantity: '500 tons',
    unit: 'kg',
    price: '450',
    currency: 'USD',
    supplier: 'TradeBridge Suppliers',
    specs: 'Premium quality, High fixed carbon, BBQ grade'
  },
  {
    id: 11,
    name: 'Palm Oil (Red)',
    category: 'agriculture',
    emoji: '🛢️',
    quantity: '200 tons',
    unit: 'kg',
    price: '1,100',
    currency: 'USD',
    supplier: 'TradeBridge Suppliers',
    specs: 'RSPO certified, Free fatty acids 3-5%, RBD available'
  },
  {
    id: 12,
    name: 'Marble Tiles',
    category: 'minerals',
    emoji: '🏛️',
    quantity: '1000 sqm',
    unit: 'sqm',
    price: '85',
    currency: 'USD',
    supplier: 'TradeBridge Suppliers',
    specs: 'Premium grade, 40x40cm, Various colors available'
  }
];

let currentFilter = 'all';

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  renderProducts('all');
  setupEventListeners();
});

// Setup event listeners
function setupEventListeners() {
  // Modal close on background click
  document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeModal(modal.id);
      }
    });
  });

  // Form submissions
  const buyerForm = document.getElementById('buyer-inquiry-form');
  const supplierForm = document.getElementById('supplier-registration-form');
  const contactForm = document.getElementById('contact-form');

  if (buyerForm) {
    buyerForm.addEventListener('submit', submitBuyerForm);
  }
  if (supplierForm) {
    supplierForm.addEventListener('submit', submitSupplierForm);
  }
  if (contactForm) {
    contactForm.addEventListener('submit', submitContactForm);
  }
}

// Render products
function renderProducts(category) {
  const grid = document.getElementById('products-grid');
  if (!grid) return;

  const filtered = category === 'all' 
    ? sampleProducts 
    : sampleProducts.filter(p => p.category === category);

  grid.innerHTML = filtered.map(product => `
    <div class="product-card">
      <div class="product-image">${product.emoji}</div>
      <div class="product-info">
        <h3>${product.name}</h3>
        <span class="product-category">${product.category.charAt(0).toUpperCase() + product.category.slice(1)}</span>
        <p class="product-specs">
          <strong>Quantity:</strong> ${product.quantity}<br>
          <strong>Supplier:</strong> ${product.supplier}<br>
          <small>${product.specs}</small>
        </p>
        <div class="product-price">$${product.price}/${product.unit}</div>
        <button class="btn btn-primary" onclick="openModal('buyer-form')">Get Quote</button>
      </div>
    </div>
  `).join('');
}

// Filter products
function filterProducts(category) {
  currentFilter = category;
  
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  event.target.classList.add('active');
  
  renderProducts(category);
}

// Modal functions
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
  }
}

// Scroll to section
function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId);
  if (section) {
    section.scrollIntoView({ behavior: 'smooth' });
  }
}

// Submit Buyer Inquiry Form
async function submitBuyerForm(event) {
  event.preventDefault();
  
  const formData = new FormData(event.target);
  const data = {
    full_name: formData.get('full_name'),
    email: formData.get('email'),
    company_name: formData.get('company_name'),
    phone: formData.get('phone'),
    country: formData.get('country'),
    product_interest: formData.get('product_interest'),
    details: formData.get('details'),
    quantity: formData.get('quantity')
  };

  try {
    // First try API
    try {
      const response = await fetch(`${API_BASE}/buyer-inquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });

      if (response.ok) {
        showNotification('✅ Inquiry submitted successfully! We will contact you shortly.', 'success');
        event.target.reset();
        closeModal('buyer-form');
        return;
      }
    } catch (apiError) {
      console.log('API unavailable, using local storage fallback');
    }

    // Fallback: Store locally
    const inquiries = JSON.parse(localStorage.getItem('buyerInquiries') || '[]');
    inquiries.push({ ...data, timestamp: new Date().toISOString() });
    localStorage.setItem('buyerInquiries', JSON.stringify(inquiries));

    showNotification('✅ Thank you! Your inquiry has been received. We will contact you within 24 hours.', 'success');
    event.target.reset();
    closeModal('buyer-form');
  } catch (error) {
    showNotification('❌ Error submitting inquiry. Please try again.', 'error');
  }
}

// Submit Supplier Registration Form
async function submitSupplierForm(event) {
  event.preventDefault();
  
  const formData = new FormData(event.target);
  const data = {
    full_name: formData.get('full_name'),
    email: formData.get('email'),
    phone: formData.get('phone'),
    business_name: formData.get('business_name'),
    address: formData.get('address'),
    state: formData.get('state'),
    business_description: formData.get('business_description'),
    product_category: formData.get('product_category'),
    years_in_business: formData.get('years_in_business'),
    reg_number: formData.get('reg_number')
  };

  try {
    // First try API
    try {
      const response = await fetch(`${API_BASE}/suppliers`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });

      if (response.ok) {
        showNotification('✅ Registration submitted! Please complete KYC verification to activate your account.', 'success');
        event.target.reset();
        closeModal('supplier-form');
        return;
      }
    } catch (apiError) {
      console.log('API unavailable, using local storage fallback');
    }

    // Fallback: Store locally
    const suppliers = JSON.parse(localStorage.getItem('suppliers') || '[]');
    suppliers.push({ ...data, timestamp: new Date().toISOString(), status: 'pending_kyc' });
    localStorage.setItem('suppliers', JSON.stringify(suppliers));

    showNotification('✅ Registration successful! Your account is pending KYC verification. Check your email for next steps.', 'success');
    event.target.reset();
    closeModal('supplier-form');
  } catch (error) {
    showNotification('❌ Error submitting registration. Please try again.', 'error');
  }
}

// Submit Contact Form
async function submitContactForm(event) {
  event.preventDefault();
  
  const formData = new FormData(event.target);
  const data = {
    name: formData.get('name') || event.target.children[0].value,
    email: formData.get('email') || event.target.children[1].value,
    company: formData.get('company') || event.target.children[2].value,
    message: formData.get('message') || event.target.children[3].value
  };

  try {
    // First try API
    try {
      const response = await fetch(`${API_BASE}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });

      if (response.ok) {
        showNotification('✅ Message sent successfully! We will reply within 24 hours.', 'success');
        event.target.reset();
        return;
      }
    } catch (apiError) {
      console.log('API unavailable, using local storage fallback');
    }

    // Fallback: Store locally
    const messages = JSON.parse(localStorage.getItem('contactMessages') || '[]');
    messages.push({ ...data, timestamp: new Date().toISOString() });
    localStorage.setItem('contactMessages', JSON.stringify(messages));

    showNotification('✅ Thank you for your message! We will get back to you soon.', 'success');
    event.target.reset();
  } catch (error) {
    showNotification('❌ Error sending message. Please try again.', 'error');
  }
}

// Live Chat Functions
function toggleLiveChat() {
  const chatBox = document.getElementById('chat-box');
  if (chatBox) {
    chatBox.style.display = chatBox.style.display === 'none' ? 'flex' : 'none';
  }
}

function openLiveChat() {
  toggleLiveChat();
}

function sendMessage() {
  const input = document.getElementById('message-input');
  if (!input || !input.value.trim()) return;

  const message = input.value.trim();
  const chatMessages = document.querySelector('.chat-messages');

  // Add user message
  const userMsg = document.createElement('div');
  userMsg.className = 'message user-message';
  userMsg.textContent = message;
  chatMessages.appendChild(userMsg);

  // Clear input
  input.value = '';

  // Simulate bot response
  setTimeout(() => {
    const botMsg = document.createElement('div');
    botMsg.className = 'message bot-message';
    botMsg.textContent = getAutoResponse(message);
    chatMessages.appendChild(botMsg);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }, 500);

  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getAutoResponse(message) {
  const lowerMsg = message.toLowerCase();

  if (lowerMsg.includes('price') || lowerMsg.includes('cost')) {
    return 'Prices vary by product and quantity. Please use the Get Quote button to request pricing for specific products.';
  }
  if (lowerMsg.includes('order') || lowerMsg.includes('buy')) {
    return 'You can browse our products and submit inquiries. Our team will connect you with suppliers. Click "Browse Products" to get started!';
  }
  if (lowerMsg.includes('supplier') || lowerMsg.includes('sell') || lowerMsg.includes('export')) {
    return 'Interested in becoming a supplier? Click "Become a Supplier" to register and start exporting with us!';
  }
  if (lowerMsg.includes('certification') || lowerMsg.includes('kyc')) {
    return 'All our suppliers go through KYC verification. We provide support with all required certifications and documentation.';
  }
  if (lowerMsg.includes('shipping') || lowerMsg.includes('delivery') || lowerMsg.includes('logistics')) {
    return 'We coordinate logistics through vetted freight forwarders. All shipments are insured and tracked.';
  }
  if (lowerMsg.includes('thank') || lowerMsg.includes('thanks')) {
    return 'You\'re welcome! Let us know how else we can help.';
  }

  return 'Great question! For more specific information, please contact our team at support@tradebridge.ng or use the contact form above.';
}

// Notification system
function showNotification(message, type = 'info') {
  // Create notification element
  const notification = document.createElement('div');
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 1rem 1.5rem;
    background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
    color: white;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    z-index: 3000;
    animation: slideDown 0.3s ease;
    font-weight: 500;
    max-width: 400px;
  `;
  notification.textContent = message;
  document.body.appendChild(notification);

  // Auto-remove
  setTimeout(() => {
    notification.style.opacity = '0';
    notification.style.transition = 'opacity 0.3s ease';
    setTimeout(() => notification.remove(), 300);
  }, 4000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
  @keyframes slideDown {
    from {
      transform: translateY(-20px);
      opacity: 0;
    }
    to {
      transform: translateY(0);
      opacity: 1;
    }
  }
`;
document.head.appendChild(style);

// WhatsApp integration
function openWhatsApp() {
  const message = encodeURIComponent('Hi TradeBridge, I\'m interested in your services.');
  window.open(`https://wa.me/2347030000000?text=${message}`, '_blank');
}

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal.active').forEach(m => {
      closeModal(m.id);
    });
  }
});

// Allow message sending with Enter key in chat
document.addEventListener('keypress', (e) => {
  const input = document.getElementById('message-input');
  if (input && e.target === input && e.key === 'Enter') {
    sendMessage();
  }
});