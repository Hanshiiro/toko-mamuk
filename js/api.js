function getUsers() {
    const stored = localStorage.getItem("users");
    if (stored) {
        try {
            return JSON.parse(stored);
        } catch (err) {
            console.error("Gagal membaca data pengguna:", err);
            localStorage.removeItem("users");
        }
    }

    const defaultUsers = [
        { username: "admin", password: "123", role: "admin" },
        { username: "user", password: "123", role: "client" }
    ];

    localStorage.setItem("users", JSON.stringify(defaultUsers));
    return defaultUsers;
}

function saveUsers(users) {
    localStorage.setItem("users", JSON.stringify(users));
}

function postData(url, data) {
    return new Promise((resolve) => {
        setTimeout(() => {

            if (url.includes("login")) {
                const users = getUsers();
                const user = users.find(u => u.username === data.username && u.password === data.password);

                if (user) {
                    resolve({ role: user.role });
                } else {
                    resolve({ role: "none" });
                }
                return;
            }

            if (url.includes("register")) {
                const users = getUsers();

                if (!data.username || data.password.length < 4) {
                    resolve({ success: false, message: "Username wajib dan password minimal 4 karakter." });
                    return;
                }

                const exists = users.some(u => u.username === data.username);
                if (exists) {
                    resolve({ success: false, message: "Username sudah terdaftar." });
                    return;
                }

                users.push({ username: data.username, password: data.password, role: "client" });
                saveUsers(users);
                resolve({ success: true });
                return;
            }

            resolve({ success: false });

        }, 800);
    });
}