/* =========================================================
   Interactive-JS-Lab : Campus Canteen Ordering System
   script.js  (linked from index.html with: <script src="script.js" defer>)
   ========================================================= */

/* ---------- MODULE 1: Variables ---------- */
var canteenNameVar = "Campus Canteen";  // var: function or global scope (legacy style)
let cartItems = 0;                      // let: block scoped, value changes over time
const CANTEEN_NAME = "RGUKT Canteen";   // const: global scope, cannot be reassigned
const GST_RATE = 0.05;                  // const: fixed 5% GST
const DISCOUNT_LIMIT = 300;             // const: discount applies at or above this amount

/* ---------- Helpers ---------- */
function printTo(boxId, message) {
  const box = document.getElementById(boxId);
  if (box) box.textContent += message + "\n";
  console.log(message);
}

function clearBox(boxId) {
  const box = document.getElementById(boxId);
  if (box) box.textContent = "";
}

function setStatus(message) {
  document.getElementById("orderStatus").textContent = message;
}

/* ---------- MODULE 1: Scope demo ---------- */
function exploreScope() {
  clearBox("scopeOut");

  // Global scope
  printTo("scopeOut", "Global scope: " + CANTEEN_NAME);

  // Function-scoped variables: food item, price, quantity
  const foodItem = "Chicken Biryani";
  const price = 150;
  let quantity = 2;
  var legacyNote = "var is function scoped";

  // Block scope
  if (true) {
    let discount = 50;
    const gst = 5;
    printTo("scopeOut", "Block scope: discount = " + discount + ", gst = " + gst);
  }
  // console.log(discount); // ReferenceError: discount is not defined outside its block

  // Lexical scope: the inner function can read the outer variables
  function displayTotal() {
    printTo("scopeOut", "Lexical scope: " + foodItem + " total = " + price * quantity);
  }
  displayTotal();

  printTo("scopeOut", legacyNote + "; cartItems (let) = " + cartItems);
}

/* ---------- MODULE 2: Functions ---------- */

// Function declaration
function calculateTotal(price, quantity) {
  return price * quantity;
}

// Function expression
const calculateGST = function (amount) {
  return amount * GST_RATE;
};

// Arrow function
const calculateDiscount = (amount) => amount * 0.10;

// Function without parameters, with a return value
function welcome() {
  return "Welcome to the RGUKT Canteen";
}

// Function with no return value (used by the inline onclick in index.html)
function showMessage() {
  printTo("triggerOut", "Order button clicked (inline handler)");
}

// IIFE: runs once as soon as the script loads
const appStatus = (function initApp() {
  console.log("Canteen Application Initialized");
  return "Canteen Application Initialized";
})();

function runDeclaration() {
  clearBox("funcOut");
  printTo("funcOut", "calculateTotal(100, 2) = " + calculateTotal(100, 2));
  printTo("funcOut", welcome());
}

function runExpression() {
  clearBox("funcOut");
  printTo("funcOut", "calculateGST(500) = " + calculateGST(500));
}

function runArrow() {
  clearBox("funcOut");
  printTo("funcOut", "calculateDiscount(500) = " + calculateDiscount(500));
}

function runIIFE() {
  clearBox("funcOut");
  printTo("funcOut", appStatus);
}

/* ---------- Connect buttons to the functions above ---------- */

// Module 1: scope button
document.getElementById("scopeBtn").addEventListener("click", exploreScope);

// Module 2: function buttons
document.getElementById("declBtn").addEventListener("click", runDeclaration);
document.getElementById("exprBtn").addEventListener("click", runExpression);
document.getElementById("arrowBtn").addEventListener("click", runArrow);
document.getElementById("iifeBtn").addEventListener("click", runIIFE);

// Anonymous function: a function with no name, passed straight to the button
document.getElementById("anonBtn").addEventListener("click", function () {
  clearBox("funcOut");
  printTo("funcOut", "Anonymous function ran on button click");
});

/* ---------- MODULE 3: Events ---------- */

// Mouse events on the hover card
const hoverCard = document.getElementById("hoverCard");
hoverCard.addEventListener("mouseover", () => hoverCard.classList.add("highlight"));
hoverCard.addEventListener("mouseout", () => hoverCard.classList.remove("highlight"));

