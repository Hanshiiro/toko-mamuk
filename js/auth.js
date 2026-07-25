/* =========================
   LOGIN SYSTEM
   TERHUBUNG KE ROLE FLOW
========================= */

function login() {
    let username = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value.trim();

    if (!username || !password) {
        alert("Isi semua field!");
        return;
    }

    postData("api/login.php", { username, password })
        .then(data => {

            // LOGIN BERHASIL (ADMIN / CLIENT)
            if (data.role === "admin" || data.role === "client") {

                localStorage.setItem("isLogin", "true");
                localStorage.setItem("username", username);
                localStorage.setItem("userRole", data.role);

                // penting: reset role lama agar tidak bentrok
                localStorage.removeItem("selectedRole");

                alert("Login berhasil");

                // ke halaman role selection
                window.location.href = "role.html";

            } else {
                alert("Login gagal");
            }

        });
}


/* =========================
   REGISTER SYSTEM
========================= */

function register() {
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();
    const confirm = document.getElementById("confirmPassword").value.trim();

    if (!username || !password || !confirm) {
        alert("Isi semua field!");
        return;
    }

    if (password !== confirm) {
        alert("Password tidak sama");
        return;
    }

    postData("api/register.php", { username, password })
        .then(res => {

            if (res.success) {
                alert("Berhasil register");
                window.location.href = "index.html";
            } else {
                alert("Gagal register");
            }

        });
}