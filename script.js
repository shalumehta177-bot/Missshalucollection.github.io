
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


/* ==================================
   MISS SHALU COLLECTION
   ADMIN PANEL
================================== */

// TEMPORARY DEMO PASSWORD
const ADMIN_PASSWORD = "Shalu@123";

// OPEN ADMIN PANEL
function openAdmin() {

    const modal = document.getElementById("adminModal");

    if (!modal) {
        console.error("Admin modal not found!");
        return;
    }

    modal.classList.add("open");
}

// CLOSE ADMIN PANEL
function closeAdmin() {

    document.getElementById("adminModal")
        .classList.remove("open");
}

// ADMIN LOGIN
function loginAdmin() {

    const passwordInput =
        document.getElementById("adminPassword");

    const adminLogin =
        document.getElementById("adminLogin");

    const adminDashboard =
        document.getElementById("adminDashboard");

    if (!passwordInput || !adminLogin || !adminDashboard) {
        console.error("Admin login elements not found!");
        return;
    }

    const enteredPassword = passwordInput.value;

    if (enteredPassword === ADMIN_PASSWORD) {

        adminLogin.hidden = true;

        adminDashboard.hidden = false;

        passwordInput.value = "";

        alert("Welcome to MISS SHALU COLLECTION Admin Panel!");

    } else {

        alert("Incorrect Admin Password! Please try again.");

        passwordInput.value = "";

        passwordInput.focus();
    }
}

// ADMIN LOGOUT
function logoutAdmin() {

    const adminLogin =
        document.getElementById("adminLogin");

    const adminDashboard =
        document.getElementById("adminDashboard");

    const passwordInput =
        document.getElementById("adminPassword");

    adminDashboard.hidden = true;

    adminLogin.hidden = false;

    passwordInput.value = "";

    alert("You have successfully logged out.");
}

console.log("MISS SHALU COLLECTION ADMIN PANEL LOADED");

