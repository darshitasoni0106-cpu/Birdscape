// Quiz questions are stored in a simple array.
let questions = [
    {
        question: "Which bird is famous for its colourful train feathers?",
        answers: ["Eagle", "Peacock", "Sparrow", "Owl"],
        correct: 1
    },
    {
        question: "Which bird has a hooked beak and sharp talons?",
        answers: ["Duck", "Sparrow", "Eagle", "Pigeon"],
        correct: 2
    },
    {
        question: "Which bird is commonly found near rivers and catches fish?",
        answers: ["Kingfisher", "Peacock", "Owl", "Parrot"],
        correct: 0
    },
    {
        question: "Which bird is usually active at night?",
        answers: ["Owl", "Duck", "Swan", "Parakeet"],
        correct: 0
    },
    {
        question: "What do birds use to fly?",
        answers: ["Fins", "Wings", "Paws", "Horns"],
        correct: 1
    }
];

let currentQuestion = 0;
let totalScore = 0;

function showQuestion() {
    let q = questions[currentQuestion];
    document.getElementById("questionNumber").innerText =
        "QUESTION " + (currentQuestion + 1) + " OF " + questions.length;
    document.getElementById("question").innerText = q.question;

    let answerArea = document.getElementById("answers");
    answerArea.innerHTML = "";

    for (let i = 0; i < q.answers.length; i++) {
        answerArea.innerHTML +=
            '<button class="answer" onclick="checkAnswer(' + i + ')">' +
            q.answers[i] + '</button>';
    }

    document.getElementById("feedback").innerText = "";
    document.getElementById("nextButton").style.display = "none";
}

function checkAnswer(selected) {
    let correctAnswer = questions[currentQuestion].correct;
    let buttons = document.querySelectorAll(".answer");

    for (let i = 0; i < buttons.length; i++) {
        buttons[i].disabled = true;
    }

    if (selected === correctAnswer) {
        totalScore++;
        document.getElementById("feedback").innerText = "Correct! Well done.";
    } else {
        document.getElementById("feedback").innerText =
            "Not quite! Correct answer: " + questions[currentQuestion].answers[correctAnswer];
    }

    document.getElementById("score").innerText = "Score: " + totalScore;
    document.getElementById("nextButton").style.display = "inline-block";
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        document.getElementById("question").innerText =
            "Quiz completed! You scored " + totalScore + " out of " + questions.length + ".";
        document.getElementById("answers").innerHTML = "";
        document.getElementById("questionNumber").innerText = "YOUR RESULT";
        document.getElementById("feedback").innerText = "Thank you for playing!";
        document.getElementById("nextButton").style.display = "none";
        document.getElementById("restartButton").style.display = "inline-block";
    }
}

function restartQuiz() {
    currentQuestion = 0;
    totalScore = 0;
    document.getElementById("score").innerText = "Score: 0";
    document.getElementById("restartButton").style.display = "none";
    showQuestion();
}

showQuestion();