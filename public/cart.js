const getCart = () => JSON.parse(localStorage.getItem('cart') || '[]');

function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCount();
}

function addToCart({ _id, name, price, stock }) {
  const cart = getCart();
  const item = cart.find(i => i._id === _id);
  if ((item ? item.qty : 0) >= stock) return showToast('No more stock available');
  if (item) item.qty++;
  else cart.push({ _id, name, price, stock, qty: 1 });
  saveCart(cart);
  showToast(`${name} added to cart`);
}

function changeQty(id, step) {
  const cart = getCart();
  const item = cart.find(i => i._id === id);
  item.qty = Math.min(item.qty + step, item.stock);
  saveCart(cart.filter(i => i.qty > 0));
  renderCart();
}

function updateCount() {
  const el = document.getElementById('count');
  if (el) el.textContent = getCart().reduce((sum, i) => sum + i.qty, 0);
}

function button(text, onClick) {
  const b = document.createElement('button');
  b.textContent = text;
  b.onclick = onClick;
  return b;
}

function renderCart() {
  const box = document.getElementById('cart');
  if (!box) return;
  const cart = getCart();
  box.replaceChildren();

  cart.forEach(i => {
    const row = document.createElement('div');
    row.className = 'card';
    const info = document.createElement('p');
    info.textContent = `${i.name} | ₹${i.price} x ${i.qty}`;
    row.append(info,
      button('-', () => changeQty(i._id, -1)),
      button('+', () => changeQty(i._id, 1)),
      button('Remove', () => changeQty(i._id, -i.qty)));
    box.append(row);
  });

  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  document.getElementById('total').textContent =
    cart.length ? `Total: ₹${total}` : 'Your cart is empty';
}

updateCount();
renderCart();