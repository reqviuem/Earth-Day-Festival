
// let button = document.querySelector(".button");
// let menu = document.querySelector("nav ul");
// button.addEventListener("click", function () {
//     menu.classList.toggle("show");
// })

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

    const track   = document.querySelector('.mobile-gallery .track');
    const slides  = Array.from(track.children);
    const prevBtn = document.querySelector('.mobile-gallery .prev');
    const nextBtn = document.querySelector('.mobile-gallery .next');
    let index = 0;
    
    function getSlideWidth() {
        const panel = slides[0];
        const style = getComputedStyle(panel);
        const margin = parseFloat(style.marginLeft) + parseFloat(style.marginRight);
        return panel.offsetWidth + margin;
    }

    function update() {
        const slideWidth = getSlideWidth();
        track.style.width = `${slides.length * slideWidth}px`;
        track.style.transform = `translateX(${ -index * slideWidth }px)`;
        prevBtn.disabled = index === 0;
        nextBtn.disabled = index === slides.length - 1;
    }

    prevBtn.addEventListener('click', () => {
        if (index > 0) index--;
        update();
    });
    nextBtn.addEventListener('click', () => {
        if (index < slides.length - 1) index++;
        update();
    });

    window.addEventListener('resize', update);
    
    update();
});

