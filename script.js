
// =====================================
// MOBILE MENU
// =====================================

const menuToggle = document.querySelector("#menu-toggle");
const nav = document.querySelector("#nav");

if (menuToggle && nav) {
    function closeMenu() {
        menuToggle.classList.remove("active");
        nav.classList.remove("active");
        document.body.classList.remove("menu-open");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Otwórz menu");
    }

    function openMenu() {
        menuToggle.classList.add("active");
        nav.classList.add("active");
        document.body.classList.add("menu-open");

        menuToggle.setAttribute("aria-expanded", "true");
        menuToggle.setAttribute("aria-label", "Zamknij menu");
    }

    menuToggle.addEventListener("click", () => {
        const isOpen = nav.classList.contains("active");

        if (isOpen) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    nav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeMenu();
        }
    });
}


// =====================================
// BOOKING FORM
// =====================================

const bookingForm = document.querySelector("#booking-form");
const formMessage = document.querySelector("#form-message");
const dateInput = document.querySelector("#date");

// Get today's date in local timezone
function getLocalDate() {
    const today = new Date();

    const offset = today.getTimezoneOffset() * 60000;

    return new Date(today.getTime() - offset)
        .toISOString()
        .split("T")[0];
}

// Prevent selecting past dates
if (dateInput) {
    dateInput.min = getLocalDate();
}

// Demo form submission
if (bookingForm) {
    bookingForm.addEventListener("submit", (event) => {
        event.preventDefault();

        if (!bookingForm.checkValidity()) {
            bookingForm.reportValidity();
            return;
        }

        if (formMessage) {
            formMessage.textContent =
                "Dziękujemy! To formularz demonstracyjny — rezerwacja nie została wysłana.";
        }

        bookingForm.reset();

        if (dateInput) {
            dateInput.min = getLocalDate();
        }
    });
}
