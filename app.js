
const products = [
  {id:1,name:"Classic qora kostyum",category:"Erkaklar",price:1250000,tag:"Bestseller",image:"photo-1594938298603-c8148c4dae35"},
  {id:2,name:"Bej rangli trench",category:"Ayollar",price:980000,tag:"Yangi",image:"photo-1548624149-f1b1d6c9a4f4"},
  {id:3,name:"Minimal oq krossovka",category:"Oyoq kiyim",price:690000,tag:"Trend",image:"photo-1542291026-7eec264c27ff"},
  {id:4,name:"Elegant charm sumka",category:"Aksessuarlar",price:850000,tag:"Premium",image:"photo-1584917865442-de89df76afd3"},
  {id:5,name:"Urban denim kurtka",category:"Erkaklar",price:740000,tag:"Yangi",image:"photo-1516257984-b1b4d707412e"},
  {id:6,name:"Silk evening dress",category:"Ayollar",price:1150000,tag:"Premium",image:"photo-1566174053879-31528523f8ae"},
  {id:7,name:"Leather casual shoes",category:"Oyoq kiyim",price:790000,tag:"Tanlangan",image:"photo-1614252369475-531eba835eb1"},
  {id:8,name:"Classic quyosh ko‘zoynagi",category:"Aksessuarlar",price:320000,tag:"Yangi",image:"photo-1511499767150-a48a237f0083"},
  {id:9,name:"Premium oq ko‘ylak",category:"Erkaklar",price:420000,tag:"Bestseller",image:"photo-1603252109303-2751441dd157"},
  {id:10,name:"Summer floral dress",category:"Ayollar",price:620000,tag:"Yangi",image:"photo-1496747611176-843222e1e57c"},
  {id:11,name:"Sport running shoes",category:"Oyoq kiyim",price:560000,tag:"Sport",image:"photo-1552346154-21d32810aba3"},
  {id:12,name:"Elegant wrist watch",category:"Aksessuarlar",price:930000,tag:"Premium",image:"photo-1524592094714-0f0654e20314"},
  {id:13,name:"Casual qora shim",category:"Erkaklar",price:510000,tag:"Klassik",image:"photo-1473966968600-fa801b869a1a"},
  {id:14,name:"Women's blazer",category:"Ayollar",price:870000,tag:"Trend",image:"photo-1591047139829-d91aecb6caea"},
  {id:15,name:"Leather ankle boots",category:"Oyoq kiyim",price:880000,tag:"Premium",image:"photo-1608256246200-53e635b5b65f"},
  {id:16,name:"Leather shoulder bag",category:"Aksessuarlar",price:720000,tag:"Yangi",image:"photo-1590874103328-eac38a683ce7"},
  {id:17,name:"Oversize hoodie",category:"Erkaklar",price:460000,tag:"Casual",image:"photo-1556821840-3a63f95609a7"},
  {id:18,name:"Elegant satin skirt",category:"Ayollar",price:590000,tag:"Yangi",image:"photo-1583496661160-fb5886a0aaaa"},
  {id:19,name:"Classic leather sneakers",category:"Oyoq kiyim",price:640000,tag:"Klassik",image:"photo-1495555961986-6d4c1ecb7be3"},
  {id:20,name:"Minimalist gold jewelry",category:"Aksessuarlar",price:390000,tag:"Premium",image:"photo-1611652022419-a9419f74343d"}
];

