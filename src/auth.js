// Auth functionality
export class AuthManager {
  constructor() {
    this.initializeAuth();
  }

  initializeAuth() {
    // Initialize login form by default
    this.showLogin();
  }

  showLogin() {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const loginTab = document.getElementById('loginTab');
    const registerTab = document.getElementById('registerTab');

    if (loginForm && registerForm && loginTab && registerTab) {
      loginForm.classList.remove('hidden');
      registerForm.classList.add('hidden');
      
      // Update tabs
      loginTab.classList.add('tab-active');
      loginTab.classList.remove('tab-inactive');
      
      registerTab.classList.add('tab-inactive');
      registerTab.classList.remove('tab-active');
    }
  }

  showRegister() {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const loginTab = document.getElementById('loginTab');
    const registerTab = document.getElementById('registerTab');

    if (loginForm && registerForm && loginTab && registerTab) {
      registerForm.classList.remove('hidden');
      loginForm.classList.add('hidden');
      
      // Update tabs
      registerTab.classList.add('tab-active');
      registerTab.classList.remove('tab-inactive');
      
      loginTab.classList.add('tab-inactive');
      loginTab.classList.remove('tab-active');
    }
  }

  handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('loginEmail')?.value;
    const password = document.getElementById('loginPassword')?.value;
    
    if (email && password) {
      // Simpan status login ke localStorage
      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('userEmail', email);
      localStorage.setItem('userName', email.split('@')[0]); // Ambil nama dari email
      localStorage.setItem('loginTime', new Date().toISOString());
      
      alert('Login berhasil! Mengalihkan ke dashboard...');
      window.location.href = 'pages/beranda.html';
    } else {
      alert('Mohon isi email dan password!');
    }
    return false;
  }

  handleRegister(event) {
    event.preventDefault();
    const name = document.getElementById('registerName')?.value;
    const email = document.getElementById('registerEmail')?.value;
    const password = document.getElementById('registerPassword')?.value;
    const confirmPassword = document.getElementById('confirmPassword')?.value;
    
    if (password !== confirmPassword) {
      alert('Password dan konfirmasi password tidak sama!');
      return false;
    }
    
    if (name && email && password) {
      alert('Registrasi berhasil! Silakan login.');
      this.showLogin();
    } else {
      alert('Mohon isi semua field!');
    }
    return false;
  }
}

// Utility functions
export function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

export function validatePassword(password) {
  return password.length >= 6;
}
