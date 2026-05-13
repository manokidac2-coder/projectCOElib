document.addEventListener('DOMContentLoaded', () => {
  const CURRENT_USER_KEY = 'clawBackCurrentUser';
  const user = JSON.parse(localStorage.getItem(CURRENT_USER_KEY) || 'null');

  if (!user) {
    window.location.href = 'login.html';
    return;
  }

  const displayName = user.name ? user.name.replace(/\b\w/g, (letter) => letter.toUpperCase()) : 'Seller';
  const userName = document.getElementById('user-name');
  const profileEmail = document.getElementById('profile-email');
  const userAvatar = document.getElementById('user-avatar');
  const amazonStatus = document.getElementById('amazon-status');

  if (userName) userName.textContent = displayName;
  if (profileEmail) profileEmail.textContent = user.email || 'seller@example.com';
  if (userAvatar) userAvatar.textContent = (displayName[0] || 'S').toUpperCase();
  if (amazonStatus) amazonStatus.textContent = user.amazonConnected ? 'Amazon connected' : 'Amazon pending';

  document.getElementById('logout-btn')?.addEventListener('click', () => {
    localStorage.removeItem(CURRENT_USER_KEY);
    window.location.href = 'login.html';
  });

  document.getElementById('dashboard-amazon-connect')?.addEventListener('click', () => {
    const connectedUser = { ...user, amazonConnected: true };
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(connectedUser));
    if (amazonStatus) amazonStatus.textContent = 'Amazon connected';
    alert('Amazon OAuth authorization simulated. Backend SP-API token exchange can be connected here.');
  });

  document.getElementById('track-shipment-btn')?.addEventListener('click', () => {
    const tbody = document.getElementById('shipments-table-body');
    if (!tbody) return;
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>FBA${Math.floor(100000 + Math.random() * 899999)}</td>
      <td>NEW-${Math.floor(10000 + Math.random() * 89999)}</td>
      <td>${new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</td>
      <td><span class="status neutral">Pending sync</span></td>
      <td><button class="text-btn" type="button">View</button></td>
    `;
    tbody.prepend(row);
  });
});
