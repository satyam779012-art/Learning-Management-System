// =========================
// ADMIN DASHBOARD
// =========================


// Dashboard Data

let totalStudents =
    JSON.parse(
        localStorage.getItem("students")
    ) || [];


let totalCourses =
    JSON.parse(
        localStorage.getItem("courses")
    ) || [];


let totalAssignments =
    JSON.parse(
        localStorage.getItem("assignments")
    ) || [];


let totalQuizzes =
    JSON.parse(
        localStorage.getItem("quizzes")
    ) || [];


// =========================
// KPI UPDATE
// =========================

document.getElementById("totalStudents").textContent =
    totalStudents.length;

document.getElementById("totalCourses").textContent =
    totalCourses.length;

document.getElementById("totalAssignments").textContent =
    totalAssignments.length;

document.getElementById("totalQuizzes").textContent =
    totalQuizzes.length;


// =========================
// ADD COURSE
// =========================

document.getElementById("addCourseBtn")
.addEventListener("click", function () {

    const courseName =
        prompt("Enter Course Name");

    if (courseName) {

        totalCourses.push(courseName);

        localStorage.setItem(
            "courses",
            JSON.stringify(totalCourses)
        );

        alert("Course Added Successfully");

        location.reload();

    }

});


// =========================
// ADD LESSON
// =========================

document.getElementById("addLessonBtn")
.addEventListener("click", function () {

    const lesson =
        prompt("Enter Lesson Name");

    if (lesson) {

        let lessons =
            JSON.parse(
                localStorage.getItem("lessons")
            ) || [];

        lessons.push(lesson);

        localStorage.setItem(
            "lessons",
            JSON.stringify(lessons)
        );

        alert("Lesson Added Successfully");

    }

});


// =========================
// ADD ASSIGNMENT
// =========================

document.getElementById("addAssignmentBtn")
.addEventListener("click", function () {

    const assignment =
        prompt("Enter Assignment Name");

    if (assignment) {

        totalAssignments.push(assignment);

        localStorage.setItem(
            "assignments",
            JSON.stringify(totalAssignments)
        );

        alert("Assignment Added");

        location.reload();

    }

});


// =========================
// ADD QUIZ
// =========================

document.getElementById("addQuizBtn")
.addEventListener("click", function () {

    const quiz =
        prompt("Enter Quiz Name");

    if (quiz) {

        totalQuizzes.push(quiz);

        localStorage.setItem(
            "quizzes",
            JSON.stringify(totalQuizzes)
        );

        alert("Quiz Added");

        location.reload();

    }

});


// =========================
// LOAD REGISTERED STUDENTS
// =========================

const studentTable =
    document.getElementById("studentTable");


const registeredUser =
    JSON.parse(
        localStorage.getItem("lmsUser")
    );


if (registeredUser) {

    studentTable.innerHTML += `

    <tr>

        <td>${registeredUser.name}</td>

        <td>${registeredUser.email}</td>

        <td>Web Development</td>

        <td>Active</td>

    </tr>

    `;

}


// =========================
// LOGOUT
// =========================

document.getElementById("logoutBtn")
.addEventListener("click", function () {

    localStorage.removeItem("isLoggedIn");

    alert("Logout Successful");

    window.location.href = "Login.html";

});