let form = document.querySelector('form');
let username = document.querySelector('#username');
let email = document.querySelector('#email');
let password = document.querySelector('#password');
let confirmPassword = document.querySelector('#confirm-password');
let terms = document.querySelector('#terms');
let result = document.querySelector('#result');


function showError(input, errorID, message) {
    input.classList.remove('valid');
    input.classList.add('invalid');
    document.querySelector(errorID).textContent = message;
    return false;
}

function showSuccess(input, errorID) {
    input.classList.remove('invalid');
    input.classList.add('valid');
    document.querySelector(errorID).textContent = '';
    return true;
}

function validateUsername() {
    if (username.value.trim().length < 2) {
        return showError(username, "#username-error",'Please enter a valid username');
    }
    return showSuccess(username, "#username-error");
}

function validateEmail() {
    if (email.value.trim().length === 0) {
        return showError(email, "#email-error",'Please enter a valid email');
    }
    return showSuccess(email, "#email-error");
}
