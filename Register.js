// ==========================================
// EduVerse LMS Register JavaScript
// ==========================================

// =============================
// Show / Hide Password
// =============================

const toggleIcons = document.querySelectorAll(".toggle-password");

toggleIcons.forEach(icon => {

    icon.addEventListener("click", () => {

        const input = icon.previousElementSibling;

        if (input.type === "password") {

            input.type = "text";

            icon.innerHTML = '<i class="fa-solid fa-eye-slash"></i>';

        } else {

            input.type = "password";

            icon.innerHTML = '<i class="fa-solid fa-eye"></i>';

        }

    });

});

// =============================
// Register Form
// =============================

const form = document.getElementById("registerForm");

form.addEventListener("submit", function(e){

    e.preventDefault();

    const fullname = document.getElementById("fullname").value.trim();

    const email = document.getElementById("email").value.trim();

    const mobile = document.getElementById("mobile").value.trim();

    const password = document.getElementById("password").value;

    const confirmPassword = document.getElementById("confirmPassword").value;

    const emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const mobilePattern =
    /^[6-9]\d{9}$/;

    if(fullname.length < 3){

        alert("Full Name must contain at least 3 characters.");

        return;

    }

    if(!emailPattern.test(email)){

        alert("Please enter a valid Email.");

        return;

    }

    if(!mobilePattern.test(mobile)){

        alert("Enter a valid 10-digit Mobile Number.");

        return;

    }

    if(password.length < 6){

        alert("Password must be at least 6 characters.");

        return;

    }

    if(password !== confirmPassword){

        alert("Passwords do not match.");

        return;

    }

    const btn = document.querySelector(".register-btn");

    btn.innerHTML = "Creating Account...";

    btn.disabled = true;

    setTimeout(() => {

        alert("🎉 Registration Successful!");

        window.location.href="login.html";

    },2000);

});

// =============================
// Profile Preview
// =============================

const profile =
document.getElementById("profile");

if(profile){

profile.addEventListener("change",function(){

const file=this.files[0];

if(file){

console.log("Selected File:",file.name);

}

});

}

// =============================
// Input Animation
// =============================

document.querySelectorAll("input,textarea,select")

.forEach(item=>{

item.addEventListener("focus",()=>{

item.parentElement.style.transform="scale(1.02)";

});

item.addEventListener("blur",()=>{

item.parentElement.style.transform="scale(1)";

});

});

// =============================
// Enter Key Submit
// =============================

document.addEventListener("keypress",(e)=>{

if(e.key==="Enter"){

form.requestSubmit();

}

});

console.log("✅ EduVerse Register Loaded Successfully");