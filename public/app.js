function card(p, full) {
  const div = document.createElement('div');
  div.className = 'card';
  const img = document.createElement('img');
  img.src = p.image;
  img.alt = p.name;
  const link = document.createElement('a');
  link.href = `product.html?id=${p._id}`;
  link.textContent = p.name;
  const price = document.createElement('p');
  price.textContent = `₹${p.price}`;
  div.append(img, link, price);
  if (full) {
    const desc = document.createElement('p');
    desc.textContent = p.description;
    div.append(desc);
  }
  const addBtn = button('Add to Cart', () => addToCart(p));
addBtn.disabled = p.stock < 1;
div.append(addBtn);
  return div;
}

async function load() {
  const list = document.getElementById('list');
  if (list) {
    const products = await (await fetch('/api/products')).json();
    list.append(...products.map(p => card(p)));
  } else {
    const id = new URLSearchParams(location.search).get('id');
    const res = await fetch(`/api/products/${id}`);
    const detail = document.getElementById('detail');
    if (res.ok) detail.append(card(await res.json(), true));
    else detail.textContent = 'Product not found';
  }
}
load();