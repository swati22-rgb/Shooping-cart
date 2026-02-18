let cart = [];
let total = 0;

function addToCart(name, price) {

  cart.push({ name, price });

  total += price;

  showCart();
}

function showCart() {

  const cartList = document.getElementById("cart");
  const totalText = document.getElementById("total");

  cartList.innerHTML = "";

  cart.forEach((item, index) => {

    const li = document.createElement("li");

    li.innerHTML = `
      ${item.name} - ₹${item.price}
      <button onclick="removeItem(${index})">❌</button>
    `;

    cartList.appendChild(li);
  });

  totalText.textContent = total;
}

function removeItem(index) {

  total -= cart[index].price;

  cart.splice(index, 1);

  showCart();
}

function clearCart() {

  cart = [];
  total = 0;

  showCart();
}
