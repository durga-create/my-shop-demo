const products = [
  // Mobiles (4)
  {
    id: 1,
    name: "Budget 5G Phone",
    category: "Mobiles",
    price: 12999,
    mrp: 15999,
    rating: 4.3,
    stock: 15,
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 2,
    name: "Mid-range AMOLED Phone",
    category: "Mobiles",
    price: 21999,
    mrp: 26999,
    rating: 4.6,
    stock: 10,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 3,
    name: "Compact Android",
    category: "Mobiles",
    price: 16499,
    mrp: 19999,
    rating: 4.4,
    stock: 8,
    image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 4,
    name: "Entry Smartphone",
    category: "Mobiles",
    price: 7999,
    mrp: 9999,
    rating: 4.1,
    stock: 22,
    image: "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?auto=format&fit=crop&w=500&q=80"
  },

  // Audio & Wearables (4)
  {
    id: 5,
    name: "TWS Earbuds",
    category: "Audio & Wearables",
    price: 1499,
    mrp: 2999,
    rating: 4.2,
    stock: 30,
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 6,
    name: "Neckband",
    category: "Audio & Wearables",
    price: 999,
    mrp: 1999,
    rating: 4.3,
    stock: 25,
    image: "https://images.unsplash.com/photo-1613040809024-b4ef7ba99bc3?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 7,
    name: "Over-ear Headphones",
    category: "Audio & Wearables",
    price: 2499,
    mrp: 4499,
    rating: 4.5,
    stock: 12,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 8,
    name: "Smart Watch",
    category: "Audio & Wearables",
    price: 2999,
    mrp: 5999,
    rating: 4.4,
    stock: 18,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=80"
  },

  // Laptops & Accessories (3)
  {
    id: 9,
    name: "Student Laptop",
    category: "Laptops & Accessories",
    price: 36990,
    mrp: 44990,
    rating: 4.5,
    stock: 7,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 10,
    name: "Wireless Mouse",
    category: "Laptops & Accessories",
    price: 699,
    mrp: 1299,
    rating: 4.4,
    stock: 40,
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 11,
    name: "Mechanical Keyboard",
    category: "Laptops & Accessories",
    price: 2799,
    mrp: 3999,
    rating: 4.7,
    stock: 14,
    image: "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=500&q=80"
  },

  // Fashion (4)
  {
    id: 12,
    name: "Men's Cotton T-Shirt",
    category: "Fashion",
    price: 499,
    mrp: 999,
    rating: 4.2,
    stock: 50,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 13,
    name: "Casual Sneakers",
    category: "Fashion",
    price: 1599,
    mrp: 2999,
    rating: 4.3,
    stock: 20,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 14,
    name: "Denim Jacket",
    category: "Fashion",
    price: 1899,
    mrp: 3499,
    rating: 4.5,
    stock: 11,
    image: "https://images.unsplash.com/photo-1551537482-f2075a1d41f2?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 15,
    name: "Sling Bag",
    category: "Fashion",
    price: 799,
    mrp: 1499,
    rating: 4.1,
    stock: 28,
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=500&q=80"
  },

  // Home & Kitchen (3)
  {
    id: 16,
    name: "Electric Kettle",
    category: "Home & Kitchen",
    price: 849,
    mrp: 1495,
    rating: 4.4,
    stock: 35,
    image: "images/kettle.jpg"
  },
  {
    id: 17,
    name: "Air Fryer",
    category: "Home & Kitchen",
    price: 4999,
    mrp: 7999,
    rating: 4.6,
    stock: 9,
    image: "images/air-fryer.jpg"
  },
  {
    id: 18,
    name: "Desk Lamp",
    category: "Home & Kitchen",
    price: 649,
    mrp: 1199,
    rating: 4.3,
    stock: 24,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=500&q=80"
  }
];

let currentCategory = "All";
let cartCount = 0;

const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const cartCountEl = document.getElementById("cartCount");
const sectionTitleEl = document.getElementById("sectionTitle");
const resultCountEl = document.getElementById("resultCount");
const categoryButtons = document.querySelectorAll(".cat-btn");

function createFallbackDataUri(name) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300">
    <rect width="100%" height="100%" fill="#e6ece8"/>
    <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle"
      font-family="Segoe UI, sans-serif" font-size="18" font-weight="600" fill="#065f46">
      ${name}
    </text>
  </svg>`;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

function renderProducts(list) {
  resultCountEl.textContent = `Showing ${list.length} ${list.length === 1 ? "item" : "items"}`;

  if (list.length === 0) {
    productGrid.innerHTML = `<div class="empty-msg">Koi product match nahi hua. Doosra naam ya category try karein.</div>`;
    return;
  }

  productGrid.innerHTML = list.map(item => {
    const discount = Math.round(((item.mrp - item.price) / item.mrp) * 100);
    const fallback = createFallbackDataUri(item.name);

    return `
      <div class="product-card">
        <div class="image-box">
          <span class="discount-badge">${discount}% OFF</span>
          <img
            src="${item.image}"
            alt="${item.name}"
            loading="lazy"
            onerror="this.onerror=null; this.src='${fallback}';"
          />
        </div>
        <div class="card-body">
          <span class="category-pill">${item.category}</span>
          <h3 class="product-name">${item.name}</h3>
          <div class="meta-row">
            <span class="rating-pill">★ ${item.rating}</span>
            <span class="stock-text">In stock: ${item.stock}</span>
          </div>
          <div class="price-row">
            <span class="price">₹${item.price.toLocaleString("en-IN")}</span>
            <span class="mrp">₹${item.mrp.toLocaleString("en-IN")}</span>
          </div>
          <button class="add-btn" type="button" onclick="handleAddToCart(this)">
            Add to Cart
          </button>
        </div>
      </div>
    `;
  }).join("");
}

function applyFilters() {
  const query = searchInput.value.toLowerCase().trim();
  const filtered = products.filter(item => {
    const matchCategory = currentCategory === "All" || item.category === currentCategory;
    const matchSearch =
      item.name.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query);
    return matchCategory && matchSearch;
  });

  sectionTitleEl.textContent = currentCategory === "All" ? "All Products" : currentCategory;
  renderProducts(filtered);
}

function handleAddToCart(btn) {
  cartCount++;
  cartCountEl.textContent = cartCount;
  const originalText = btn.textContent;
  btn.textContent = "Added ✓";
  btn.classList.add("added");
  setTimeout(() => {
    btn.textContent = originalText;
    btn.classList.remove("added");
  }, 800);
}

categoryButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    categoryButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentCategory = btn.dataset.category;
    applyFilters();
  });
});

searchInput.addEventListener("input", applyFilters);

renderProducts(products);