
/* ==================================
   MISS SHALU COLLECTION
   HOMEPAGE SLIDESHOW
================================== */

let currentSlide = 0;
let slideTimer = null;

// DISPLAY SELECTED SLIDE
function showSlide(index) {

    const slides = document.querySelectorAll(".slide");
    const dots = document.querySelectorAll(".slide-dot");

    if (slides.length === 0) {
        console.error("ERROR: No slideshow images found!");
        return;
    }

    currentSlide = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
        slide.classList.toggle("active", i === currentSlide);
    });

    dots.forEach((dot, i) => {
        dot.classList.toggle("active", i === currentSlide);
    });

    console.log("Current slide:", currentSlide + 1);
}

// AUTOMATIC SLIDESHOW
function startSlideshow() {

    clearInterval(slideTimer);

    slideTimer = setInterval(() => {

        showSlide(currentSlide + 1);

    }, 5000);
}

// NEXT / PREVIOUS BUTTONS
function changeSlide(direction) {

    showSlide(currentSlide + direction);

    startSlideshow();
}

// SLIDESHOW DOTS
function goToSlide(index) {

    showSlide(index);

    startSlideshow();
}

// INITIALIZE SLIDESHOW
document.addEventListener("DOMContentLoaded", () => {

    console.log("MISS SHALU COLLECTION SLIDESHOW STARTED");

    showSlide(0);

    startSlideshow();

});
