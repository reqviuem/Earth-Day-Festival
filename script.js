document.addEventListener('DOMContentLoaded', function() {
    
    const burger = document.querySelector('.burger-button');
    const mobileMenu = document.querySelector('.mobile-menu');

    burger.addEventListener('click', () => {
        mobileMenu.classList.toggle('show');
    });
    
});