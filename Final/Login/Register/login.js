// Create the default admin account the first time the site opens
if (!localStorage.getItem("user_admin")) {
    var adminUser = {
        name: "Admin",
        username: "Admin",
        password: "Admin123",
        role: "admin"
    };
    localStorage.setItem("user_admin", JSON.stringify(adminUser));
}

document.getElementById("loginForm").addEventListener("submit", function (event) {
    event.preventDefault();
    var username = document.getElementById("username").value.trim();
    var password = document.getElementById("password").value;
    var incorrectpass = document.getElementById("incorrectpass");
    var user = localStorage.getItem("user_" + username.toLowerCase());
debugger
    if (user) {
        var parsedUser = JSON.parse(user);
        if (parsedUser.password === password) {
            localStorage.setItem("user", JSON.stringify(parsedUser));
             console.log(window.location)
            // admin goes to the admin panel, normal users go to home
            if (parsedUser.role === "admin") {
                window.location.href = window?.location?.origin + "/Online-Bidding/Final/Admin/admin.html";
            } else {
                window.location.href = window?.location?.origin + "/Online-Bidding/old/index.html";
            }

        } else {
            incorrectpass.textContent = "Password is incorrect";
            incorrectpass.style.display = "block";
        }
    } else {
        incorrectpass.textContent = "User not found";
        incorrectpass.style.display = "block";
    }
});
