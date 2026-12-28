const checkout = document.getElementById('checkout');

checkout.onsubmit = async (e) => {
  e.preventDefault();
  if (!localStorage.getItem('token')) return location.href = 'login.html';

  const placeButton = checkout.querySelector('button');
  placeButton.disabled = true;

  const res = await fetch('/api/orders', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${localStorage.getItem('token')}`
    },
    body: JSON.stringify({ items: getCart(), address: checkout.elements.address.value })
  });

  if (res.status === 401) return location.href = 'login.html';
  const data = await res.json();
  if (!res.ok) {
    placeButton.disabled = false;
    return showToast(data.message);
  }

  localStorage.removeItem('cart');
  updateCount();
  renderCart();
  showToast('Order placed successfully!');
  setTimeout(() => location.href = 'orders.html', 2000);
};