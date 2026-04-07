let cart = JSON.parse(localStorage.getItem("cart")) || [];

function updateCart() {
  const cartItems = document.getElementById("cart-items");
  const totalDisplay = document.getElementById("total");
  const countDisplay = document.getElementById("cart-count");

  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;

    const li = document.createElement("li");
    li.innerHTML = `
      ${item.name} - $${item.price}
      <button onclick="removeItem(${index})">❌</button>
    `;
    cartItems.appendChild(li);
  });

  totalDisplay.textContent = total;
  countDisplay.textContent = cart.length;

  localStorage.setItem("cart", JSON.stringify(cart));
}

function addToCart(name, price) {
  cart.push({ name, price });
  updateCart();
}

function removeItem(index) {
  cart.splice(index, 1);
  updateCart();
}

function clearCart() {
  cart = [];
  updateCart();
}

function toggleCart() {
  document.getElementById("cart").classList.toggle("active");
}

function scrollToProducts() {
  document.getElementById("products").scrollIntoView({
    behavior: "smooth"
  });
}

function closeCart() {
  document.getElementById("cart").classList.remove("active");
}

updateCart();

document.addEventListener("click", function (e) {
  const cart = document.getElementById("cart");
  const cartIcon = document.querySelector(".cart-icon");

  // If cart is open
  if (cart.classList.contains("active")) {
    
    // Check if click is OUTSIDE cart AND not on cart icon
    if (!cart.contains(e.target) && !cartIcon.contains(e.target)) {
      cart.classList.remove("active");
    }
  }
});