const imageUrl = id =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=700&q=80`;

const grid = document.getElementById("productGrid");
const filterList = document.getElementById("filterList");
const searchPanel = document.getElementById("searchPanel");
const searchInput = document.getElementById("searchInput");
const overlay = document.getElementById("overlay");
const cartPanel = document.getElementById("cartPanel");
const toast = document.getElementById("toast");

let activeFilter = "Barchasi";
let searchText = "";
let cart = [];
let favorites = new Set();

const money = value =>
  new Intl.NumberFormat("uz-UZ").format(value) + " so‘m";

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2400);
}

function getVisibleProducts() {
  let result = products.filter(product => {
    const matchesCategory =
      activeFilter === "Barchasi" || product.category === activeFilter;
    const matchesSearch =
      `${product.name} ${product.category}`.toLowerCase()
        .includes(searchText.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const sort = document.getElementById("sortSelect").value;
  if (sort === "low") result.sort((a,b) => a.price - b.price);
  if (sort === "high") result.sort((a,b) => b.price - a.price);
  if (sort === "name") result.sort((a,b) => a.name.localeCompare(b.name));

  return result;
}

function renderProducts() {
  const visible = getVisibleProducts();
  document.getElementById("productTotal").textContent =
    `${visible.length} ta mahsulot`;
  document.getElementById("emptyState").hidden = visible.length !== 0;

  grid.innerHTML = visible.map(product => `
    <article class="product-card">
      <div class="product-image">
        <img
          src="${imageUrl(product.image)}"
          alt="${product.name}"
          loading="lazy"
          onerror="this.style.display='none';this.parentElement.classList.add('image-error')"
        >
        <span class="product-tag">${product.tag}</span>
        <button class="favorite-btn ${favorites.has(product.id) ? "active" : ""}"
          data-favorite="${product.id}" aria-label="Sevimlilarga qo‘shish">
          ${favorites.has(product.id) ? "♥" : "♡"}
        </button>
      </div>
      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <h3>${product.name}</h3>
        <div class="product-bottom">
          <span class="product-price">${money(product.price)}</span>
          <button class="add-btn" data-add="${product.id}">+ Savatga</button>
        </div>
      </div>
    </article>
  `).join("");
}

function addToCart(id) {
  const product = products.find(item => item.id === id);
  if (!product) return;

  const existing = cart.find(item => item.id === id);
  if (existing) existing.quantity += 1;
  else cart.push({...product, quantity:1});

  updateCart();
  showToast(`${product.name} savatga qo‘shildi`);
}

function updateCart() {
  const count = cart.reduce((sum,item) => sum + item.quantity, 0);
  const total = cart.reduce((sum,item) => sum + item.price * item.quantity, 0);

  document.getElementById("cartCount").textContent = count;
  document.getElementById("cartTotal").textContent = money(total);

  document.getElementById("cartItems").innerHTML = cart.length
    ? cart.map(item => `
      <div class="cart-row">
        <img src="${imageUrl(item.image)}" alt="${item.name}"
          onerror="this.style.visibility='hidden'">
        <div>
          <h4>${item.name}</h4>
          <p>${item.quantity} × ${money(item.price)}</p>
        </div>
        <button class="remove-item" data-remove="${item.id}" aria-label="O‘chirish">✕</button>
      </div>
    `).join("")
    : `<p class="empty-state">Savatingiz hozircha bo‘sh.</p>`;
}

function openCart() {
  cartPanel.classList.add("open");
  overlay.classList.add("show");
}

function closePanels() {
  cartPanel.classList.remove("open");
  overlay.classList.remove("show");
  document.getElementById("profileModal").classList.remove("show");
}

grid.addEventListener("click", event => {
  const addButton = event.target.closest("[data-add]");
  const favoriteButton = event.target.closest("[data-favorite]");

  if (addButton) addToCart(Number(addButton.dataset.add));

  if (favoriteButton) {
    const id = Number(favoriteButton.dataset.favorite);
    favorites.has(id) ? favorites.delete(id) : favorites.add(id);
    renderProducts();
    showToast(favorites.has(id)
      ? "Sevimlilarga qo‘shildi"
      : "Sevimlilardan olib tashlandi");
  }
});

document.getElementById("cartItems").addEventListener("click", event => {
  const button = event.target.closest("[data-remove]");
  if (!button) return;
  cart = cart.filter(item => item.id !== Number(button.dataset.remove));
  updateCart();
});

filterList.addEventListener("click", event => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;

  activeFilter = button.dataset.filter;
  document.querySelectorAll(".filter-btn").forEach(item =>
    item.classList.toggle("active", item === button)
  );
  renderProducts();
});

document.querySelectorAll(".category-card").forEach(button => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.category;
    document.querySelectorAll(".filter-btn").forEach(item =>
      item.classList.toggle("active", item.dataset.filter === activeFilter)
    );
    document.getElementById("shop").scrollIntoView({behavior:"smooth"});
    renderProducts();
  });
});

document.getElementById("sortSelect").addEventListener("change", renderProducts);

document.getElementById("searchToggle").addEventListener("click", () => {
  searchPanel.classList.toggle("show");
  if (searchPanel.classList.contains("show")) searchInput.focus();
});

document.getElementById("searchClose").addEventListener("click", () => {
  searchPanel.classList.remove("show");
  searchInput.value = "";
  searchText = "";
  renderProducts();
});

searchInput.addEventListener("input", event => {
  searchText = event.target.value.trim();
  renderProducts();
});

document.getElementById("themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

document.getElementById("cartBtn").addEventListener("click", openCart);
document.getElementById("overlay").addEventListener("click", closePanels);
document.querySelectorAll("[data-close]").forEach(button =>
  button.addEventListener("click", closePanels)
);

document.getElementById("profileBtn").addEventListener("click", () => {
  document.getElementById("profileModal").classList.add("show");
});

document.getElementById("menuBtn").addEventListener("click", () => {
  document.getElementById("nav").classList.toggle("open");
});

document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () =>
    document.getElementById("nav").classList.remove("open")
  );
});

document.getElementById("loginForm").addEventListener("submit", event => {
  event.preventDefault();
  const name = event.target.querySelector('input[type="text"]').value.trim();
  document.getElementById("loginMessage").textContent =
    `Xush kelibsiz, ${name}! Demo profil yaratildi.`;
});

document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (!cart.length) {
    showToast("Avval savatga mahsulot qo‘shing");
    return;
  }
  const total = cart.reduce((sum,item) => sum + item.price * item.quantity, 0);
  showToast(`Buyurtma summasi: ${money(total)}. Demo buyurtma!`);
});

document.getElementById("newsletterForm").addEventListener("submit", event => {
  event.preventDefault();
  document.getElementById("newsletterMessage").textContent =
    "Rahmat! Obunangiz demo tarzda qabul qilindi.";
  event.target.reset();
});

// Har bir mahsulot rasmi alohida bo‘lishini tekshirish.
const imageIds = products.map(product => product.image);
if (new Set(imageIds).size !== imageIds.length) {
  console.error("Xatolik: takrorlangan mahsulot rasmi topildi.");
}

renderProducts();
updateCart();
