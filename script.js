
function showLogin() {

    document.getElementById("loginSection").style.display = "block";
    document.getElementById("registerSection").style.display = "none";

    document.getElementById("loginTab").classList.add("active");
    document.getElementById("registerTab").classList.remove("active");
}

function showRegister() {

    document.getElementById("loginSection").style.display = "none";
    document.getElementById("registerSection").style.display = "block";

    document.getElementById("registerTab").classList.add("active");
    document.getElementById("loginTab").classList.remove("active");
}

// Register Account

document.getElementById("registerForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("regName").value;
    let email = document.getElementById("regEmail").value.trim().toLowerCase();
    let password = document.getElementById("regPassword").value;
    let role = document.getElementById("regRole").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let existingUser = users.find(function(user) {
        return user.email === email;
    });

    if (existingUser) {
        alert("Email already registered!");
        return;
    }

    users.push({
        name: name,
        email: email,
        password: password,
        role: role
    });

    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration successful! Please login.");

    document.getElementById("registerForm").reset();

    showLogin();
});

// Login Account

document.getElementById("loginForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let email = document.getElementById("email").value.trim().toLowerCase();
    let password = document.getElementById("password").value;
    let role = document.getElementById("role").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let user = users.find(function(user) {
        return user.email === email &&
               user.password === password &&
               user.role === role;
    });

    if (users.length > 0 && !user) {
        alert("Invalid email, password or role!");
        return;
    }

    window.location.href = "dashboard.html?role=" + role;

});
