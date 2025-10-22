document.addEventListener('DOMContentLoaded', function() {
    const userNameElement = document.getElementById('userName');
    const userScoreElement = document.getElementById('userScore');
    const restartBtn = document.getElementById('restartBtn');
    const homeBtn = document.getElementById('homeBtn');

    const firstName = sessionStorage.getItem('firstName');
    const lastName = sessionStorage.getItem('lastName');
    let score = Number(sessionStorage.getItem('score'));
    

    if (firstName && lastName) {
        userNameElement.textContent = `Name: ${firstName} ${lastName}`;
    } else {
        userNameElement.textContent = "Name: Unknown";
    }

    if (!isNaN(score)) {
        userScoreElement.textContent = `Score: ${score}`;
    } else {
        userScoreElement.textContent = "Score: Unknown";
    }

    restartBtn.addEventListener('click', function() {
        sessionStorage.removeItem('score');
        window.location.href = 'quiz.html';
    });

    homeBtn.addEventListener('click', function() {
        sessionStorage.removeItem('firstName');
        sessionStorage.removeItem('lastName');
        sessionStorage.removeItem('score');
        window.location.href = 'index.html';
    });

});