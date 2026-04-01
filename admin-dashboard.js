// Admin Dashboard Script
const API_URL = 'http://localhost:3000';

// Check authentication on load
document.addEventListener('DOMContentLoaded', () => {
  const token = localStorage.getItem('admin_token');
  if (!token) {
    window.location.href = 'admin-login.html';
    return;
  }
  
  loadDashboardData();
  setupSectionNavigation();
});

// Setup navigation between sections
function setupSectionNavigation() {
  const navItems = document.querySelectorAll('.nav-item:not(.logout)');
  
  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const section = item.getAttribute('data-section');
      switchSection(section);
    });
  });
}

// Switch between sections
function switchSection(sectionName) {
  // Hide all sections
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-item:not(.logout)').forEach(n => n.classList.remove('active'));
  
  // Show selected section
  const section = document.getElementById(sectionName);
  if (section) {
    section.classList.add('active');
  }
  
  // Mark nav item as active
  document.querySelector(`[data-section="${sectionName}"]`).classList.add('active');
  
  // Load data for specific sections
  if (sectionName === 'suppliers') loadSuppliers();
  if (sectionName === 'inquiries') loadInquiries();
  if (sectionName === 'buyers') loadBuyers();
  if (sectionName === 'products') loadProducts();
}

// Load Dashboard Stats
function loadDashboardData() {
  fetch(`${API_URL}/api/admin/stats`)
    .then(res => res.json())
    .then(stats => {
      document.getElementById('stat-suppliers').textContent = stats.suppliers || 0;
      document.getElementById('stat-buyers').textContent = stats.buyers || 0;
      document.getElementById('stat-products').textContent = stats.products || 0;
      document.getElementById('stat-inquiries').textContent = stats.pending_inquiries || 0;
    })
    .catch(error => console.error('Error loading stats:', error));
}

// Load Suppliers
function loadSuppliers() {
  const suppliersList = document.getElementById('suppliers-list');
  suppliersList.innerHTML = '<tr><td colspan="7" style="text-align: center;">Loading...</td></tr>';
  
  fetch(`${API_URL}/api/admin/suppliers`)
    .then(res => res.json())
    .then(suppliers => {
      if (suppliers.length === 0) {
        suppliersList.innerHTML = '<tr><td colspan="7" style="text-align: center;">No suppliers yet</td></tr>';
        return;
      }
      
      suppliersList.innerHTML = suppliers.map(supplier => `
        <tr>
          <td>${supplier.company_name}</td>
          <td>${supplier.contact_person}</td>
          <td>${supplier.email}</td>
          <td>${supplier.phone}</td>
          <td>
            <span style="padding: 5px 10px; border-radius: 4px; font-size: 0.9rem; background: ${getStatusColor(supplier.kyc_status)}; color: white;">
              ${supplier.kyc_status}
            </span>
          </td>
          <td>${new Date(supplier.created_at).toLocaleDateString()}</td>
          <td>
            <button onclick="updateSupplierKYC(${supplier.id}, 'approved')" class="btn btn-primary" style="padding: 5px 10px; font-size: 0.85rem;">Approve</button>
            <button onclick="updateSupplierKYC(${supplier.id}, 'rejected')" class="btn btn-secondary" style="padding: 5px 10px; font-size: 0.85rem;">Reject</button>
          </td>
        </tr>
      `).join('');
    })
    .catch(error => {
      console.error('Error loading suppliers:', error);
      suppliersList.innerHTML = '<tr><td colspan="7" style="color: red; text-align: center;">Error loading suppliers</td></tr>';
    });
}

// Load Inquiries
function loadInquiries() {
  const inquiriesList = document.getElementById('inquiries-list');
  inquiriesList.innerHTML = '<tr><td colspan="7" style="text-align: center;">Loading...</td></tr>';
  
  fetch(`${API_URL}/api/admin/inquiries`)
    .then(res => res.json())
    .then(inquiries => {
      if (inquiries.length === 0) {
        inquiriesList.innerHTML = '<tr><td colspan="7" style="text-align: center;">No inquiries yet</td></tr>';
        return;
      }
      
      inquiriesList.innerHTML = inquiries.map(inquiry => `
        <tr>
          <td>${inquiry.company_name}</td>
          <td>${inquiry.product_name || 'General'}</td>
          <td>${inquiry.email}</td>
          <td>${inquiry.message.substring(0, 50)}...</td>
          <td>
            <select onchange="updateInquiryStatus(${inquiry.id}, this.value)" style="padding: 5px;">
              <option value="new" ${inquiry.status === 'new' ? 'selected' : ''}>New</option>
              <option value="responded" ${inquiry.status === 'responded' ? 'selected' : ''}>Responded</option>
              <option value="resolved" ${inquiry.status === 'resolved' ? 'selected' : ''}>Resolved</option>
            </select>
          </td>
          <td>${new Date(inquiry.created_at).toLocaleDateString()}</td>
          <td>
            <button onclick="viewInquiry(${inquiry.id})" class="btn btn-primary" style="padding: 5px 10px; font-size: 0.85rem;">View</button>
          </td>
        </tr>
      `).join('');
    })
    .catch(error => {
      console.error('Error loading inquiries:', error);
      inquiriesList.innerHTML = '<tr><td colspan="7" style="color: red; text-align: center;">Error loading inquiries</td></tr>';
    });
}

