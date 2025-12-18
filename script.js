const menuData = [
    { name: "Classic Milk Tea", price: 5.50 },
    { name: "Taro Milk Tea", price: 6.00 },
    { name: "Jasmine Green Tea", price: 5.25 },
    { name: "Brown Sugar Pearl Milk", price: 6.50 },
    { name: "Mango Green Tea", price: 5.75 }
];

const cart = [];

function renderMenu() {
    const menuContainer = document.getElementById("menu-container");
    menuData.forEach(item => {
        const menuItem = document.createElement("div");
        menuItem.classList.add("menu-item");
        menuItem.innerHTML = `
            <span>${item.name} - $${item.price.toFixed(2)}</span>
            <button onclick="addToCart('${item.name}', ${item.price})">Add to Cart</button>
        `;
        menuContainer.appendChild(menuItem);
    });
}

function addToCart(name, price) {
    cart.push({ name, price });
    renderCart();
}

function renderCart() {
    const cartItems = document.getElementById("cart-items");
    const totalPrice = document.getElementById("total-price");

    cartItems.innerHTML = "";
    let total = 0;

    cart.forEach(item => {
        const li = document.createElement("li");
        li.textContent = `${item.name} - $${item.price.toFixed(2)}`;
        cartItems.appendChild(li);
        total += item.price;
    });

    totalPrice.textContent = total.toFixed(2);
}

renderMenu();
