const questions = [
    {
        question: "What does HTML stand for?",
        options: ["Hyper Text Markup Language", "High Text Markup Language", "Home Tool Markup Language", "Hyperlink and Text Markup Language"],
        correctAnswer: "Hyper Text Markup Language"
    },
    {
        question: "Which CSS property is used to change the text color of an element?",
        options: ["text-color", "color", "font-color", "text-style"],
        correctAnswer: "color"
    },
    {
        question: "What keyword is used to declare variables in JavaScript?",
        options: ["var", "let", "const", "All of the above"],
        correctAnswer: "All of the above"
    }
];
let currentQuestion = 0;
let score = 0;

const quiz = document.getElementById('quiz');
const questionElement = document.getElementById('question');
const optionsElement = document.getElementById('options');
const feedbackElement = document.getElementById('feedback');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

function displayQuestion() {
    const currentQuestionData = questions[currentQuestion];
    questionElement.textContent = currentQuestionData.question;

    optionsElement.innerHTML = '';
    currentQuestionData.options.forEach((option, index) => {
        const optionBtn = document.createElement('button');
        optionBtn.textContent = option;
        optionBtn.addEventListener('click', () => checkAnswer(option));
        optionsElement.appendChild(optionBtn);
    });

    if (currentQuestion === 0) {
        prevBtn.disabled = true;
    } else {
        prevBtn.disabled = false;
    }

    if (currentQuestion === questions.length - 1) {
        nextBtn.textContent = 'Finish';
    } else {
        nextBtn.textContent = 'Next';
    }
}

function checkAnswer(selectedAnswer) {
    const currentQuestionData = questions[currentQuestion];
    if (selectedAnswer === currentQuestionData.correctAnswer) {
        score++;
        feedbackElement.textContent = 'Correct!';
    } else {
        feedbackElement.textContent = 'Incorrect!';
    }
}

function showNextQuestion() {
    currentQuestion++;
    if (currentQuestion < questions.length) {
        displayQuestion();
        feedbackElement.textContent = '';
    } else {
        endQuiz();
    }
}

function showPrevQuestion() {
    currentQuestion--;
    displayQuestion();
    feedbackElement.textContent = '';
}

function endQuiz() {
    quiz.innerHTML = `<h2>Quiz Finished</h2>
                      <p>Your score: ${score} out of ${questions.length}</p>`;
}

nextBtn.addEventListener('click', showNextQuestion);
prevBtn.addEventListener('click', showPrevQuestion);


function endQuiz() {
    sessionStorage.setItem("score", score);
    quiz.innerHTML = `<h2>Quiz Finished</h2>
                      <p>Your final score: ${score} out of ${questions.length} </p>
                      <p>${getFeedback(score)}</p>`;
                      

}

function getFeedback(score) {
    const percentage = (score / questions.length) * 100;
    if (percentage >= 80) {
        return "Great job! You nailed it!";
    } else if (percentage >= 60) {
        return "Well done! You did good!";
    } else {
        return "Try again next time. You can do better!";
    }
}
 
//timer
let totalSeconds = 300; // 5 minutes

function updateTimer() {
    totalSeconds--;
    if (totalSeconds < 0) {
        document.getElementById("timer").textContent = "00:00";
        alert("Timer finished!");
    } else {
        let minutes = Math.floor(totalSeconds / 60);
        let seconds = totalSeconds % 60;
        document.getElementById("timer").textContent = formatTime(minutes) + ":" + formatTime(seconds);
        setTimeout(updateTimer, 1000);
    }
}

function formatTime(time) {
    return time < 10 ? "0" + time : time;
}

// Start the timer immediately after the page loads
updateTimer();
displayQuestion();