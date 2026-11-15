document.addEventListener("DOMContentLoaded", function () {

    const hamburger = document.getElementById("hamburger");

    const navLinks = document.getElementById("navLinks");


    // Open and close mobile navigation

    hamburger.addEventListener("click", function () {

        hamburger.classList.toggle("active");

        navLinks.classList.toggle("active");

        const isOpen = hamburger.classList.contains("active");

        hamburger.setAttribute("aria-expanded", isOpen);

        hamburger.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    });


    // Close menu when a navigation link is clicked

    const links = navLinks.querySelectorAll("a");

    links.forEach(function (link) {

        link.addEventListener("click", function () {

            hamburger.classList.remove("active");

            navLinks.classList.remove("active");

            hamburger.setAttribute("aria-expanded", "false");

        });

    });

});