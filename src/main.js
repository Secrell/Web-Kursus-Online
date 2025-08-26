// Main application entry point
import './style.css'
import { AuthManager } from './auth.js'

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
  const authManager = new AuthManager();

  // Bind event listeners
  const loginTab = document.getElementById('loginTab');
  const registerTab = document.getElementById('registerTab');
  const loginForm = document.querySelector('#loginForm form');
  const registerForm = document.querySelector('#registerForm form');

  if (loginTab) {
    loginTab.addEventListener('click', () => authManager.showLogin());
  }

  if (registerTab) {
    registerTab.addEventListener('click', () => authManager.showRegister());
  }

  if (loginForm) {
    loginForm.addEventListener('submit', (event) => authManager.handleLogin(event));
  }

  if (registerForm) {
    registerForm.addEventListener('submit', (event) => authManager.handleRegister(event));
  }
});
