// ======================================
// EduVerse LMS Login JavaScript
// ======================================

// Show / Hide Password

const password = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

if (togglePassword) {

    togglePassword.addEventListener("click", function () {

        if (password.type === "password") {

            password.type = "text";

            this.innerHTML = '<i class="fa-solid fa-eye-slash"></i>';

        } else {

            password.type = "password";

            this.innerHTML = '<i class="fa-solid fa-eye"></i>';

        }

    });

}

// ================================
// Login Form
// ================================

const form = document.getElementById("loginForm");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const email = document.getElementById("email").value.trim();

    const pass = document.getElementById("password").value.trim();

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {

        alert("Please Enter Email");

        return;

    }

    if (!emailPattern.test(email)) {

        alert("Invalid Email");

        return;

    }

    if (pass.length < 6) {

        alert("Password must be at least 6 characters");

        return;

    }

    const btn = document.querySelector(".login-btn");

    btn.innerHTML = "Logging in...";

    btn.disabled = true;

    setTimeout(() => {

        alert("Login Successful 🎉");

        window.location.href = "dashboard.html";

    }, 2000);

});

// ================================
// Enter Key Login
// ================================

document.addEventListener("keypress", function (e) {

    if (e.key === "Enter") {

        form.requestSubmit();

    }

});

// ================================
// Remember Me
// ================================

const remember = document.querySelector(
    'input[type="checkbox"]'
);

window.onload = () => {

    if (localStorage.getItem("rememberEmail")) {

        document.getElementById("email").value =
            localStorage.getItem("rememberEmail");

        remember.checked = true;

    }

};

remember.addEventListener("change", function () {

    if (this.checked) {

        localStorage.setItem(

            "rememberEmail",

            document.getElementById("email").value

        );

    } else {

        localStorage.removeItem("rememberEmail");

    }

});

// ================================
// Input Animation
// ================================

const inputs = document.querySelectorAll("input");

inputs.forEach(input => {

    input.addEventListener("focus", () => {

        input.parentElement.style.transform =
            "scale(1.02)";

    });

    input.addEventListener("blur", () => {

        input.parentElement.style.transform =
            "scale(1)";

    });

});

console.log("EduVerse Login Loaded Successfully 🚀");