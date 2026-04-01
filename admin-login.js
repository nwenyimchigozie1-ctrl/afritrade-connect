// Admin Login Script
const API_URL = 'http://localhost:3000';

const loginForm = document.getElementById('admin-login-form');

loginForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;
  const rememberMe = document.querySelector('input[name="remember"]').checked;
  
  try {
    const response = await fetch(`${API_URL}/api/admin/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    
    const data = await response.json();
    
    if (response.ok) {
      // Store token
      localStorage.setItem('admin_token', data.token);
      if (rememberMe) {
        localStorage.setItem('admin_username', username);
      }
      
      // Redirect to dashboard
      window.location.href = 'admin-dashboard.html';
    } else {
      showError(data.error || 'Login failed');
    }
  } catch (error) {
    console.error('Login error:', error);
    showError('An error occurred. Please try again.');
  }
});

function showError(message) {
  const errorDiv = document.getElementById('login-error');
  errorDiv.textContent = message;
  errorDiv.style.display = 'block';
  setTimeout(() => {
    errorDiv.style.display = 'none';
  }, 5000);
}

// Pre-fill username if remembered
window.addEventListener('DOMContentLoaded', () => {
  const savedUsername = localStorage.getItem('admin_username');
  if (savedUsername) {
    document.getElementById('username').value = savedUsername;
    document.querySelector('input[name="remember"]').checked = true;
  }
});