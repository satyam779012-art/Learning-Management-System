// =========================
// CHECK LOGIN STATUS
// =========================

const isLoggedIn =
    localStorage.getItem("isLoggedIn");


// User login nahi hai
if (isLoggedIn !== "true") {

    alert("Please login first!");

    window.location.href =
        "Login.html";

}


// =========================
// GET USER DATA
// =========================

const savedUser =
    localStorage.getItem("lmsUser");


if (savedUser) {

    const user =
        JSON.parse(savedUser);


    // Sidebar Name
    const sidebarUserName =
        document.getElementById(
            "sidebarUserName"
        );

    if (sidebarUserName) {

        sidebarUserName.textContent =
            user.name;

    }


    // Welcome Name
    const welcomeUserName =
        document.getElementById(
            "welcomeUserName"
        );

    if (welcomeUserName) {

        welcomeUserName.textContent =
            user.name;

    }


    // Profile Name
    const profileName =
        document.getElementById(
            "profileName"
        );

    if (profileName) {

        profileName.textContent =
            user.name;

    }


    // Profile Email
    const profileEmail =
        document.getElementById(
            "profileEmail"
        );

    if (profileEmail) {

        profileEmail.textContent =
            user.email;

    }

}


// =========================
// LOGOUT
// =========================

const logoutBtn =
    document.getElementById(
        "logoutBtn"
    );


if (logoutBtn) {

    logoutBtn.addEventListener(
        "click",
        function () {


            const confirmLogout =
                confirm(
                    "Are you sure you want to logout?"
                );


            if (confirmLogout) {


                localStorage.removeItem(
                    "isLoggedIn"
                );


                window.location.href =
                    "Login.html";

            }

        }

    );

}


// =========================
// SIDEBAR NAVIGATION
// =========================

const menuItems =
    document.querySelectorAll(
        ".menu-item"
    );


menuItems.forEach(function (menuItem) {


    menuItem.addEventListener(
        "click",
        function () {


            // Sabhi menu se active remove
            menuItems.forEach(
                function (item) {

                    item.classList.remove(
                        "active"
                    );

                }
            );


            // Current menu active
            menuItem.classList.add(
                "active"
            );

        }

    );

});


// =========================
// COURSE CARD FUNCTIONALITY
// =========================

function addCourseClickEvents() {


    const courseCards =
        document.querySelectorAll(
            ".dashboard-course-card"
        );


    courseCards.forEach(
        function (card) {


            card.addEventListener(
                "click",
                function () {


                    const courseName =
                        card.getAttribute(
                            "data-course"
                        );


                    localStorage.setItem(
                        "selectedCourse",
                        courseName
                    );


                    window.location.href =
                        "Course.html";

                }

            );

        }

    );

}


addCourseClickEvents();


// =========================
// COURSE PROGRESS FUNCTION
// =========================

function getCourseProgress(
    courseName,
    totalLessons
) {


    const completedLessons =
        JSON.parse(

            localStorage.getItem(
                "completed_" +
                courseName
            )

        ) || [];


    const progress =
        Math.round(

            (

                completedLessons.length /

                totalLessons

            ) * 100

        );


    return progress;

}


// =========================
// WEB DEVELOPMENT PROGRESS
// =========================

const webProgress =
    getCourseProgress(
        "web-development",
        5
    );


const webProgressText =
    document.getElementById(
        "webProgressText"
    );


const webProgressBar =
    document.getElementById(
        "webProgressBar"
    );


if (webProgressText) {

    webProgressText.textContent =
        webProgress + "%";

}


if (webProgressBar) {

    webProgressBar.style.width =
        webProgress + "%";

}


// =========================
// DATA ANALYTICS PROGRESS
// =========================

const dataProgress =
    getCourseProgress(
        "data-analytics",
        5
    );


const dataProgressText =
    document.getElementById(
        "dataProgressText"
    );


const dataProgressBar =
    document.getElementById(
        "dataProgressBar"
    );


if (dataProgressText) {

    dataProgressText.textContent =
        dataProgress + "%";

}


if (dataProgressBar) {

    dataProgressBar.style.width =
        dataProgress + "%";

}


// =========================
// JAVA PROGRESS
// =========================

const javaProgress =
    getCourseProgress(
        "java-programming",
        5
    );


const javaProgressText =
    document.getElementById(
        "javaProgressText"
    );


const javaProgressBar =
    document.getElementById(
        "javaProgressBar"
    );


