// ── DATA ──
const restaurants = [
  { id:1, name:"Pizza Republic", tags:"Pizza · Italian · Fast Food", rating:"4.5", time:"25-30", price:"₹200 for two", emoji:"🍕", badge:"40% OFF", badgeType:"offer" },
  { id:2, name:"Biryani Palace", tags:"Biryani · Mughlai · Kebabs", rating:"4.7", time:"30-40", price:"₹350 for two", emoji:"🍱", badge:"Top Rated", badgeType:"" },
  { id:3, name:"Burger Barn", tags:"Burgers · American · Shakes", rating:"4.3", time:"20-25", price:"₹180 for two", emoji:"🍔", badge:"30% OFF", badgeType:"offer" },
  { id:4, name:"Sushi Zen", tags:"Japanese · Sushi · Ramen", rating:"4.8", time:"35-45", price:"₹600 for two", emoji:"🍣", badge:"New", badgeType:"" },
  { id:5, name:"Taco Town", tags:"Mexican · Wraps · Nachos", rating:"4.2", time:"25-35", price:"₹250 for two", emoji:"🌮", badge:"", badgeType:"" },
  { id:6, name:"Green Bowl", tags:"Healthy · Salads · Smoothies", rating:"4.6", time:"20-30", price:"₹300 for two", emoji:"🥗", badge:"20% OFF", badgeType:"offer" },
  { id:7, name:"Noodle House", tags:"Chinese · Thai · Pan-Asian", rating:"4.4", time:"30-40", price:"₹280 for two", emoji:"🍜", badge:"", badgeType:"" },
  { id:8, name:"Cake & Co", tags:"Desserts · Bakery · Café", rating:"4.9", time:"15-20", price:"₹220 for two", emoji:"🧁", badge:"Best Seller", badgeType:"" },
];

const foods = [
  { id:1, name:"Margherita Pizza", desc:"Classic tomato base, fresh mozzarella, basil", price:249, emoji:"🍕", veg:true },
  { id:2, name:"Chicken Biryani", desc:"Aromatic basmati with tender chicken & saffron", price:319, emoji:"🍗", veg:false },
  { id:3, name:"Crispy Veggie Burger", desc:"Double patty, lettuce, pickles, special sauce", price:199, emoji:"🍔", veg:true },
  { id:4, name:"Spicy Ramen Bowl", desc:"Rich broth, noodles, soft-boiled egg, nori", price:289, emoji:"🍜", veg:false },
  { id:5, name:"Mango Cheesecake", desc:"New York-style with fresh mango compote", price:179, emoji:"🍰", veg:true },
  { id:6, name:"Peri-Peri Tacos (3pc)", desc:"Grilled chicken, slaw, jalapeños, lime crema", price:239, emoji:"🌮", veg:false },
  { id:7, name:"Quinoa Buddha Bowl", desc:"Roasted veggies, hummus, tahini, seeds", price:259, emoji:"🥗", veg:true },
  { id:8, name:"Chocolate Lava Cake", desc:"Warm dark chocolate, vanilla ice cream", price:149, emoji:"🍫", veg:true },
];

let cart = {}; // { foodId: qty }

// ── RENDER RESTAURANTS ──
function renderRestaurants(list = restaurants) {
  const grid = document.getElementById('restaurantGrid');
  grid.innerHTML = list.map(r => `
    <div class="rest-card fade-up">
      <div class="rest-img">
        <span>${r.emoji}</span>
        ${r.badge ? `<div class="badge ${r.badgeType}">${r.badge}</div>` : ''}
      </div>
      <div class="rest-info">
        <div class="rest-name">${r.name}</div>
        <div class="rest-tags">${r.tags}</div>
        <div class="rest-meta">
          <span class="rating">★ ${r.rating}</span>
          <span class="dot">•</span>
          <span class="time">⏱ ${r.time} min</span>
          <span class="dot">•</span>
          <span class="price">${r.price}</span>
        </div>
      </div>
    </div>
  `).join('');
}

// ── RENDER FOOD ──
function renderFoods() {
  const grid = document.getElementById('foodGrid');
  grid.innerHTML = foods.map(f => `
    <div class="food-card fade-up">
      <div class="food-img">
        <span>${f.emoji}</span>
        <div class="veg-dot ${f.veg ? 'veg' : 'nonveg'}"></div>
      </div>
      <div class="food-info">
        <div class="food-name">${f.name}</div>
        <div class="food-desc">${f.desc}</div>
        <div class="food-footer">
          <span class="food-price">₹${f.price}</span>
          <div id="ctrl-${f.id}">${renderCtrl(f.id)}</div>
        </div>
      </div>
    </div>
  `).join('');
}

function renderCtrl(id) {
  const qty = cart[id] || 0;
  if (qty === 0) {
    return `<button class="add-btn" onclick="addItem(${id})">ADD</button>`;
  }
  return `<div class="qty-ctrl">
    <button onclick="changeQty(${id},-1)">−</button>
    <span>${qty}</span>
    <button onclick="changeQty(${id},1)">+</button>
  </div>`;
}

function addItem(id) {
  cart[id] = 1;
  updateCtrl(id);
  updateCart();
}

function changeQty(id, delta) {
  cart[id] = (cart[id] || 0) + delta;
  if (cart[id] <= 0) delete cart[id];
  updateCtrl(id);
  updateCart();
}

function updateCtrl(id) {
  document.getElementById(`ctrl-${id}`).innerHTML = renderCtrl(id);
}

function updateCart() {
  const total = Object.entries(cart).reduce((sum, [id, qty]) => {
    const food = foods.find(f => f.id == id);
    return sum + (food ? food.price * qty : 0);
  }, 0);
  const count = Object.values(cart).reduce((a,b) => a+b, 0);

  document.getElementById('cartTotal').textContent = `₹${total}`;
  document.getElementById('cartQty').textContent = `${count} item${count !== 1 ? 's' : ''}`;
  document.getElementById('navCount').textContent = count;

  const fc = document.getElementById('floatingCart');
  fc.classList.toggle('visible', count > 0);
}

function toggleCart() {
  const count = Object.values(cart).reduce((a,b)=>a+b,0);
  if (count > 0) {
    alert(`🛒 Your cart has ${count} item(s)!\n\nTotal: ₹${Object.entries(cart).reduce((s,[id,qty])=>{const f=foods.find(f=>f.id==id);return s+(f?f.price*qty:0)},0)}\n\n(Checkout flow coming soon!)`);
  } else {
    alert('Your cart is empty. Add some delicious food! 🍽️');
  }
}

// ── SEARCH ──
function filterRestaurants() {
  const q = document.getElementById('searchInput').value.toLowerCase();
  if (!q) { renderRestaurants(); return; }
  const filtered = restaurants.filter(r =>
    r.name.toLowerCase().includes(q) || r.tags.toLowerCase().includes(q)
  );
  renderRestaurants(filtered.length ? filtered : []);
  if (!filtered.length) {
    document.getElementById('restaurantGrid').innerHTML =
      `<p style="color:var(--gray);padding:20px 0;grid-column:1/-1;">No restaurants found for "${q}" 😔</p>`;
  }
}

// ── INIT ──
renderRestaurants();
renderFoods();