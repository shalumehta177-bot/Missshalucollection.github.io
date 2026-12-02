images: [
  "images/Designer.png",
  "images/Designer (1).png",
  "images/Designer (2).png",
  "images/Designer (3).png",
  "images/Designer (4).png",
  "images/Designer (5).png",
  "images/Designer (6).png",
  "images/Designer (7).png",
  "images/Designer.png",
]

/* ==================================
   MISS SHALU COLLECTION
   HOMEPAGE SLIDESHOW
================================== */

let currentSlide = 0;
let slideTimer = null;

function showSlide(index) {
  const slides = document.querySelectorAll(".slide");
  const dots = document.querySelectorAll(".slide-dot");

  if (slides.length === 0) return;

  currentSlide = (index + slides.length) % slides.length;

  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === currentSlide);
  });

  dots.forEach((dot, i) => {
    dot.classList.toggle("active", i === currentSlide);
  });
}

function startSlideshow() {
  clearInterval(slideTimer);

  slideTimer = setInterval(() => {
    showSlide(currentSlide + 1);
  }, 5000);
}

function changeSlide(direction) {
  showSlide(currentSlide + direction);
  startSlideshow();
}

function goToSlide(index) {
  showSlide(index);
  startSlideshow();
}

document.addEventListener("DOMContentLoaded", () => {
  showSlide(0);
  startSlideshow();
});

