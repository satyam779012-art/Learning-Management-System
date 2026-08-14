// =========================
// ASSIGNMENT VARIABLES
// =========================

const assignmentModal =
    document.getElementById(
        "assignmentModal"
    );


const closeModal =
    document.getElementById(
        "closeModal"
    );


const submitAssignmentForm =
    document.getElementById(
        "submitAssignmentForm"
    );


const selectedAssignmentTitle =
    document.getElementById(
        "selectedAssignmentTitle"
    );


const assignmentFile =
    document.getElementById(
        "assignmentFile"
    );


const assignmentComment =
    document.getElementById(
        "assignmentComment"
    );


// Current Assignment

let currentAssignment = null;


// =========================
// ASSIGNMENT CARDS
// =========================

const assignmentCards =
    document.querySelectorAll(

        ".assignment-card"

    );


// =========================
// SUBMIT BUTTON
// =========================

assignmentCards.forEach(

    function (card) {


        const submitButton =
            card.querySelector(

                ".submit-assignment-btn"

            );


        submitButton.addEventListener(

            "click",

            function () {


                currentAssignment =
                    card.dataset.assignment;


                const title =
                    card.querySelector(
                        "h3"
                    ).textContent;


                selectedAssignmentTitle.textContent =
                    title;


                assignmentModal.classList.add(

                    "active"

                );

            }

        );

    }

);


// =========================
// CLOSE MODAL
// =========================

closeModal.addEventListener(

    "click",

    function () {


        assignmentModal.classList.remove(

            "active"

        );

    }

);


// =========================
// SUBMIT ASSIGNMENT
// =========================

submitAssignmentForm.addEventListener(

    "submit",

    function (event) {


        event.preventDefault();


        const file =
            assignmentFile.files[0];


        if (!file) {


            alert(

                "Please select a file!"

            );


            return;

        }


        // Assignment data

        const submissionData = {


            assignment:

                currentAssignment,


            fileName:

                file.name,


            comment:

                assignmentComment.value,


            submittedAt:

                new Date().toLocaleString(),


            status:

                "Submitted"

        };


        // Existing submissions

        let submissions =
            JSON.parse(

                localStorage.getItem(

                    "assignmentSubmissions"

                )

            ) || [];


        // New submission add

        submissions.push(

            submissionData

        );


        // Save

        localStorage.setItem(

            "assignmentSubmissions",

            JSON.stringify(

                submissions

            )

        );


        // Card update

        const currentCard =
            document.querySelector(

                `[data-assignment="${currentAssignment}"]`

            );


        const status =
            currentCard.querySelector(

                ".assignment-status"

            );


        status.textContent =
            "Submitted";


        status.classList.remove(

            "pending"

        );


        status.classList.add(

            "submitted"

        );


        const button =
            currentCard.querySelector(

                ".submit-assignment-btn"

            );


        button.textContent =
            "Submitted ✓";


        button.style.background =
            "#16a34a";


        // Modal close

        assignmentModal.classList.remove(

            "active"

        );


        // Form reset

        submitAssignmentForm.reset();


        alert(

            "Assignment submitted successfully!"

        );

    }

);