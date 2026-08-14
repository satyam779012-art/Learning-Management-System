completeLessonBtn.addEventListener(

    "click",

    function () {


        let completedLessons =
            JSON.parse(

                localStorage.getItem(

                    "completed_" +
                    selectedCourse

                )

            ) || [];


        // अगर lesson पहले complete नहीं है

        if (

            !completedLessons.includes(

                selectedLesson

            )

        ) {


            completedLessons.push(

                selectedLesson

            );


            localStorage.setItem(

                "completed_" +
                selectedCourse,

                JSON.stringify(

                    completedLessons

                )

            );

        }


        completeLessonBtn.textContent =

            "Lesson Completed ✓";


        completeLessonBtn.style.background =

            "#15803d";


        completeLessonBtn.disabled =

            true;

    }

);
// =========================
// START QUIZ
// =========================

const startQuizBtn =
    document.getElementById(
        "startQuizBtn"
    );

if(startQuizBtn){

    startQuizBtn.addEventListener(

        "click",

        function(){

            window.location.href =
                "Quiz.html";

        }

    );

}