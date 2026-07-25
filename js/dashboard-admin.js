/* ======================
   INIT USER
====================== */
document.getElementById("name").innerText =
localStorage.getItem("username");

document.getElementById("username").innerText =
localStorage.getItem("username");


/* ======================
   DATA PRODUK (SYNC STORAGE)
====================== */

// ambil dari localStorage kalau ada, kalau tidak pakai default
let products = JSON.parse(localStorage.getItem("products")) || [
    { name: "Keyboard", price: 300000 },
    { name: "Mouse", price: 150000 }
];


/* ======================
   SAVE PRODUCTS (PENTING)
====================== */
function saveProducts() {
    localStorage.setItem("products", JSON.stringify(products));
}


/* ======================
   NAVIGATION
====================== */
function showSection(id){
    document.getElementById("dashboard").style.display="none";
    document.getElementById("products").style.display="none";
    document.getElementById("orders").style.display="none";

    document.getElementById(id).style.display="block";
}


/* ======================
   LOGOUT
====================== */
function logout(){
    if(confirm("Yakin logout?")){
        localStorage.clear();
        window.location.href="index.html";
    }
}


/* ======================
   RENDER PRODUCT
====================== */
function render(){
    let html = "";

    products.forEach((p, i) => {
        html += `
        <tr>
            <td>${p.name}</td>
            <td>Rp ${p.price}</td>
            <td>
                <button class="action edit" onclick="editProduct(${i})">Edit</button>
                <button class="action delete" onclick="hapus(${i})">Hapus</button>
            </td>
        </tr>`;
    });

    document.getElementById("productList").innerHTML = html;
}


/* ======================
   HAPUS PRODUK
====================== */
function hapus(i){
    if(confirm("Hapus produk ini?")){
        products.splice(i, 1);
        saveProducts();
        render();
    }
}


/* ======================
   TAMBAH PRODUK (BARU)
====================== */
function tambahProduk() {
    let nama = prompt("Nama produk:");
    let harga = prompt("Harga produk:");

    if (!nama || !harga) return;

    products.push({
        name: nama,
        price: parseInt(harga)
    });

    saveProducts();
    render();
}


/* ======================
   EDIT PRODUK (OPTIONAL SIMPLE)
====================== */
function editProduct(i) {
    let namaBaru = prompt("Edit nama:", products[i].name);
    let hargaBaru = prompt("Edit harga:", products[i].price);

    if (!namaBaru || !hargaBaru) return;

    products[i].name = namaBaru;
    products[i].price = parseInt(hargaBaru);

    saveProducts();
    render();
}


/* ======================
   INIT RENDER
====================== */
render();