// Mouse events on the button
const mouseBtn = document.getElementById("mouseBtn");
mouseBtn.addEventListener("click", () => printTo("eventOut", "click: button clicked, item added"));
mouseBtn.addEventListener("dblclick", () => printTo("eventOut", "dblclick: showing item details"));
mouseBtn.addEventListener("mousedown", () => mouseBtn.classList.add("pressed"));
mouseBtn.addEventListener("mouseup", () => mouseBtn.classList.remove("pressed"));

// Keyboard events
const keyTest = document.getElementById("keyTest");
keyTest.addEventListener("keydown", (event) => {
  printTo("eventOut", "keydown: " + event.key);
});

// Form events
const nameField = document.getElementById("nameField");
const quantityInput = document.getElementById("quantityInput");
const orderForm = document.getElementById("orderForm");

nameField.addEventListener("focus", () => nameField.classList.add("focused"));
nameField.addEventListener("blur", () => {
  nameField.classList.remove("focused");
  if (nameField.value.trim() === "") {
    printTo("eventOut", "blur: name is empty, please enter a name");
  } else {
    printTo("eventOut", "blur: name entered");
  }
});

quantityInput.addEventListener("input", function () {
  printTo("eventOut", "input: quantity is now " + this.value);
});

orderForm.addEventListener("submit", (event) => {
  event.preventDefault(); // stop the page from reloading
  printTo("eventOut", "submit: form submitted for " + (nameField.value || "(no name)"));
});

// Window and document events
window.addEventListener("load", () => printTo("eventOut", "load: page and resources finished loading"));
document.addEventListener("DOMContentLoaded", () => printTo("eventOut", "DOMContentLoaded: HTML parsed"));
window.addEventListener("resize", () => printTo("eventOut", "resize: window is " + window.innerWidth + "px wide"));
window.addEventListener("scroll", () => {
  document.getElementById("backToTop").classList.toggle("show", window.scrollY > 300);
});
document.getElementById("backToTop").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Test buttons for each event group
document.getElementById("testMouseBtn").addEventListener("click", () => {
  printTo("eventOut", "Mouse test: hover the card, then click, double-click, and press the button.");
});
document.getElementById("testKeyBtn").addEventListener("click", () => {
  printTo("eventOut", "Keyboard test: click the box above and type. Each key appears here.");
});
document.getElementById("testFormBtn").addEventListener("click", () => {
  printTo("eventOut", "Form test: click the name field, leave it, then submit the form.");
});

/* ---------- MODULE 4: Event handling and triggers ---------- */

// DOM event property
document.getElementById("domPropBtn").onclick = function () {
  printTo("triggerOut", "DOM property handler: order clicked");
};

// addEventListener with a named handler, so it can be removed later
const demoBtn = document.getElementById("demoBtn");

function demoHandler() {
  printTo("triggerOut", "Demo handler ran (addEventListener)");
}

demoBtn.addEventListener("click", demoHandler);

// Trigger Event: fires a click on demoBtn from code
document.getElementById("triggerBtn").addEventListener("click", () => {
  printTo("triggerOut", "Trigger Event: calling demoBtn.click()");
  demoBtn.click();
});

// Remove Event Listener: demoBtn will no longer respond
document.getElementById("removeListenerBtn").addEventListener("click", () => {
  demoBtn.removeEventListener("click", demoHandler);
  printTo("triggerOut", "Listener removed. Trigger Event will do nothing now.");
});

// Auto Add to Cart: clicks the Masala Dosa Add to Cart button programmatically
document.getElementById("autoAddBtn").addEventListener("click", () => {
  const addBtn = document.querySelector('[data-name="Masala Dosa"] .add-btn');
  if (addBtn) {
    printTo("triggerOut", "Auto Add to Cart: clicking Masala Dosa's Add to Cart button");
    addBtn.click();
  } else {
    printTo("triggerOut", "Masala Dosa is hidden by the search filter. Clear the search first.");
  }
});

// Custom event: notify the rest of the app that an order was placed
document.addEventListener("orderPlaced", (event) => {
  printTo("triggerOut", "Custom event orderPlaced: order " + event.detail.orderId + " is " + event.detail.status);
});

