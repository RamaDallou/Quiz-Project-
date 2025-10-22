// script.js

document.getElementById('userInfoForm').addEventListener('submit', function(event) {
    event.preventDefault(); // prevent form submission

    // Get user's first name and last name
    var firstName = document.getElementById('firstName').value;
    var lastName = document.getElementById('lastName').value;

    // Store user's information in session storage
    sessionStorage.setItem('firstName', firstName);
    sessionStorage.setItem('lastName', lastName);

    // Redirect to the quiz page (you can replace 'quiz.html' with the actual URL of your quiz page)
    window.location.href = 'quiz.html';
});
