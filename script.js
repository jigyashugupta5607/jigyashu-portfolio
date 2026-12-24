
// =================================
// MOBILE NAVIGATION
// =================================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("show");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰";

});

// Close menu after clicking a navigation link

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("show");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";

    });

});


// =================================
// SCROLL REVEAL ANIMATION
// =================================

const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("active");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});

revealElements.forEach(element => {

    observer.observe(element);

});


// =================================
// AUTOMATIC COPYRIGHT YEAR
// =================================

document.getElementById("year").textContent =
    new Date().getFullYear();

    
function openCertificate(image) {
    const viewer = document.getElementById("certificateViewer");
    const fullImage = document.getElementById("fullCertificate");

    fullImage.src = image.src;

    viewer.classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeCertificate() {
    const viewer = document.getElementById("certificateViewer");

    viewer.classList.remove("active");
    document.body.style.overflow = "";

    document.getElementById("fullCertificate").src = "";
}

// Close by clicking outside the certificate
document.getElementById("certificateViewer").addEventListener("click", function(event) {
    if (event.target === this) {
        closeCertificate();
    }
});

// Close using Escape key
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closeCertificate();
    }
});
