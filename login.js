const form = document.getElementById("loginForm");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();
    
    
    let users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find(user => user.username === username && user.password === password);

    if (user) {
        window.location.href = "access.html";
    } else {
        alert("Invalid login details");
    }

    const userError = document.getElementById("userError");
    const passError = document.getElementById("passError");

    userError.textContent = "";
    passError.textContent = "";

    let valid = true;

    if (username === "") {
        userError.textContent = "Username required";
        valid = false;
    }

    if (password === "") {
        passError.textContent = "Password required";
        valid = false;
    }

    if (!valid) return;

    // 👉 SIMPLE LOGIN CHECK
    // if (username === "admin" && password === "1234") {
    //     // ✅ redirect
    //     window.location.href = "access.html";
    // } else {
    //     alert("Invalid login details");
    // }
});