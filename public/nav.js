document.body.insertAdjacentHTML('afterbegin', `
  <nav>
    <a href="index.html" class="logo">ShopEasy</a>
    <div>
      <a href="index.html">Home</a>
      <a href="cart.html">Cart <span id="count">0</span></a>
      <a href="orders.html">My Orders</a>
      <a href="login.html" id="authLink">Login</a>
    </div>
  </nav>`);

function showToast(message) {
  document.querySelector('.toast')?.remove();
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.setAttribute('role', 'status');
  toast.textContent = message;
  document.body.append(toast);
  setTimeout(() => toast.remove(), 2000);
}
