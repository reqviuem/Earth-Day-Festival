document.addEventListener('DOMContentLoaded', function() {
    
    const burger = document.querySelector('.burger-button');
    const mobileMenu = document.querySelector('.mobile-menu');
    const logo = document.querySelector('#Masthead .logo')

    burger.addEventListener('click', () => {
        mobileMenu.classList.toggle('show');
    });
    
    burger.addEventListener('click', () => {
        logo.classList.toggle('split');
    });
});