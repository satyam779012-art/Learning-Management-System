// ======================================
// EduVerse LMS Professional JavaScript
// ======================================

// Page Loading Animation
window.addEventListener("load", () => {
    document.body.classList.add("loaded");
});

// =============================
// Sticky Navbar
// =============================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        navbar.style.background = "rgba(7,20,46,.95)";
        navbar.style.boxShadow = "0 10px 30px rgba(0,0,0,.3)";

    } else {

        navbar.style.background = "rgba(255,255,255,.08)";
        navbar.style.boxShadow = "none";

    }

});

// =============================
// Smooth Scroll
// =============================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});

// =============================
// Course Button
// =============================

document.querySelectorAll(".course-footer button").forEach(button => {

    button.addEventListener("click", () => {

        alert("Course Enrollment Coming Soon 🚀");

    });

});

// =============================
// Contact Form
// =============================

const contactForm = document.querySelector(".contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", function (e) {

        e.preventDefault();

        alert("Message Sent Successfully ✅");

        contactForm.reset();

    });

}

// =============================
// Newsletter
// =============================

const newsletter = document.querySelector(".newsletter form");

if (newsletter) {

    newsletter.addEventListener("submit", function (e) {

        e.preventDefault();

        alert("Thank You For Subscribing ❤️");

        newsletter.reset();

    });

}

// =============================
// Counter Animation
// =============================

const counters = document.querySelectorAll(".stat-box h2");

const speed = 200;

counters.forEach(counter => {

    const animate = () => {

        const value = +counter.innerText.replace(/\D/g, "");

        const data = +counter.getAttribute("data-count") || value;

        const time = Math.ceil(data / speed);

        if (value < data) {

            counter.innerText = value + time;

            setTimeout(animate, 20);

        } else {

            counter.innerText = data + "+";

        }

    };

    animate();

});

// =============================
// Scroll Animation
// =============================

const revealElements = document.querySelectorAll(

".feature-card,.course-card,.testimonial-card,.stat-box,.about,.contact-container"

);

window.addEventListener("scroll", reveal);

function reveal() {

    revealElements.forEach(element => {

        const windowHeight = window.innerHeight;

        const revealTop = element.getBoundingClientRect().top;

        const revealPoint = 120;

        if (revealTop < windowHeight - revealPoint) {

            element.classList.add("active");

        }

    });

}

reveal();

// =============================
// Floating Dashboard Effect
// =============================

const dashboard = document.querySelector(".dashboard-card");

document.addEventListener("mousemove", (e) => {

    if (!dashboard) return;

    const x = (window.innerWidth / 2 - e.pageX) / 30;

    const y = (window.innerHeight / 2 - e.pageY) / 30;

    dashboard.style.transform =
        `rotateY(${x}deg) rotateX(${-y}deg)`;

});

// =============================
// Scroll To Top Button
// =============================

const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";

topBtn.id = "topBtn";

document.body.appendChild(topBtn);

topBtn.style.position = "fixed";
topBtn.style.bottom = "30px";
topBtn.style.right = "30px";
topBtn.style.width = "50px";
topBtn.style.height = "50px";
topBtn.style.border = "none";
topBtn.style.borderRadius = "50%";
topBtn.style.background = "#06b6d4";
topBtn.style.color = "#fff";
topBtn.style.fontSize = "22px";
topBtn.style.cursor = "pointer";
topBtn.style.display = "none";
topBtn.style.zIndex = "999";

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.onclick = () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

};

// =============================
// Typing Effect
// =============================

const title = document.querySelector(".hero-left h1");

if (title) {

    const text = title.innerHTML;

    title.innerHTML = "";

    let i = 0;

    function typing() {

        if (i < text.length) {

            title.innerHTML += text.charAt(i);

            i++;

            setTimeout(typing, 35);

        }

    }

    typing();

}

console.log("🚀 EduVerse LMS Loaded Successfully");