
"use strict";

// QUIZ QUESTIONS
const questions = [
    {
        question: "Which language is primarily used for web page structure?",
        options: ["Python", "HTML", "Java", "C++"],
        answer: 1
    },
    {
        question: "Which company developed Java?",
        options: ["Microsoft", "Apple", "Sun Microsystems", "Google"],
        answer: 2
    },
    {
        question: "What does CPU stand for?",
        options: [
            "Central Processing Unit",
            "Computer Personal Unit",
            "Central Program Utility",
            "Control Processing User"
        ],
        answer: 0
    },
    {
        question: "Which data structure follows FIFO?",
        options: ["Stack", "Queue", "Tree", "Graph"],
        answer: 1
    },
    {
        question: "Which symbol is used for comments in Python?",
        options: ["//", "/*", "#", "<!--"],
        answer: 2
    },
    {
        question: "Which database language is used to retrieve data?",
        options: ["HTML", "CSS", "SQL", "XML"],
        answer: 2
    },
    {
        question: "What does RAM stand for?",
        options: [
            "Read Access Memory",
            "Random Access Memory",
            "Run Active Memory",
            "Remote Access Module"
        ],
        answer: 1
    },
    {
        question: "Which CSS property changes text color?",
        options: ["background", "font-size", "color", "border"],
        answer: 2
    },
    {
        question: "Which of these is a JavaScript data type?",
        options: ["Boolean", "Website", "Browser", "Keyboard"],
        answer: 0
    },
    {
        question: "What is the extension of a Python file?",
        options: [".html", ".css", ".java", ".py"],
        answer: 3
    }
];

// QUIZ VARIABLES
let currentQuestion = 0;
let userAnswers = Array(questions.length).fill(null);
let timeRemaining = 120;
let timerInterval = null;
let quizFinished = false;

const letters = ["A", "B", "C", "D"];

// HTML ELEMENTS
const welcomeScreen = document.getElementById("welcomeScreen");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");

const questionText = document.getElementById("questionText");
const optionsContainer = document.getElementById("optionsContainer");

const startBtn = document.getElementById("startBtn");
const nextBtn = document.getElementById("nextBtn");
const previousBtn = document.getElementById("previousBtn");
const restartBtn = document.getElementById("restartBtn");
const reviewBtn = document.getElementById("reviewBtn");


// START QUIZ
function startQuiz() {

    clearInterval(timerInterval);

    currentQuestion = 0;
    userAnswers = Array(questions.length).fill(null);
    timeRemaining = 120;
    quizFinished = false;

    welcomeScreen.classList.add("hidden");
    resultScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");

    renderQuestion();
    updateTimer();

    timerInterval = setInterval(() => {

        timeRemaining--;

        updateTimer();

        if (timeRemaining <= 0) {
            finishQuiz();
        }

    }, 1000);

}


// DISPLAY QUESTION
function renderQuestion() {

    const question = questions[currentQuestion];

    questionText.textContent = question.question;

    document.getElementById("questionCounter").textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    const answered = userAnswers.filter(answer => answer !== null).length;

    document.getElementById("answeredCounter").textContent =
        `${answered} answered`;

    document.getElementById("progressFill").style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    optionsContainer.innerHTML = "";

    question.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.type = "button";
        button.className = "option";

        if (userAnswers[currentQuestion] === index) {
            button.classList.add("selected");
        }

        const letter = document.createElement("span");
        letter.className = "option-letter";
        letter.textContent = letters[index];

        const text = document.createElement("span");
        text.className = "option-text";
        text.textContent = option;

        button.append(letter, text);

        button.addEventListener("click", () => {
            selectAnswer(index);
        });

        optionsContainer.appendChild(button);

    });

    previousBtn.disabled = currentQuestion === 0;

    nextBtn.textContent =
        currentQuestion === questions.length - 1
            ? "Submit Quiz ✓"
            : "Next Question →";

}


// SELECT ANSWER
function selectAnswer(index) {

    if (quizFinished) return;

    userAnswers[currentQuestion] = index;

    renderQuestion();

}


