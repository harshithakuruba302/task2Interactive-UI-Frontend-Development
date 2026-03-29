// Login validation
document.getElementById("loginForm").addEventListener("submit", function(e){
    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;

    if(email === "" || password === ""){
        alert("All fields are required!");
        e.preventDefault();
    }
});

// Register validation
document.getElementById("registerForm").addEventListener("submit", function(e){
    let password = document.getElementById("password").value;
    let confirm = document.getElementById("confirmPassword").value;

    if(password !== confirm){
        alert("Passwords do not match!");
        e.preventDefault();
    }
});