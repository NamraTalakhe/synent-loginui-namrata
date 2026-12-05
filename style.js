
// Login Form
const loginForm = document.getElementById("loginForm");
const loginUsername = document.getElementById("loginUsername");
const loginPassword = document.getElementById("loginPassword");
const loginMessage = document.getElementById("loginMessage");

// Signup Form
const signupForm = document.getElementById("signupForm");
const signupUsername = document.getElementById("signupUsername");
const signupEmail = document.getElementById("signupEmail");
const signupPassword = document.getElementById("signupPassword");
const signupMessage = document.getElementById("signupMessage");

// Login Validation
loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const username = loginUsername.value.trim();
    const password = loginPassword.value;

    if (password.length < 6) {
        loginMessage.textContent = "Password must contain at least 6 characters.";
        loginMessage.style.color = "red";
        return;
    }

    loginMessage.textContent = "Login form submitted successfully!";
    loginMessage.style.color = "#00d9ff";

    loginForm.reset();
});

// Signup Validation
signupForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const username = signupUsername.value.trim();
    const email = signupEmail.value.trim();
    const password = signupPassword.value;

    if (username === "" || email === "" || password === "") {
        signupMessage.textContent = "Please fill in all fields.";
        signupMessage.style.color = "red";
        return;
    }

    if (password.length < 6) {
        signupMessage.textContent = "Password must contain at least 6 characters.";
        signupMessage.style.color = "red";
        return;
    }

    signupMessage.textContent = "Registration successful!";
    signupMessage.style.color = "#00d9ff";

    signupForm.reset();
});

// Switch between Login and Signup
const wrapper = document.querySelector(".auth-wrapper");

document.querySelector(".register-trigger").addEventListener("click", function(event) {
    event.preventDefault();
    wrapper.classList.add("active");
});

document.querySelector(".login-trigger").addEventListener("click", function(event) {
    event.preventDefault();
    wrapper.classList.remove("active");
});