// NEXT QUESTION
nextBtn.addEventListener("click", () => {

    if (currentQuestion === questions.length - 1) {

        const unanswered = userAnswers.filter(
            answer => answer === null
        ).length;

        if (unanswered > 0) {

            const confirmSubmit = confirm(
                `You have ${unanswered} unanswered question(s). Submit the quiz?`
            );

            if (!confirmSubmit) return;

        }

        finishQuiz();

    } else {

        currentQuestion++;
        renderQuestion();

    }

});


// PREVIOUS QUESTION
previousBtn.addEventListener("click", () => {

    if (currentQuestion > 0) {

        currentQuestion--;
        renderQuestion();

    }

});


// TIMER
function updateTimer() {

    const minutes = Math.floor(timeRemaining / 60);
    const seconds = timeRemaining % 60;

    document.getElementById("timeLeft").textContent =
        `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

    const timer = document.getElementById("timer");

    if (timeRemaining <= 20) {
        timer.classList.add("warning");
    } else {
        timer.classList.remove("warning");
    }

}


// FINISH QUIZ
function finishQuiz() {

    if (quizFinished) return;

    quizFinished = true;

    clearInterval(timerInterval);

    quizScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");

    calculateResults();

}


// CALCULATE SCORE
function calculateResults() {

    let correct = 0;
    let wrong = 0;
    let unanswered = 0;

    questions.forEach((question, index) => {

        if (userAnswers[index] === null) {

            unanswered++;

        } else if (userAnswers[index] === question.answer) {

            correct++;

        } else {

            wrong++;

        }

    });

    const score = correct * 10;
    const percentage = Math.round(
        (correct / questions.length) * 100
    );

    document.getElementById("finalScore").textContent =
        `${score}/100`;

    document.getElementById("percentage").textContent =
        `${percentage}%`;

    document.getElementById("correctCount").textContent = correct;
    document.getElementById("wrongCount").textContent = wrong;
    document.getElementById("unansweredCount").textContent = unanswered;

    document.getElementById("scoreFill").style.width =
        `${percentage}%`;

    // Result message
    let title = "";
    let message = "";
    let icon = "";

    if (percentage >= 80) {

        title = "Excellent Work!";
        message = "Amazing! You have demonstrated excellent knowledge.";
        icon = "🏆";

    } else if (percentage >= 50) {

        title = "Good Job!";
        message = "Nice effort! Keep practising to improve your score.";
        icon = "🌟";

    } else {

        title = "Keep Learning!";
        message = "Don't give up. Practice makes you better every day.";
        icon = "📚";

    }

    document.getElementById("resultTitle").textContent = title;
    document.getElementById("resultMessage").textContent = message;
    document.getElementById("resultIcon").textContent = icon;

}


// REVIEW ANSWERS
reviewBtn.addEventListener("click", () => {

    const reviewSection = document.getElementById("reviewSection");
    const reviewContainer = document.getElementById("reviewContainer");

    reviewSection.classList.toggle("hidden");

    if (reviewSection.classList.contains("hidden")) {
        reviewBtn.textContent = "Review Answers";
        return;
    }

    reviewBtn.textContent = "Hide Answer Review";

    reviewContainer.innerHTML = "";

    questions.forEach((question, index) => {

        const item = document.createElement("div");
        item.className = "review-item";

        const heading = document.createElement("h3");
        heading.textContent =
            `${index + 1}. ${question.question}`;

        const correctAnswer = document.createElement("p");
        correctAnswer.className = "review-correct";
        correctAnswer.textContent =
            `Correct answer: ${question.options[question.answer]}`;

        const userAnswer = document.createElement("p");

        if (userAnswers[index] === null) {

            userAnswer.className = "review-neutral";
            userAnswer.textContent = "Your answer: Not answered";

        } else if (userAnswers[index] === question.answer) {

            userAnswer.className = "review-correct";
            userAnswer.textContent =
                `Your answer: ${question.options[userAnswers[index]]} ✓`;

        } else {

            userAnswer.className = "review-wrong";
            userAnswer.textContent =
                `Your answer: ${question.options[userAnswers[index]]} ✗`;

        }

        item.append(heading, userAnswer, correctAnswer);

        reviewContainer.appendChild(item);

    });

});


// RESTART QUIZ
restartBtn.addEventListener("click", () => {

    document.getElementById("reviewSection").classList.add("hidden");
    reviewBtn.textContent = "Review Answers";

    startQuiz();

});


// START BUTTON
startBtn.addEventListener("click", startQuiz);