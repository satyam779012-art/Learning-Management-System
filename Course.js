// =========================
// SELECTED COURSE
// =========================

const selectedCourse =
    localStorage.getItem("selectedCourse");


// =========================
// COURSE DATA
// =========================

const courses = {

    "web-development": {

        title: "Web Development",

        description:
            "Learn HTML, CSS and JavaScript from basic to advanced.",

        lessons: [
            "HTML Fundamentals",
            "CSS Styling and Layout",
            "JavaScript Basics",
            "DOM Manipulation",
            "Responsive Web Design"
        ]

    },


    "data-analytics": {

        title: "Data Analytics",

        description:
            "Learn Excel, SQL, Python and Power BI for Data Analytics.",

        lessons: [
            "Excel Fundamentals",
            "SQL Basics",
            "Python for Data Analysis",
            "Pandas and NumPy",
            "Power BI Dashboard"
        ]

    },


    "java-programming": {

        title: "Java Programming",

        description:
            "Learn Core Java and Object-Oriented Programming concepts.",

        lessons: [
            "Java Basics",
            "OOP Concepts",
            "Inheritance and Polymorphism",
            "Exception Handling",
            "JDBC Database Connectivity"
        ]

    }

};


// =========================
// COURSE CHECK
// =========================

if (!selectedCourse) {

    alert("Please select a course first!");

    window.location.href =
        "Dashboard.HTML";

}


// =========================
// COURSE DATA
// =========================

const course =
    courses[selectedCourse];


// =========================
// COURSE DETAILS
// =========================

document.getElementById(
    "courseTitle"
).textContent =
    course.title;


document.getElementById(
    "courseDescription"
).textContent =
    course.description;


// =========================
// GET SAVED PROGRESS
// =========================

let completedLessons =
    JSON.parse(

        localStorage.getItem(

            "completed_" +
            selectedCourse

        )

    ) || [];


// =========================
// LESSONS SHOW
// =========================

const lessonsContainer =
    document.getElementById(
        "lessonsContainer"
    );


course.lessons.forEach(

    function (lesson, index) {


        const lessonCard =
            document.createElement(
                "div"
            );


        lessonCard.className =
            "lesson-card";


        lessonCard.innerHTML = `

            <div class="lesson-info">

                <div class="lesson-number">

                    ${index + 1}

                </div>


                <div>

                    <h3>

                        ${lesson}

                    </h3>


                    <p>

                        Lesson ${index + 1}

                    </p>

                </div>

            </div>


            <div class="lesson-actions">


                <button
                    class="lesson-btn open-lesson-btn">

                    Open Lesson

                </button>


                <button
                    class="lesson-btn complete-btn">

                    Mark Complete

                </button>


            </div>

        `;


        // =========================
        // BUTTONS SELECT
        // =========================

        const openLessonButton =
            lessonCard.querySelector(
                ".open-lesson-btn"
            );


        const completeButton =
            lessonCard.querySelector(
                ".complete-btn"
            );


        // =========================
        // CHECK SAVED PROGRESS
        // =========================

        if (

            completedLessons.includes(index)

        ) {


            completeButton.textContent =
                "Completed ✓";


            completeButton.style.background =
                "#16a34a";


            completeButton.disabled =
                true;

        }


        // =========================
        // OPEN LESSON
        // =========================

        openLessonButton.addEventListener(

            "click",

            function () {


                openLesson(index);

            }

        );


        // =========================
        // MARK COMPLETE
        // =========================

        completeButton.addEventListener(

            "click",

            function () {


                // अगर पहले से complete नहीं है

                if (

                    !completedLessons.includes(
                        index
                    )

                ) {


                    completedLessons.push(
                        index
                    );


                    // Progress Save

                    localStorage.setItem(

                        "completed_" +
                        selectedCourse,

                        JSON.stringify(
                            completedLessons
                        )

                    );


                    // Button Update

                    completeButton.textContent =
                        "Completed ✓";


                    completeButton.style.background =
                        "#16a34a";


                    completeButton.disabled =
                        true;


                    // Progress Update

                    updateProgress();

                }

            }

        );


        // Card page में add

        lessonsContainer.appendChild(
            lessonCard
        );

    }

);


// =========================
// UPDATE PROGRESS
// =========================

function updateProgress() {


    const totalLessons =
        course.lessons.length;


    const progress =
        Math.round(

            (

                completedLessons.length /

                totalLessons

            ) * 100

        );


    // Percentage

    document.getElementById(

        "courseProgressText"

    ).textContent =

        progress + "%";


    // Progress bar

    document.getElementById(

        "courseProgressBar"

    ).style.width =

        progress + "%";

}


// Page load पर progress update

updateProgress();


// =========================
// OPEN LESSON
// =========================

function openLesson(lessonIndex) {


    localStorage.setItem(

        "selectedCourse",

        selectedCourse

    );


    localStorage.setItem(

        "selectedLesson",

        lessonIndex

    );


    window.location.href =

        "Lesson.html";

}
