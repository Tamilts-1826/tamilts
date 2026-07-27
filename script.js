document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');

  // Helper to show/hide errors
  const showError = (inputId, show) => {
    const errorEl = document.getElementById(inputId + 'Error');
    const inputEl = document.getElementById(inputId);
    if (errorEl && inputEl) {
      if (show) {
        errorEl.style.display = 'block';
        inputEl.classList.add('invalid');
      } else {
        errorEl.style.display = 'none';
        inputEl.classList.remove('invalid');
      }
    }
  };

  // Mock submit handler
  const handleSubmit = (e, formType) => {
    e.preventDefault();
    let isValid = true;
    
    const btn = e.target.querySelector('button[type="submit"]');
    const originalText = btn.textContent;
    btn.textContent = 'Processing...';
    btn.disabled = true;

    if (formType === 'register') {
      const password = document.getElementById('password').value;
      const confirmPassword = document.getElementById('confirmPassword').value;

      if (password !== confirmPassword) {
        showError('confirm', true);
        isValid = false;
      } else {
        showError('confirm', false);
      }
    }

    if (!isValid) {
      btn.textContent = originalText;
      btn.disabled = false;
      return;
    }

    // Simulate API call
    setTimeout(() => {
      btn.textContent = 'Success!';
      btn.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
      
      setTimeout(() => {
        if (formType === 'register') {
          window.location.href = 'index.html';
        } else {
          alert('Logged in successfully! (This is a demo)');
          btn.textContent = originalText;
          btn.disabled = false;
          btn.style.background = '';
        }
      }, 1500);
    }, 1000);
  };

  if (loginForm) {
    loginForm.addEventListener('submit', (e) => handleSubmit(e, 'login'));
  }

  if (registerForm) {
    registerForm.addEventListener('submit', (e) => handleSubmit(e, 'register'));
    
    // Real-time password match validation
    const confirmInput = document.getElementById('confirmPassword');
    const passInput = document.getElementById('password');
    if (confirmInput && passInput) {
      confirmInput.addEventListener('input', () => {
        if (confirmInput.value !== passInput.value) {
          showError('confirm', true);
        } else {
          showError('confirm', false);
        }
      });
    }
  }
});
