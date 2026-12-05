
// ========== LOGIN FORM ==========

const loginForm = document.getElementById("loginForm");
const usernameInput = document.getElementById("loginUsername");
const passwordInput = document.getElementById("loginPassword");
const message = document.getElementById("loginMessage");

loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const username = usernameInput.value.trim();
    const password = passwordInput.value;

    if (username === "" || password === "") {
        message.textContent = "Please fill in all fields.";
        message.style.color = "#ff4d4d";
        return;
    }

    if (password.length < 6) {
        message.textContent = "Password must contain at least 6 characters.";
        message.style.color = "#ff4d4d";
        return;
    }

    message.textContent = "Login successful!";
    message.style.color = "#fb83b5";
    loginForm.reset();
});


// ========== REGISTER FORM ==========

const signupForm = document.getElementById("signupForm");
const signupUsername = document.getElementById("signupUsername");
const signupEmail = document.getElementById("signupEmail");
const signupPassword = document.getElementById("signupPassword");
const signupMessage = document.getElementById("signupMessage");

signupForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const username = signupUsername.value.trim();
    const email = signupEmail.value.trim();
    const password = signupPassword.value;
    signupMessage.textContent = "";

    // Check empty fields
    if (username === "" || email === "" || password === "") {
        signupMessage.textContent = "Please fill in all fields.";
        signupMessage.style.color = "#ff4d4d";
        return;
    }

    // Check username length
if (username.length < 3) {
    signupMessage.textContent = "Username must contain at least 3 characters.";
    signupMessage.style.color = "#ff4d4d";
    return;
}
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        signupMessage.textContent = "Please enter a valid email address.";
        signupMessage.style.color = "#ff4d4d";
        return;
    }

    // Check password length
    if (password.length < 6) {
        signupMessage.textContent = "Password must contain at least 6 characters.";
        signupMessage.style.color = "#ff4d4d";
        return;
    }

    signupMessage.textContent = "Registration successful!";
    signupMessage.style.color = "#fb83b5";

    signupForm.reset();
});
// ========== SWITCH LOGIN / REGISTER ==========

const wrapper = document.querySelector(".auth-wrapper");

document.querySelector(".register-trigger").addEventListener("click", function(event) {
    event.preventDefault();

    message.textContent = "";
    signupMessage.textContent = "";

    wrapper.classList.add("toggled");
});

document.querySelector(".login-trigger").addEventListener("click", function(event) {
    event.preventDefault();

    message.textContent = "";
    signupMessage.textContent = "";

    wrapper.classList.remove("toggled");
});
