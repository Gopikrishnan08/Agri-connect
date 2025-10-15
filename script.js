// ---------------------- Product Data ----------------------
const products = [
  {
    id: 1,
    name: "Tractor Model X",
    category: "Machinery",
    image: "images/tractor1.jpg",
    price: 500000,
    subsidy: "20%",
    description: "Powerful tractor for large farms."
  },
  {
    id: 2,
    name: "Tractor Model Y",
    category: "Machinery",
    image: "images/tractor2.jpg",
    price: 550000,
    subsidy: "25%",
    description: "Advanced features for modern agriculture."
  },
  {
    id: 3,
    name: "Fertilizer Pack",
    category: "Fertilizer",
    image: "images/fertilizer.jpg",
    price: 500,
    subsidy: null,
    description: "High quality fertilizer for better yield."
  },
  {
    id: 4,
    name: "Seeds Pack",
    category: "Seeds",
    image: "images/seeds.jpg",
    price: 200,
    subsidy: "15%",
    description: "Certified seeds for healthy crops."
  }
];

// ---------------------- Variables ----------------------
let filteredProducts = [...products]; // Copy of all products

// ---------------------- Render Products ----------------------
function renderProducts() {
  const container = document.getElementById("products-container");
  container.innerHTML = ""; // Clear previous content

  filteredProducts.forEach(product => {
    const div = document.createElement("div");
    div.className = "product";
    div.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p>Price: ₹${product.price}</p>
      <p>Subsidy: ${product.subsidy ? product.subsidy : "No Subsidy"}</p>
      <button onclick="goToProduct(${product.id})">View Details</button>
    `;
    container.appendChild(div);
  });
}

// ---------------------- Filter by Category ----------------------
function filterProducts(category) {
  if(category === "All") filteredProducts = [...products];
  else filteredProducts = products.filter(p => p.category === category);
  renderProducts();
}

// ---------------------- Search Product ----------------------
document.getElementById("searchInput").addEventListener("input", function() {
  const search = this.value.toLowerCase();
  filteredProducts = products.filter(p => p.name.toLowerCase().includes(search));
  renderProducts();
});

// ---------------------- Redirect to Product Detail ----------------------
function goToProduct(id) {
  window.location.href = `product.html?id=${id}`;
}

// ---------------------- Initial Render ----------------------
window.onload = function() {
  renderProducts();
};
