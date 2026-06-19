const products = [
  { id: 1, name: "Smartphone", category: "Electronics", price: 299, image: "smartphone.png" },
  { id: 2, name: "Laptop", category: "Electronics", price: 799, image: "laptop.png" },
  { id: 3, name: "T-Shirt", category: "Fashion", price: 19, image: "tshirt.png" },
  { id: 4, name: "Jeans", category: "Fashion", price: 49, image: "jeans.png" },
  { id: 5, name: "Novel", category: "Books", price: 12, image: "novel.png" },
  { id: 6, name: "Textbook", category: "Books", price: 39, image: "textbook.png" }
];

let cart = [];

function displayProducts(items) {
  const grid = document.getElementById("product-grid");
  grid.innerHTML = "";

  items.forEach(product => {
    const card = document.createElement("div");
    card.className = "product-card";

    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p>$${product.price}</p>
      <button onclick="addToCart(${product.id})">
        Add to Cart
      </button>
    `;

    grid.appendChild(card);
  });
}

function filterProducts(category, button) {
  document
    .querySelectorAll("nav button")
    .forEach(btn => btn.classList.remove("active"));

  button.classList.add("active");

  if (category === "All") {
    displayProducts(products);
  } else {
    const filteredProducts = products.filter(
      product => product.category === category
    );
    displayProducts(filteredProducts);
  }
}

function addToCart(productId) {
  const product = products.find(item => item.id === productId);

  if (product) {
    cart.push(product);

    document.getElementById("cart-count").textContent = cart.length;

    showCart();
  }
}

function showCart() {
  const cartDiv = document.getElementById("cart-items");

  if (cart.length === 0) {
    cartDiv.innerHTML = `
      <h2>Your Cart</h2>
      <p>Cart is empty.</p>
    `;
    return;
  }

  let total = 0;

  let cartHTML = `
    <h2>Your Cart</h2>
  `;

  cart.forEach(item => {
    total += item.price;

    cartHTML += `
      <p>${item.name} - $${item.price}</p>
    `;
  });

  cartHTML += `
    <h3>Total: $${total}</h3>
    <button onclick="checkout()">Checkout</button>
  `;

  cartDiv.innerHTML = cartHTML;
}

function checkout() {
    alert("Thank you for shopping! Payment feature coming soon.");
}


displayProducts(products);
showCart();