
// SHOPPING CART
let cart = [];

// ADD TO CART
function addToCart(name, price) {

    let existing = cart.find(item => item.name === name);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    updateCart();

    alert(name + " added to your cart! 🍬");
}


// UPDATE CART
function updateCart() {

    let count = cart.reduce(
        (sum, item) => sum + item.quantity, 0
    );

    document.getElementById("cartCount").textContent = count;

    let items = document.getElementById("orderItems");

    let total = 0;

    if (cart.length === 0) {

        items.textContent = "Your cart is empty.";

    } else {

        items.innerHTML = cart.map((item, index) => `
            <div class="order-item">

                <span>
                    ${item.name} × ${item.quantity}
                </span>

                <span>
                    ₹${item.price * item.quantity}

                    <button onclick="removeItem(${index})">
                        ✕
                    </button>
                </span>

            </div>
        `).join("");

    }

    cart.forEach(item => {
        total += item.price * item.quantity;
    });

    document.getElementById("orderTotal").textContent =
        "Total: ₹" + total;
}


// REMOVE PRODUCT
function removeItem(index) {

    cart.splice(index, 1);

    updateCart();

}


// VIEW CART
function showCart() {

    document.getElementById("order").scrollIntoView({
        behavior: "smooth"
    });

}


// MOBILE MENU
function toggleMenu() {

    document.getElementById("navbar").classList.toggle("show");

}


// PRODUCT SEARCH
document.getElementById("search").addEventListener("input", function() {

    let value = this.value.toLowerCase();

    document.querySelectorAll(".product-card").forEach(card => {

        let name = card.querySelector("h3").textContent.toLowerCase();

        card.style.display =
            name.includes(value) ? "block" : "none";

    });

});


// PLACE ORDER
document.getElementById("orderForm").addEventListener("submit", function(event) {

    event.preventDefault();

    if (cart.length === 0) {

        alert("Please add candies to your cart first! 🍬");

        return;

    }

    let name = document.getElementById("customerName").value;

    let phone = document.getElementById("phone").value;

    let address = document.getElementById("address").value;

    let payment = document.getElementById("payment").value;

    if (!name || !phone || !address || !payment) {

        alert("Please fill all delivery details!");

        return;

    }

    let total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    // SWEETOPIA ORDER ID
    let orderNumber = "SW" + Date.now().toString().slice(-7);

    let orderDetails = cart.map(item => ({
        name: item.name,
        price: item.price,
        quantity: item.quantity
    }));

    // DEMO ORDER CONFIRMATION
    document.getElementById("orderMessage").innerHTML = `

        <h2>🎉 Order Placed Successfully!</h2>

        <p>Thank you, ${escapeHTML(name)}!</p>

        <p>Your Order ID: ${orderNumber}</p>

        <p>Phone: ${escapeHTML(phone)}</p>

        <p>Payment: ${escapeHTML(payment)}</p>

        <p>Total Amount: ₹${total}</p>

        <p>Your sweet treats are waiting! 🍭</p>

    `;

    // CLEAR CART
    cart = [];

    updateCart();

    this.reset();

    document.getElementById("orderMessage").scrollIntoView({
        behavior: "smooth"
    });

});


// SAFE DISPLAY OF CUSTOMER TEXT
function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);

}


// INITIAL CART DISPLAY
updateCart();
