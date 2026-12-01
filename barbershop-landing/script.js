
// ===== BOOKING ELEMENTS =====

const openButton = document.querySelector("#open-booking");
const closeButton = document.querySelector("#close-booking");
const bookingModal = document.querySelector("#booking-modal");
const bookingForm = document.querySelector("#booking-form");
const bookingMessage = document.querySelector("#booking-message");

// ===== OPEN BOOKING WINDOW =====

openButton.addEventListener("click", function() {
    bookingModal.hidden = false;
});

// ===== SERVICE BOOKING BUTTONS =====

const serviceButtons = document.querySelectorAll(".service-book-button");

const serviceSelect = document.querySelector("#customer-service");

serviceButtons.forEach(function(button) {
    button.addEventListener("click", function() {

        const selectedService = button.dataset.service;

        serviceSelect.value = selectedService;

        bookingModal.hidden = false;

    });
});

// ===== CLOSE BOOKING WINDOW =====

function closeBooking() {
    bookingModal.hidden = true;
}

closeButton.addEventListener("click", closeBooking);

// Close when clicking outside the form

bookingModal.addEventListener("click", function(event) {
    if (event.target === bookingModal) {
        closeBooking();
    }
});

// Close with Escape key

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape" && !bookingModal.hidden) {
        closeBooking();
    }
});

// ===== SUBMIT BOOKING FORM =====

bookingForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const customerName = document.querySelector("#customer-name").value;
    const customerService = document.querySelector("#customer-service").value;

    bookingMessage.textContent =
        `Thank you, ${customerName}! Your ${customerService} request is ready.`;

    bookingForm.reset();
});
// ===== SCROLL REVEAL =====

const revealElements = document.querySelectorAll(
    ".services .section-label, " +
    ".services h2, " +
    ".service-card, " +
    ".about-intro, " +
    ".about-image-wrapper, " +
    ".about-value, " +
    ".contacts-copy, " +
    ".contact-detail"
);

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if ("IntersectionObserver" in window && !prefersReducedMotion) {

    revealElements.forEach(function(element) {
        element.classList.add("reveal");
    });

    const revealObserver = new IntersectionObserver(
        function(entries, observer) {

            entries.forEach(function(entry) {

                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach(function(element) {
        revealObserver.observe(element);
    });

}