document.getElementById("customBtn").addEventListener("click", () => {
  const orderEvent = new CustomEvent("orderPlaced", {
    detail: { orderId: 101, status: "Success" }
  });
  document.dispatchEvent(orderEvent);
});

/* ---------- MODULE 5: Popup boxes ---------- */

document.getElementById("alertBtn").addEventListener("click", () => {
  alert("Order placed successfully!");
  printTo("popupOut", "Alert box shown");
});

document.getElementById("confirmBtn").addEventListener("click", () => {
  const confirmed = confirm("Do you want to place the order?");
  printTo("popupOut", confirmed ? "Order confirmed (OK pressed)" : "Order cancelled (Cancel pressed)");
});

document.getElementById("nameBtn").addEventListener("click", () => {
  const name = prompt("Enter your name:");
  if (name === null || name.trim() === "") {
    printTo("popupOut", "No name entered");
    document.getElementById("customerNameOut").textContent = "";
    return;
  }
  document.getElementById("customerNameOut").textContent = "Welcome, " + name.trim() + "!";
  printTo("popupOut", "Name collected: " + name.trim());
});

/* ---------- Mini application: Food menu and cart ---------- */

const MENU = [
  { name: "Veg Fried Rice", price: 80 },
  { name: "Chicken Biryani", price: 150 },
  { name: "Masala Dosa", price: 60 },
  { name: "Sandwich", price: 50 },
  { name: "Fresh Juice", price: 40 }
];

let cart = []; // let: items are added, changed and removed

// Display food items dynamically (search filters the list)
function renderMenu(filter = "") {
  const grid = document.getElementById("menuGrid");
  grid.innerHTML = "";

  MENU
    .filter((item) => item.name.toLowerCase().includes(filter.toLowerCase()))
    .forEach((item) => {
      const card = document.createElement("article");
      card.className = "food-card";
      card.dataset.name = item.name;
      card.setAttribute("data-aos", "zoom-in");
      card.innerHTML =
        "<h3>" + item.name + "</h3>" +
        '<p class="price">₹' + item.price + "</p>" +
        '<button class="add-btn">Add to Cart</button>';
      grid.appendChild(card);
    });

  if (window.AOS) AOS.refresh();
}

// Add an item to the cart (function with parameters)
function addToCart(name, price, quantity = 1) {
  const existing = cart.find((item) => item.name === name);
  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({ name: name, price: price, quantity: quantity });
  }
  renderCart();
  document.getElementById("cartPanel").dispatchEvent(new Event("itemAdded"));
}

// Render the cart table and totals
function renderCart() {
  const body = document.getElementById("cartBody");
  body.innerHTML = "";

  if (cart.length === 0) {
    body.innerHTML = '<tr><td colspan="5">Your cart is empty.</td></tr>';
  }

  cart.forEach((item, index) => {
    const row = document.createElement("tr");
    row.innerHTML =
      "<td>" + item.name + "</td>" +
      '<td class="qty">' +
        '<button data-action="dec" data-index="' + index + '">−</button>' +
        "<span>" + item.quantity + "</span>" +
        '<button data-action="inc" data-index="' + index + '">+</button>' +
      "</td>" +
      "<td>₹" + item.price + "</td>" +
      "<td>₹" + calculateTotal(item.price, item.quantity) + "</td>" +
      '<td><button data-action="remove" data-index="' + index + '">Remove</button></td>';
    body.appendChild(row);
  });

  cartItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.getElementById("cartCount").textContent = "Items in cart: " + cartItems;

  updateBill();
}

// Calculate subtotal, GST, discount and the final bill
function updateBill() {
  const subtotal = cart.reduce((sum, item) => sum + calculateTotal(item.price, item.quantity), 0);
  const gst = calculateGST(subtotal);
  const discount = subtotal >= DISCOUNT_LIMIT ? calculateDiscount(subtotal) : 0;
  const finalBill = subtotal + gst - discount;

  document.getElementById("subtotalOut").textContent = "₹" + subtotal.toFixed(2);
  document.getElementById("gstOut").textContent = "₹" + gst.toFixed(2);
  document.getElementById("discountOut").textContent = "− ₹" + discount.toFixed(2);
  document.getElementById("grandOut").textContent = "₹" + finalBill.toFixed(2);
}

// Add to Cart buttons (event delegation on the grid)
const menuGrid = document.getElementById("menuGrid");

