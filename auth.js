document.addEventListener('DOMContentLoaded', () => {
  const USERS_KEY = 'clawBackUsers';
  const CURRENT_USER_KEY = 'clawBackCurrentUser';
  const registerForm = document.getElementById('auth-register-form');
  const loginForm = document.getElementById('auth-login-form');
  const message = document.getElementById('auth-message');
  const amazonButton = document.getElementById('amazon-connect-btn');
  const passwordInput = document.getElementById('register-password-input');
  const strengthBar = document.getElementById('password-strength-bar');
  const strengthText = document.getElementById('password-strength-text');

  function getUsers() {
    try {
      return JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
    } catch (error) {
      console.error('Unable to parse CLAW BACK users:', error);
      return [];
    }
  }

  function saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }

  function setCurrentUser(user) {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
  }

  function setMessage(text, type = 'info') {
    if (!message) return;
    message.textContent = text;
    message.dataset.type = type;
  }

  function scorePassword(password) {
    let score = 0;
    if (password.length >= 8) score += 1;
    if (/[A-Z]/.test(password)) score += 1;
    if (/\d/.test(password)) score += 1;
    if (/[^A-Za-z0-9]/.test(password)) score += 1;
    return score;
  }

  function updatePasswordStrength() {
    if (!passwordInput || !strengthBar || !strengthText) return;
    const score = scorePassword(passwordInput.value);
    const labels = ['Too short', 'Basic', 'Good', 'Strong', 'Excellent'];
    strengthBar.style.width = `${Math.max(score, passwordInput.value ? 1 : 0) * 25}%`;
    strengthBar.dataset.score = String(score);
    strengthText.textContent = passwordInput.value ? `Password strength: ${labels[score]}` : 'Use at least 8 characters with a number and special character.';
  }

  document.querySelectorAll('[data-toggle-password]').forEach((button) => {
    button.addEventListener('click', () => {
      const input = document.getElementById(button.dataset.togglePassword);
      const icon = button.querySelector('.material-icons');
      if (!input || !icon) return;
      const isHidden = input.type === 'password';
      input.type = isHidden ? 'text' : 'password';
      icon.textContent = isHidden ? 'visibility_off' : 'visibility';
      button.setAttribute('aria-label', isHidden ? 'Hide password' : 'Show password');
    });
  });

  passwordInput?.addEventListener('input', updatePasswordStrength);

  amazonButton?.addEventListener('click', () => {
    const amazonUser = {
      email: 'seller-central@clawbackrecovery.com',
      name: 'Amazon Seller',
      amazonConnected: true,
      createdAt: new Date().toISOString(),
    };
    const users = getUsers();
    if (!users.some((user) => user.email === amazonUser.email)) {
      saveUsers([...users, amazonUser]);
    }
    setCurrentUser(amazonUser);
    setMessage('Amazon Seller Central connection request saved. Redirecting to dashboard...', 'success');
    window.setTimeout(() => {
      window.location.href = 'dashboard.html';
    }, 700);
  });

  registerForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const email = document.getElementById('register-email-input')?.value.trim().toLowerCase();
    const password = document.getElementById('register-password-input')?.value || '';
    const confirm = document.getElementById('register-confirm-input')?.value || '';
    const acceptedTerms = document.getElementById('terms-checkbox')?.checked;

    if (!email || !password || !confirm) {
      setMessage('Enter an email address, password, and confirmation password.', 'error');
      return;
    }

    if (password !== confirm) {
      setMessage('Passwords do not match.', 'error');
      return;
    }

    if (scorePassword(password) < 3) {
      setMessage('Choose a stronger password before creating your account.', 'error');
      return;
    }

    if (!acceptedTerms) {
      setMessage('Accept the Terms of Service and Privacy Policy to continue.', 'error');
      return;
    }

    const users = getUsers();
    if (users.some((user) => user.email === email)) {
      setMessage('An account already exists for that email. Please login instead.', 'error');
      return;
    }

    const newUser = {
      email,
      password,
      name: email.split('@')[0].replace(/[._-]/g, ' '),
      amazonConnected: false,
      createdAt: new Date().toISOString(),
    };

    saveUsers([...users, newUser]);
    setCurrentUser(newUser);
    setMessage('Account created. Redirecting to your dashboard...', 'success');
    window.setTimeout(() => {
      window.location.href = 'dashboard.html';
    }, 700);
  });

  loginForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const email = document.getElementById('login-email-input')?.value.trim().toLowerCase();
    const password = document.getElementById('login-password-input')?.value || '';
    const matched = getUsers().find((user) => user.email === email && (user.password === password || user.amazonConnected));

    if (!matched) {
      setMessage('Invalid email or password.', 'error');
      return;
    }

    setCurrentUser(matched);
    window.location.href = 'dashboard.html';
  });
});
