// =========================
// QUIZ QUESTIONS
// =========================

const quizQuestions = [

    {
        question: "What does HTML stand for?",

        options: [

            "Hyper Text Markup Language",

            "High Text Machine Language",

            "Home Tool Markup Language",

            "Hyper Tool Machine Language"

        ],

        answer: 0
    },

    {
        question: "Which language is used for styling web pages?",

        options: [

            "HTML",

            "CSS",

            "Java",

            "Python"

        ],

        answer: 1
    },

    {
        question: "Which language is used for web interactivity?",

        options: [

            "JavaScript",

            "HTML",

            "CSS",

            "SQL"

        ],

        answer: 0
    },

    {
        question: "Which tag creates a hyperlink?",

        options: [

            "<link>",

            "<a>",

            "<href>",

            "<url>"

        ],

        answer: 1
    },

    {
        question: "Which property changes text color in CSS?",

        options: [

            "font-color",

            "text-color",

            "color",

            "background"

        ],

        answer: 2
    }

];


// =========================
// VARIABLES
// =========================

let currentQuestion = 0;

let answers = new Array(quizQuestions.length).fill(null);


// =========================
// ELEMENTS
// =========================

const question =
    document.getElementById("question");

const options =
    document.getElementById("options");

const currentQuestionText =
    document.getElementById("currentQuestion");

const totalQuestion =
    document.getElementById("totalQuestion");

const nextBtn =
    document.getElementById("nextBtn");

const prevBtn =
    document.getElementById("prevBtn");

const submitBtn =
    document.getElementById("submitBtn");


// =========================
// TOTAL QUESTION
// =========================

totalQuestion.textContent =
    quizQuestions.length;


// =========================
// LOAD QUESTION
// =========================

function loadQuestion() {

    const q =
        quizQuestions[currentQuestion];

    currentQuestionText.textContent =
        currentQuestion + 1;

    question.textContent =
        q.question;

    options.innerHTML = "";


    q.options.forEach(function (option, index) {

        const div =
            document.createElement("label");

        div.className =
            "option";

        div.innerHTML =

            `
            <input
            type="radio"
            name="answer"
            value="${index}"
            ${answers[currentQuestion] == index ? "checked" : ""}>

            ${option}
            `;

        options.appendChild(div);

    });

}


// =========================
// SAVE ANSWER
// =========================

function saveAnswer() {

    const selected =
        document.querySelector(

            'input[name="answer"]:checked'

        );

    if (selected) {

        answers[currentQuestion] =
            Number(selected.value);

    }

}


// =========================
// NEXT BUTTON
// =========================

nextBtn.addEventListener(

    "click",

    function () {

        saveAnswer();

        if (

            currentQuestion <

            quizQuestions.length - 1

        ) {

            currentQuestion++;

            loadQuestion();

        }

    }

);


// =========================
// PREVIOUS BUTTON
// =========================

prevBtn.addEventListener(

    "click",

    function () {

        saveAnswer();

        if (currentQuestion > 0) {

            currentQuestion--;

            loadQuestion();

        }

    }

);


// =========================
// SUBMIT QUIZ
// =========================

submitBtn.addEventListener(

    "click",

    function () {

        saveAnswer();

        calculateResult();

    }

);


// =========================
// RESULT
// =========================

function calculateResult() {

    let score = 0;

    quizQuestions.forEach(

        function (q, index) {

            if (

                answers[index] === q.answer

            ) {

                score++;

            }

        }

    );

    const percentage =
        Math.round(

            (score / quizQuestions.length)

            * 100

        );

    localStorage.setItem(

        "quizScore",

        score

    );

    localStorage.setItem(

        "quizPercentage",

        percentage

    );

    document.querySelector(

        ".quiz-container"

    ).style.display = "none";

    document.querySelector(

        ".quiz-header"

    ).style.display = "none";

    document.getElementById(

        "result"

    ).style.display = "block";

    document.getElementById(

        "score"

    ).textContent =

        score + " / " +

        quizQuestions.length;

    document.getElementById(

        "percentage"

    ).textContent =

        percentage + "%";

    document.getElementById(

        "status"

    ).textContent =

        percentage >= 50

            ? "PASS ✅"

            : "FAIL ❌";

}


// =========================
// TIMER
// =========================

let minutes = 10;

let seconds = 0;

const timer =
    document.getElementById("timer");

const countdown =
    setInterval(function () {

        if (

            seconds == 0

        ) {

            if (

                minutes == 0

            ) {

                clearInterval(

                    countdown

                );

                calculateResult();

                return;

            }

            minutes--;

            seconds = 59;

        }

        else {

            seconds--;

        }

        timer.textContent =

            String(minutes)

                .padStart(2, "0")

            + ":" +

            String(seconds)

                .padStart(2, "0");

    }, 1000);


// =========================
// GO DASHBOARD
// =========================

function goDashboard() {

    window.location.href =
        "Dashboard.HTML";

}


// =========================
// START
// =========================

loadQuestion();