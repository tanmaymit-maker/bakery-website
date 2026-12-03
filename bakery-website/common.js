// Member 1: header, footer and helper functions used by all pages

// Read and save data in the browser (localStorage)
function getData(key, fallback) {
  return JSON.parse(localStorage.getItem(key)) || fallback;
}
function saveData(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

// Total price of all items
function getTotal(items) {
  return items.reduce(function (sum, item) { return sum + item.price * item.qty; }, 0);
}

// Make typed text safe before showing it on a page
function safe(text) {
  const box = document.createElement("div");
  box.textContent = text;
  return box.innerHTML;
}

function showHeader() {
  const count = getData("cart", []).reduce(function (sum, item) { return sum + item.qty; }, 0);
  document.getElementById("header").innerHTML = `
    <strong>Sweet Crumbs Bakery</strong>
    <nav>
      <a href="index.html">Home</a>
      <a href="products.html">Products</a>
      <a href="cart.html">Cart (${count})</a>
      <a href="login.html">Login</a>
      <a href="admin.html">Admin</a>
    </nav>`;
}

showHeader();
document.getElementById("footer").textContent = "BCA Second Year - Web Technology Lab Project";
