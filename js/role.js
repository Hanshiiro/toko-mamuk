/* =========================
   ROLE SELECTION SYSTEM
   TERHUBUNG KE LOGIN + DASHBOARD
========================= */

function selectRole(role) {

    // simpan role yang dipilih user
    localStorage.setItem("selectedRole", role);

    // ambil username dari login
    const username = localStorage.getItem("username");

    // safety check: kalau tidak ada session login
    if (!username || localStorage.getItem("isLogin") !== "true") {
        alert("Session tidak ditemukan. Silakan login ulang.");
        window.location.href = "index.html";
        return;
    }

    // routing berdasarkan role
    if (role === "admin") {

        alert("Masuk sebagai Admin");
        window.location.href = "dashboard-admin.html";

    } 
    else if (role === "client") {

        alert("Masuk sebagai Client");
        window.location.href = "dashboard-client.html";

    } 
    else {

        console.error("Role tidak valid");
        alert("Role tidak dikenali");
    }
}


/* =========================
   OPTIONAL AUTO CHECK
   (kalau user sudah login)
========================= */

window.onload = function () {

    const role = localStorage.getItem("selectedRole");
    const isLogin = localStorage.getItem("isLogin");

    // kalau sudah login + role admin
    if (isLogin === "true" && role === "admin") {
        // bisa auto redirect jika ingin
        // window.location.href = "dashboard-admin.html";
    }

    // kalau sudah login + role client
    if (isLogin === "true" && role === "client") {
        // window.location.href = "dashboard-client.html";
    }
};