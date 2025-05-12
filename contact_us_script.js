let comment_input = document.getElementById('comment');
let name_input = document.getElementById('name');
let email_input = document.getElementById('email');
let publishButton = document.querySelector(".publish_button");
let show_comment = document.querySelector(".hide_comment");


let nameError = document.getElementById('name-error');
let emailError = document.getElementById('email-error');
let commentError = document.getElementById('comment-error');

publishButton.addEventListener("click", function (event) {
    if (validateForm()) {
        show_comment.textContent =
            "Username: " + name_input.value + "\n" +
            "Email: " + email_input.value + "\n" +
            "Comment: " + comment_input.value;

            show_comment.classList.toggle("show_comment");
    }
});

function validateForm() {
    let isNameValid = validateName(name_input.value);
    let isEmailValid = validateEmail(email_input.value);
    let isCommentValid = validateComment(comment_input.value);

    nameError.textContent = isNameValid ? "" : "Name must be 3-16 letters and can contain numbers or underscores.";
    emailError.textContent = isEmailValid ? "" : "Please enter a valid email address.";
    commentError.textContent = isCommentValid ? "" : "Comment cannot be empty.";

    return isNameValid && isEmailValid && isCommentValid;
}

function validateName(name) {
    // regex taken from https://www.geeksforgeeks.org/username-validation-in-js-regex/
    return /^[a-zA-Z][a-zA-Z0-9_]{2,15}$/.test(name);
}
function validateEmail(email) {
    // regex taken from https://uibakery.io/regex-library/email
    return /\S+@\S+\.\S+/.test(email);
}
function validateComment(comment) {
    return /\S+/.test(comment);
}

document.addEventListener('DOMContentLoaded', () => {
    const burger = document.querySelector('.burger-button');
    const mobileMenu = document.querySelector('.mobile-menu');
    const logo = document.querySelector('#Masthead .logo')

    burger.addEventListener('click', () => {
        mobileMenu.classList.toggle('show');
    });
    burger.addEventListener('click', () => {
        logo.classList.toggle('split')
    });
});