if (javaProgressText) {

    javaProgressText.textContent =
        javaProgress + "%";

}


if (javaProgressBar) {

    javaProgressBar.style.width =
        javaProgress + "%";

}


// =========================
// QUIZ SCORE
// =========================

const quizScore =
    localStorage.getItem(
        "quizPercentage"
    );


const quizScoreElement =
    document.getElementById(
        "quizScore"
    );


if (
    quizScore &&
    quizScoreElement
) {

    quizScoreElement.textContent =
        quizScore + "%";

}


// =========================
// ADMIN COURSES
// =========================

const adminCourses =
    JSON.parse(

        localStorage.getItem(
            "courses"
        )

    ) || [];


console.log(
    "Admin Courses:",
    adminCourses
);
/* ==========================================
        EDULEARN LMS DASHBOARD
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    // ============================
    // User Information
    // ============================

    let studentName =
        localStorage.getItem("studentName") || "Satyam Kumar";

    let studentEmail =
        localStorage.getItem("studentEmail") || "satyam@gmail.com";


    document.getElementById("sidebarUserName").innerHTML = studentName;
    document.getElementById("welcomeUserName").innerHTML = studentName;
    document.getElementById("profileName").innerHTML = studentName;
    document.getElementById("profileEmail").innerHTML = studentEmail;


    // ============================
    // Progress Bar Animation
    // ============================

    setTimeout(function () {

        document.getElementById("webProgressBar").style.width = "75%";
        document.getElementById("dataProgressBar").style.width = "60%";
        document.getElementById("javaProgressBar").style.width = "90%";

        document.getElementById("webProgressText").innerHTML = "75%";
        document.getElementById("dataProgressText").innerHTML = "60%";
        document.getElementById("javaProgressText").innerHTML = "90%";

    },500);



    // ============================
    // Counter Animation
    // ============================

    animateCounter(".stat-card:nth-child(1) h2",6);
    animateCounter(".stat-card:nth-child(2) h2",3);
    animateCounter(".stat-card:nth-child(3) h2",4);
    animateCounter(".stat-card:nth-child(4) h2",68,"%");


    function animateCounter(selector,target,symbol=""){

        let element=document.querySelector(selector);

        let count=0;

        let speed=25;

        let timer=setInterval(function(){

            count++;

            element.innerHTML=count+symbol;

            if(count>=target){

                clearInterval(timer);

            }

        },speed);

    }



    // ============================
    // Notification Bell
    // ============================

    let bell=document.querySelector(".notification-btn");

    bell.addEventListener("click",function(){

        alert("🔔 You have 3 new notifications.");

    });



    // ============================
    // Continue Learning
    // ============================

    let buttons=document.querySelectorAll(".dashboard-course-content button");

    buttons.forEach(function(btn){

        btn.addEventListener("click",function(){

            alert("Course will open soon.");

        });

    });

});
/* ==========================================
        LOGOUT BUTTON
========================================== */

const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {

    logoutBtn.addEventListener("click", function () {

        let confirmLogout = confirm("Are you sure you want to logout?");

        if (confirmLogout) {

            alert("Logout Successfully!");

            window.location.href = "Login.html";

        }

    });

}


/* ==========================================
        ASSIGNMENT MODAL
========================================== */

const modal = document.getElementById("assignmentModal");

const closeModal = document.getElementById("closeModal");

const submitButtons =
document.querySelectorAll(".submit-assignment-btn");

submitButtons.forEach(function(button){

    button.addEventListener("click",function(){

        document.getElementById("selectedAssignmentTitle").innerHTML =
        this.parentElement.querySelector("h3").innerHTML;

        modal.style.display="flex";

    });

});


if(closeModal){

closeModal.addEventListener("click",function(){

modal.style.display="none";

});

}


window.onclick=function(event){

if(event.target==modal){

modal.style.display="none";

}

}


/* ==========================================
        SUBMIT ASSIGNMENT
========================================== */

const assignmentForm =
document.getElementById("submitAssignmentForm");

if(assignmentForm){

assignmentForm.addEventListener("submit",function(e){

e.preventDefault();

alert("✅ Assignment Submitted Successfully!");

modal.style.display="none";

assignmentForm.reset();

});

}


/* ==========================================
        LIVE DATE & TIME
========================================== */

const header =
document.querySelector(".dashboard-header");

const dateBox=document.createElement("div");

dateBox.style.fontSize="15px";

dateBox.style.color="#ddd";

header.appendChild(dateBox);

