function startQuiz() {

    const name = document.getElementById("name").value;
    const rollNo = document.getElementById("roll_no").value;
    const department = document.getElementById("department").value;
    const course = document.querySelector("input[name='course']:checked");
    const section = document.querySelector("input[name='section']:checked");

    if (name === "" || rollNo === "" || department === "" || !course || !section) {
        alert("Please fill all the details.");
        return;
    }

    document.getElementById("studentPage").classList.add("hidden");
    document.getElementById("question1").classList.remove("hidden");
}

function nextQuestion(currentQuestion) {

    const answer = document.querySelector(
        `input[name="q${currentQuestion}"]:checked`
    );

    if (!answer) {
        alert("Please select an answer.");
        return;
    }

    document.getElementById(`question${currentQuestion}`).classList.add("hidden");
    document.getElementById(`question${currentQuestion + 1}`).classList.remove("hidden");
}

function submitQuiz() {

    const answer = document.querySelector("input[name='q5']:checked");

    if (!answer) {
        alert("Please select an answer.");
        return;
    }

    let score = 0;

    const correctAnswers = {
        q1: "Python",
        q2: "Central Processing Unit",
        q3: "HTTPS",
        q4: "Linux",
        q5: "Uniform Resource Locator"
    };

    for (let question in correctAnswers) {

        const selected = document.querySelector(
            `input[name="${question}"]:checked`
        );

        if (selected && selected.value === correctAnswers[question]) {
            score++;
        }
    }

    document.getElementById("question5").classList.add("hidden");
    document.getElementById("resultPage").classList.remove("hidden");

    document.getElementById("resultName").textContent =
        "Name: " + document.getElementById("name").value;

    document.getElementById("resultRoll").textContent =
        "Roll No.: " + document.getElementById("roll_no").value;

    document.getElementById("resultScore").textContent =
        "Your Score: " + score + " / 5";
}

