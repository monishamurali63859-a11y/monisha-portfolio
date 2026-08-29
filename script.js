/* ================================
   MONISHA PORTFOLIO JAVASCRIPT
   ================================ */

document.addEventListener("DOMContentLoaded", function () {

    // Current year in footer
    const yearElements = document.querySelectorAll(".current-year");

    yearElements.forEach(function (element) {
        element.textContent = new Date().getFullYear();
    });

    // Accessible contact form
    const contactForm = document.getElementById("contactForm");
    const formMessage = document.getElementById("formMessage");

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();

            if (formMessage) {
                formMessage.textContent =
                    "Thank you for your message! Your form has been submitted successfully.";
            }

            contactForm.reset();
        });
    }

    // Highlight current navigation page
    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    const navigationLinks = document.querySelectorAll("nav a");

    navigationLinks.forEach(function (link) {
        const linkPage = link.getAttribute("href");

        if (linkPage === currentPage) {
            link.setAttribute("aria-current", "page");
        }
    });

});