menuGrid.addEventListener("click", (event) => {
  const button = event.target.closest(".add-btn");
  if (!button) return;
  const card = button.closest(".food-card");
  const item = MENU.find((food) => food.name === card.dataset.name);
  addToCart(item.name, item.price, 1);
  setStatus(item.name + " added to cart.");
});

// Highlight food cards with mouseover and mouseout
menuGrid.addEventListener("mouseover", (event) => {
  const card = event.target.closest(".food-card");
  if (card) card.classList.add("highlight");
});

menuGrid.addEventListener("mouseout", (event) => {
  const card = event.target.closest(".food-card");
  if (card) card.classList.remove("highlight");
});

// Increase, decrease and remove cart items (event delegation on the table body)
document.getElementById("cartBody").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;

  const index = Number(button.dataset.index);
  const action = button.dataset.action;

  if (action === "inc") {
    cart[index].quantity++;
  } else if (action === "dec") {
    cart[index].quantity--;
    if (cart[index].quantity === 0) cart.splice(index, 1);
  } else if (action === "remove") {
    cart.splice(index, 1);
  }

  renderCart();
});

// Search food items with keyup
document.getElementById("menuSearch").addEventListener("keyup", (event) => {
  renderMenu(event.target.value);
});

// Clear cart
document.getElementById("clearCartBtn").addEventListener("click", () => {
  cart = [];
  renderCart();
  setStatus("Cart cleared.");
});

// Place order: confirm, collect name, show success, notify the app
document.getElementById("placeOrderBtn").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Your cart is empty. Add some items first.");
    return;
  }

  const confirmed = confirm("Do you want to place the order?");
  if (!confirmed) {
    setStatus("Order cancelled.");
    return;
  }

  const name = prompt("Enter your name:");
  if (name === null || name.trim() === "") {
    setStatus("Order cancelled: a name is required.");
    return;
  }

  const orderId = Math.floor(100 + Math.random() * 900);
  alert("Order placed successfully! Thank you, " + name.trim() + ". Order ID: " + orderId);

  document.dispatchEvent(new CustomEvent("orderPlaced", {
    detail: { orderId: orderId, status: "Success" }
  }));

  cart = [];
  renderCart();
  setStatus("Order " + orderId + " placed for " + name.trim() + ".");
});

/* ---------- Animation libraries ---------- */

// AOS: fade and zoom elements in as they scroll into view
if (window.AOS) {
  AOS.init({ duration: 800, once: true, offset: 60 });
}

// Vanta.js: animated net background behind the home section
if (window.VANTA && window.THREE) {
  VANTA.NET({
    el: "#home",
    mouseControls: true,
    touchControls: true,
    gyroControls: false,
    minHeight: 280.0,
    minWidth: 200.0,
    scale: 1.0,
    scaleMobile: 1.0,
    color: 0xc44d2e,
    backgroundColor: 0xf5efe3,
    points: 9.0,
    maxDistance: 20.0,
    spacing: 18.0
  });
}

// particles.js: floating particles in the menu banner
if (window.particlesJS) {
  particlesJS("particles-js", {
    particles: {
      number: { value: 40, density: { enable: true, value_area: 800 } },
      color: { value: "#3F6B4E" },
      shape: { type: "circle" },
      opacity: { value: 0.5 },
      size: { value: 3, random: true },
      line_linked: { enable: true, distance: 140, color: "#3F6B4E", opacity: 0.4, width: 1 },
      move: { enable: true, speed: 2 }
    },
    interactivity: {
      detect_on: "canvas",
      events: {
        onhover: { enable: true, mode: "grab" },
        onclick: { enable: true, mode: "push" },
        resize: true
      },
      modes: {
        grab: { distance: 140, line_linked: { opacity: 0.7 } },
        push: { particles_nb: 3 }
      }
    },
    retina_detect: true
  });
}

// CountUp.js: count the stat numbers up from 0
if (window.countUp) {
  const { CountUp } = countUp;
  new CountUp("statSections", 7).start();
  new CountUp("statFood", 5).start();
  new CountUp("statGst", 5).start();
  new CountUp("statDiscount", 10).start();
}

/* ---------- Start the application ---------- */
renderMenu();
renderCart();