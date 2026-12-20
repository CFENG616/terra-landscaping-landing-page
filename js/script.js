// Mobile navigation
const header = document.querySelector(".site-header");
const menuButton = document.querySelector(".menu-toggle");
const menuIcon = menuButton.querySelector("img");

function setMenu(open) {
    header.classList.toggle("is-open", open);
    menuIcon.src = open
        ? "assets/icons/icon-close.svg"
        : "assets/icons/icon-menu.svg";
    menuIcon.alt = open ? "Close menu" : "Menu";
}

menuButton.addEventListener("click", function () {
    setMenu(!header.classList.contains("is-open"));
});

document.addEventListener("click", function (event) {
    if (
        header.classList.contains("is-open") &&
        !menuButton.contains(event.target)
    ) {
        setMenu(false);
    }
});

window
    .matchMedia("(min-width: 1024px)")
    .addEventListener("change", function () {
        setMenu(false);
    });

// Project accordion
const projects = document.querySelectorAll(".project-card");

projects.forEach(function (project) {
    const summary = project.querySelector("summary");

    summary.addEventListener("click", function (event) {
        event.preventDefault();

        if (project.open) return;
        projects.forEach(function (card) {
            card.open = false;
        });

        project.open = true;
    });
});

// Testimonial carousel
const slides = document.querySelectorAll(".testimonial-slide");
const prevButton = document.querySelector(".carousel-prev");
const nextButton = document.querySelector(".carousel-next");

let currentSlide = 0;

function showSlide(index) {
    // Wrap around when reaching the first or last slide.
    currentSlide = (index + slides.length) % slides.length;

    slides.forEach(function (slide, i) {
        slide.hidden = i !== currentSlide;
    });
}

prevButton.addEventListener("click", function () {
    showSlide(currentSlide - 1);
});

nextButton.addEventListener("click", function () {
    showSlide(currentSlide + 1);
});

prevButton.disabled = false;
nextButton.disabled = false;

// Quote form
const form = document.querySelector("#quote-form");
const fullName = document.querySelector("#full-name");
const contact = document.querySelector("#contact-information");
const service = document.querySelector("#service-needed");
const projectMessage = document.querySelector("#message");
const formStatus = document.querySelector("#form-status");
const submitButton = form.querySelector("button[type='submit']");

const requiredFields = [fullName, contact, service, projectMessage];

function showError(field, message) {
    const error = field.parentElement.querySelector(".field-error");
    error.textContent = message;
    error.hidden = message === "";

    field.classList.toggle("invalid", message !== "");
}

function validateField(field) {
    const value = field.value.trim();
    let message = "";

    if (field === fullName && value === "") {
        message = "Please enter your full name.";
    }

    if (field === contact) {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phonePattern = /^\+?[\d\s().-]+$/;
        const phoneDigits = value.replace(/\D/g, "");

        const validEmail = emailPattern.test(value);
        const validPhone =
            phonePattern.test(value) &&
            phoneDigits.length >= 7 &&
            phoneDigits.length <= 15;

        if (value === "") {
            message = "Please enter your email or phone number.";
        } else if (!validEmail && !validPhone) {
            message = "Please enter a valid email or phone number.";
        }
    }

    if (field === service && value === "") {
        message = "Please select a service.";
    }

    if (field === projectMessage && value === "") {
        message = "Please tell us about your project.";
    }

    showError(field, message);
    return message === "";
}

// Recheck an invalid field once the user begins correcting it.
requiredFields.forEach(function (field) {
    field.addEventListener("input", function () {
        formStatus.textContent = "";

        if (field.classList.contains("invalid")) {
            validateField(field);
        }
    });
});

// Select the appropriate service when clicking a service card.
document.querySelectorAll("[data-service]").forEach(function (link) {
    link.addEventListener("click", function () {
        service.value = link.dataset.service;
        showError(service, "");
        formStatus.textContent = "";
    });
});

form.addEventListener("submit", function (event) {
    event.preventDefault();

    formStatus.textContent = "";
    let firstInvalid = null;

    requiredFields.forEach(function (field) {
        if (!validateField(field) && firstInvalid === null) {
            firstInvalid = field;
        }
    });

    if (firstInvalid) {
        firstInvalid.focus();
        return;
    }

    // This is a portfolio demo only. No information is sent or stored.
    form.reset();
    formStatus.textContent =
        "Demo complete. Your information has not been sent.";
});

// Enable the form after its validation and submit handler are ready.
form.noValidate = true;
submitButton.disabled = false;
