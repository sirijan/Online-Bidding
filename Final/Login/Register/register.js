document.getElementById("registerForm").addEventListener("submit", function (event) {
    event.preventDefault();
    var name = document.getElementById("name").value.trim();
    var password = document.getElementById("password").value;
    var confirmPassword = document.getElementById("confirmPassword").value;
    var username = document.getElementById("username").value.trim();

    if (password !== confirmPassword) {
        alert("Password do not match");
        return;
    }

    // users are saved as "user_<username>" so they never clash with auction data
    if (localStorage.getItem("user_" + username.toLowerCase()) || username.toLowerCase() === "admin") {
        alert("This username is already taken");
        return;
    }

    const user = {
        name: name,
        username: username,
        password: password,
        role: "user"
    };
    localStorage.setItem("user_" + username.toLowerCase(), JSON.stringify(user));
    alert("Registration successful, please login");
    window.location.href = "/Online-Bidding/Final/Login/Register/login.html";
});
