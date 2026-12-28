async function loadOrders() {
  const res = await fetch('/api/orders/my', {
    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
  });
  if (res.status === 401) return location.href = 'login.html';

  const orders = await res.json();
  const box = document.getElementById('orders');
  if (!orders.length) box.textContent = 'No orders yet';

  orders.forEach(o => {
    const div = document.createElement('div');
    div.className = 'card';
    div.textContent = `${new Date(o.createdAt).toLocaleDateString()} | ` +
      `${o.items.map(i => `${i.name} x ${i.qty}`).join(', ')} | ₹${o.total} | ${o.status}`;
    box.append(div);
  });
}
loadOrders();