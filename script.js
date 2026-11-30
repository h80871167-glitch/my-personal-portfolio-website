/* Mobile Responsive Design */

@media screen and (max-width: 768px) {

    header {
        padding: 20px 10px;
    }

    nav {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 12px;
        padding: 15px 10px;
    }

    nav a {
        font-size: 14px;
    }

    section {
        padding: 45px 20px;
    }

    .hero h1 {
        font-size: 38px;
    }

    .hero h2 {
        font-size: 22px;
    }

    .about-section {
        grid-template-columns: 1fr;
        text-align: center;
    }

    .about-image img {
        max-width: 220px;
        height: auto;
    }

    .skills-container,
    .projects-container {
        grid-template-columns: 1fr;
    }

    .contact-container {
        grid-template-columns: 1fr;
    }
}

@media screen and (max-width: 480px) {

    .hero h1 {
        font-size: 32px;
    }

    .contact-section h2 {
        font-size: 28px;
    }

    .social-links {
        gap: 12px;
    }
}
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function() {
    if (window.scrollY > 300) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }
});

backToTop.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();
        const formMessage = document.getElementById("formMessage");

        if (!name || !email || !message) {
            formMessage.textContent = "Please fill in all fields.";
            formMessage.style.color = "#f87171";
            return;
        }

        formMessage.textContent = "Thank you, " + name + "! Your form is ready.";
        formMessage.style.color = "#4ade80";

        contactForm.reset();
    });
}