// Load Buyers
function loadBuyers() {
  const buyersList = document.getElementById('buyers-list');
  buyersList.innerHTML = '<tr><td colspan="7" style="text-align: center;">Loading...</td></tr>';
  
  // Since we don't have a separate buyers endpoint, we'll show sample data
  fetch(`${API_URL}/api/admin/stats`)
    .then(res => res.json())
    .then(stats => {
      buyersList.innerHTML = `
        <tr style="background: #f3f4f6;">
          <td colspan="7" style="text-align: center; padding: 20px;">
            Total registered buyers: ${stats.buyers || 0}
          </td>
        </tr>
      `;
    })
    .catch(error => {
      console.error('Error loading buyers:', error);
    });
}

// Load Products
function loadProducts() {
  const productsList = document.getElementById('products-list');
  productsList.innerHTML = '<tr><td colspan="7" style="text-align: center;">Loading...</td></tr>';
  
  fetch(`${API_URL}/api/products`)
    .then(res => res.json())
    .then(products => {
      if (products.length === 0) {
        productsList.innerHTML = '<tr><td colspan="7" style="text-align: center;">No products listed</td></tr>';
        return;
      }
      
      productsList.innerHTML = products.map(product => `
        <tr>
          <td>${product.product_name}</td>
          <td>${product.company_name}</td>
          <td>${product.category || 'General'}</td>
          <td>${product.quantity} ${product.unit}</td>
          <td>$${parseFloat(product.price_per_unit).toFixed(2)}</td>
          <td>
            <span style="padding: 5px 10px; border-radius: 4px; font-size: 0.9rem; background: #10b981; color: white;">
              Active
            </span>
          </td>
          <td>
            <button onclick="deleteProduct(${product.id})" class="btn btn-secondary" style="padding: 5px 10px; font-size: 0.85rem;">Remove</button>
          </td>
        </tr>
      `).join('');
    })
    .catch(error => {
      console.error('Error loading products:', error);
      productsList.innerHTML = '<tr><td colspan="7" style="color: red; text-align: center;">Error loading products</td></tr>';
    });
}

// Helper Functions
function getStatusColor(status) {
  switch (status) {
    case 'approved':
      return '#10b981';
    case 'pending':
      return '#f59e0b';
    case 'rejected':
      return '#ef4444';
    default:
      return '#6b7280';
  }
}

function updateSupplierKYC(supplierId, newStatus) {
  if (!confirm(`Are you sure you want to ${newStatus} this supplier?`)) return;
  
  fetch(`${API_URL}/api/admin/suppliers/${supplierId}/kyc`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ kyc_status: newStatus })
  })
    .then(res => res.json())
    .then(data => {
      alert(data.message);
      loadSuppliers();
    })
    .catch(error => {
      console.error('Error updating KYC:', error);
      alert('Error updating supplier status');
    });
}

function updateInquiryStatus(inquiryId, newStatus) {
  fetch(`${API_URL}/api/admin/inquiries/${inquiryId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status: newStatus })
  })
    .then(res => res.json())
    .then(data => {
      console.log('Inquiry updated:', data);
      loadInquiries();
    })
    .catch(error => {
      console.error('Error updating inquiry:', error);
    });
}

function viewInquiry(inquiryId) {
  alert('View inquiry details for ID: ' + inquiryId);
}

function deleteProduct(productId) {
  if (!confirm('Are you sure you want to delete this product?')) return;
  alert('Delete product with ID: ' + productId);
}

// Logout function
function logout() {
  localStorage.removeItem('admin_token');
  localStorage.removeItem('admin_username');
  window.location.href = 'admin-login.html';
}

// Close modal
function closeModal() {
  document.getElementById('modal').style.display = 'none';
}

// Click outside modal to close
window.addEventListener('click', (e) => {
  const modal = document.getElementById('modal');
  if (e.target === modal) {
    modal.style.display = 'none';
  }
});