
document.getElementById("loginForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let role = document.getElementById("role").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if (role === "" || email === "" || password === "") {
        alert("Please fill all the fields!");
        return;
    }

    alert("Login page is working! Authentication will be connected next.");

});