setInterval(function(){

const now=new Date();

dateBox.innerHTML=now.toLocaleString();

},1000);


/* ==========================================
        QUIZ SCORE
========================================== */

let score=0;

const quiz=document.getElementById("quizScore");

let quizTimer=setInterval(function(){

score++;

quiz.innerHTML=score+"%";

if(score>=92){

clearInterval(quizTimer);

}

},25);


/* ==========================================
        COURSE BUTTONS
========================================== */

document.querySelectorAll(".dashboard-course-content button")
.forEach(function(button){

button.addEventListener("click",function(){

alert("🚀 Opening Course...");

});

});


/* ==========================================
        SIDEBAR ACTIVE MENU
========================================== */

const menuItems=
document.querySelectorAll(".menu-item");

menuItems.forEach(function(item){

item.addEventListener("click",function(){

menuItems.forEach(function(link){

link.classList.remove("active");

});

this.classList.add("active");

});

});


/* ==========================================
        PAGE LOADED
========================================== */

console.log("EduLearn Dashboard Loaded Successfully 🚀");
/* ==========================================
        WELCOME POPUP
========================================== */

window.addEventListener("load", function () {

    setTimeout(function () {

        alert("🎉 Welcome to EduLearn LMS Dashboard!");

    }, 800);

});


/* ==========================================
        COURSE SEARCH
========================================== */

const searchInput = document.getElementById("courseSearch");

if (searchInput) {

    searchInput.addEventListener("keyup", function () {

        let value = this.value.toLowerCase();

        let cards = document.querySelectorAll(".dashboard-course-card");

        cards.forEach(function (card) {

            let title = card.querySelector("h3").innerText.toLowerCase();

            if (title.includes(value)) {

                card.style.display = "block";

            } else {

                card.style.display = "none";

            }

        });

    });

}


/* ==========================================
        DARK MODE
========================================== */

const darkBtn = document.getElementById("darkModeBtn");

if (darkBtn) {

    darkBtn.addEventListener("click", function () {

        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {

            darkBtn.innerHTML = "☀ Light Mode";

        } else {

            darkBtn.innerHTML = "🌙 Dark Mode";

        }

    });

}


/* ==========================================
        TOAST NOTIFICATION
========================================== */

function showToast(message) {

    let toast = document.createElement("div");

    toast.innerHTML = message;

    toast.style.position = "fixed";

    toast.style.bottom = "30px";

    toast.style.right = "30px";

    toast.style.padding = "15px 25px";

    toast.style.background = "#2563eb";

    toast.style.color = "#fff";

    toast.style.borderRadius = "10px";

    toast.style.boxShadow = "0 10px 25px rgba(0,0,0,.3)";

    toast.style.zIndex = "99999";

    document.body.appendChild(toast);

    setTimeout(function () {

        toast.remove();

    }, 3000);

}

showToast("🚀 Dashboard Ready");


/* ==========================================
        AUTO SAVE USER
========================================== */

localStorage.setItem("studentName", document.getElementById("profileName").innerText);

localStorage.setItem("studentEmail", document.getElementById("profileEmail").innerText);


/* ==========================================
        ACHIEVEMENT BADGE
========================================== */

setTimeout(function () {

    showToast("🏆 Achievement Unlocked : Active Learner");

}, 5000);


/* ==========================================
        DAILY MOTIVATION
========================================== */

const quotes = [

"📚 Learn something new every day.",

"🚀 Success comes from consistency.",

"💡 Practice makes perfect.",

"🎯 Stay focused on your goals.",

"🔥 Never stop learning."

];

const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];

console.log(randomQuote);


/* ==========================================
        LIVE CLOCK
========================================== */

function liveClock() {

    const clock = document.getElementById("liveClock");

    if (clock) {

        clock.innerHTML = new Date().toLocaleTimeString();

    }

}

setInterval(liveClock, 1000);


/* ==========================================
        RANDOM PROGRESS UPDATE
========================================== */

setInterval(function () {

    let progress = Math.floor(Math.random() * 20) + 75;

    let bar = document.getElementById("webProgressBar");

    let text = document.getElementById("webProgressText");

    if (bar && text) {

        bar.style.width = progress + "%";

        text.innerHTML = progress + "%";

    }

}, 10000);


/* ==========================================
        PAGE LOADER
========================================== */

window.onload = function () {

    console.log("✅ EduLearn LMS Fully Loaded");

};


/* ==========================================
        END
========================================== */

console.log("🚀 Dashboard Ready Successfully");