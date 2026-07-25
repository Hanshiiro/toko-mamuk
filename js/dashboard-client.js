/* ========================================================
   INIT USER
======================================================== */
const username = localStorage.getItem('username') || 'Client User';
const initial = username.charAt(0).toUpperCase();


/* ========================================================
   DATA (SYNC DARI ADMIN)
======================================================== */

// PRODUK DARI ADMIN
let products = JSON.parse(localStorage.getItem('products')) || [];

// CART CLIENT
let cart = JSON.parse(localStorage.getItem('client_cart')) || [];

// ORDER GLOBAL
let orders = JSON.parse(localStorage.getItem('orders')) || [];


/* ========================================================
   INIT DASHBOARD
======================================================== */
function init() {

    document.getElementById('top-username').innerText = username;
    document.getElementById('greet-name').innerText = username;
    document.getElementById('setting-name').innerText = username;

    document.getElementById('top-avatar').innerText = initial;
    document.getElementById('setting-avatar').innerText = initial;

    renderProducts();
    renderCart();
    renderOrders();
    updateStats();
}


/* ========================================================
   FORMAT RUPIAH
======================================================== */
function formatRp(n){
    return new Intl.NumberFormat('id-ID',{
        style:'currency',
        currency:'IDR',
        minimumFractionDigits:0
    }).format(n);
}


/* ========================================================
   NAVIGATION
======================================================== */
function switchTab(id, el) {

    document.querySelectorAll('.nav-item')
        .forEach(i => i.classList.remove('active'));

    el.classList.add('active');

    document.querySelectorAll('.section')
        .forEach(s => s.classList.remove('active'));

    document.getElementById(id).classList.add('active');

    document.getElementById('header-title').innerText = id.toUpperCase();
}


/* ========================================================
   UPDATE STATS
======================================================== */
function updateStats() {

    document.getElementById('stat-products').innerText = products.length;

    let cartCount = cart.reduce((a, b) => a + b.qty, 0);

    document.getElementById('stat-cart').innerText = cartCount;

    document.getElementById('cart-badge').innerText = cartCount;

    document.getElementById('stat-orders').innerText =
        orders.filter(o => o.buyer === username).length;
}


/* ========================================================
   RENDER PRODUCTS
======================================================== */
function renderProducts() {

    const list = document.getElementById('product-list');

    if(products.length === 0){
        list.innerHTML = "<p style='color:#aaa'>Belum ada produk dari admin</p>";
        return;
    }

    list.innerHTML = products.map(p => `
        <div class="product-card">
            <img src="https://via.placeholder.com/300" class="product-img">
            <div class="product-info">
                <p style="font-weight:600">${p.name}</p>
                <p class="product-price">${formatRp(p.price)}</p>
                <button class="btn btn-primary" onclick="addToCart('${p.name}')">Tambah</button>
            </div>
        </div>
    `).join('');
}


/* ========================================================
   ADD TO CART
======================================================== */
function addToCart(name) {

    let product = products.find(p => p.name === name);

    if(!product) return;

    let exist = cart.find(i => i.name === name);

    if(exist){
        exist.qty++;
    } else {
        cart.push({
            name: product.name,
            price: product.price,
            qty: 1
        });
    }

    saveCart();
    alert("Ditambahkan ke keranjang");
}


/* ========================================================
   CART RENDER
======================================================== */
function renderCart() {

    const tbody = document.getElementById('cart-tbody');
    const summary = document.getElementById('cart-summary');

    tbody.innerHTML = cart.map((item, i) => `
        <tr>
            <td>${item.name}</td>
            <td>${formatRp(item.price)}</td>
            <td>
                <button class="btn-icon" onclick="changeQty(${i},-1)">-</button>
                ${item.qty}
                <button class="btn-icon" onclick="changeQty(${i},1)">+</button>
            </td>
            <td>${formatRp(item.price * item.qty)}</td>
            <td><button class="btn btn-danger" onclick="removeItem(${i})">X</button></td>
        </tr>
    `).join('');

    summary.style.display = cart.length ? 'block' : 'none';

    let total = cart.reduce((s, i) => s + i.price * i.qty, 0);

    document.getElementById('cart-total').innerText = formatRp(total);
}


/* ========================================================
   CART ACTION
======================================================== */
function changeQty(i, d) {

    cart[i].qty += d;

    if(cart[i].qty <= 0){
        cart.splice(i, 1);
    }

    saveCart();
}

function removeItem(i){
    cart.splice(i, 1);
    saveCart();
}

function saveCart(){
    localStorage.setItem('client_cart', JSON.stringify(cart));
    renderCart();
    updateStats();
}


/* ========================================================
   CHECKOUT
======================================================== */
function checkout() {

    if(cart.length === 0){
        alert("Keranjang kosong");
        return;
    }

    let total = cart.reduce((s, i) => s + i.price * i.qty, 0);

    let newOrder = {
        id: "ORD-" + Date.now(),
        buyer: username,
        product: cart.map(i => `${i.name} (x${i.qty})`).join(", "),
        total: total,
        status: "pending"
    };

    orders.unshift(newOrder);

    localStorage.setItem('orders', JSON.stringify(orders));

    cart = [];
    saveCart();

    renderOrders();

    alert("Checkout berhasil");
}


/* ========================================================
   ORDERS
======================================================== */
function renderOrders() {

    let myOrders = orders.filter(o => o.buyer === username);

    document.getElementById('orders-tbody').innerHTML =
        myOrders.map(o => `
        <tr>
            <td>${o.id}</td>
            <td>${o.product}</td>
            <td>${formatRp(o.total)}</td>
            <td><span class="badge status-pending">${o.status}</span></td>
        </tr>
    `).join('');
}


/* ========================================================
   LOGOUT
======================================================== */
function logout() {
    if(confirm("Keluar akun?")){
        localStorage.removeItem('username');
        window.location.href = "index.html";
    }
}


/* ========================================================
   INIT RUN
======================================================== */
window.onload = init;