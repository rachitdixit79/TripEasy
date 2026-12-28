
(() => {
    "use strict";

    // Read travel details from the URL
    const params = new URLSearchParams(window.location.search);

    const bookingType = params.get("type") || "";
    const from = params.get("from") || "";
    const to = params.get("to") || "";
    const travelDate = params.get("date") || "";
    const checkoutDate = params.get("checkout") || "";
    const travellers = Math.max(1, Number(params.get("travellers")) || 1);

    // Find HTML elements
    const bookingForm = document.getElementById("bookingForm");
    const newBookingButton = document.getElementById("newBookingButton");

    if (!bookingForm) return;

    // Currency formatter
    const currency = new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
    });

    // Format date for display
    function formatDate(dateString) {
        if (!dateString) return "Not selected";

        const date = new Date(dateString + "T00:00:00");

        if (Number.isNaN(date.getTime())) {
            return "Not selected";
        }

        return new Intl.DateTimeFormat("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        }).format(date);
    }

    // Update an element's text
    function setText(id, value) {
        const element = document.getElementById(id);

        if (element) {
            element.textContent = value;
        }
    }

    // Display journey details
    setText("summaryType", bookingType || "Not selected");
    setText("summaryFrom", from || "Not selected");
    setText("summaryTo", to || "Not selected");
    setText("summaryDate", formatDate(travelDate));
    setText("summaryTravellers", travellers + (travellers === 1 ? " Traveller" : " Travellers"));

    // Display hotel checkout date only when available
    const checkoutSummary = document.getElementById("checkoutSummary");

    if (checkoutSummary) {
        checkoutSummary.hidden = !checkoutDate;
    }

    setText("summaryCheckout", formatDate(checkoutDate));

    // Demo fare calculation
    const basePrices = {
        flight: 4500,
        hotel: 2500,
        train: 1200,
        bus: 800
    };

    const selectedType = bookingType.toLowerCase();
    const pricePerTraveller = basePrices[selectedType];

    let baseFare = 0;
    let taxes = 0;
    let convenienceFee = 0;
    let total = 0;

    if (pricePerTraveller) {
        baseFare = pricePerTraveller * travellers;
        taxes = Math.round(baseFare * 0.05);
        convenienceFee = 99;
        total = baseFare + taxes + convenienceFee;
    }

    setText("baseFare", currency.format(baseFare));
    setText("bookingTaxes", currency.format(taxes));
    setText("convenienceFee", currency.format(convenienceFee));
    setText("bookingTotal", currency.format(total));

    // Display a notice when the page is opened without travel details
    const bookingNotice = document.getElementById("bookingNotice");

    if (bookingNotice && !bookingType) {
        bookingNotice.textContent =
            "No travel category was selected. You can still explore this demo booking form.";
    }

    // Get form fields
    const passengerName = document.getElementById("passengerName");
    const passengerAge = document.getElementById("passengerAge");
    const passengerGender = document.getElementById("passengerGender");
    const bookingEmail = document.getElementById("bookingEmail");
    const bookingPhone = document.getElementById("bookingPhone");
    const bookingAgreement = document.getElementById("bookingAgreement");

    // Show or clear validation messages
    function showError(id, message) {
        const element = document.getElementById(id);

        if (element) {
            element.textContent = message;
        }
    }

    function clearErrors() {
        [
            "passengerNameError",
            "passengerAgeError",
            "passengerGenderError",
            "bookingEmailError",
            "bookingPhoneError",
            "bookingAgreementError"
        ].forEach(id => showError(id, ""));
    }

    // Validate passenger and contact information
    function validateForm() {
        clearErrors();

        let valid = true;

        const name = passengerName.value.trim();
        const age = Number(passengerAge.value);
        const gender = passengerGender.value;
        const email = bookingEmail.value.trim();
        const phone = bookingPhone.value.replace(/\s+/g, "");

        if (name.length < 2) {
            showError("passengerNameError", "Please enter a valid passenger name.");
            valid = false;
        }

        if (
            !passengerAge.value ||
            !Number.isInteger(age) ||
            age < 1 ||
            age > 120
        ) {
            showError("passengerAgeError", "Enter an age between 1 and 120.");
            valid = false;
        }

        if (!gender) {
            showError("passengerGenderError", "Please select passenger gender.");
            valid = false;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            showError("bookingEmailError", "Please enter a valid email address.");
            valid = false;
        }

        const phonePattern = /^[6-9]\d{9}$/;

        if (!phonePattern.test(phone)) {
            showError("bookingPhoneError", "Enter a valid 10-digit Indian mobile number.");
            valid = false;
        }

        if (!bookingAgreement.checked) {
            showError(
                "bookingAgreementError",
                "Please accept the demo booking declaration."
            );
            valid = false;
        }

        return valid;
    }

    // Generate a demo booking reference
    function generateReference() {
        const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
        let reference = "";

        for (let i = 0; i < 6; i++) {
            reference += characters.charAt(
                Math.floor(Math.random() * characters.length)
            );
        }

        return "TE-DEMO-" + reference;
    }

    // Submit booking form
    bookingForm.addEventListener("submit", function (event) {
        event.preventDefault();

        if (!validateForm()) {
            const firstError = bookingForm.querySelector(
                ".error-message:not(:empty)"
            );

            if (firstError) {
                firstError.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });
            }

            return;
        }

        const reference = generateReference();

        // Display confirmation
        setText("bookingReference", reference);

        const confirmation = document.getElementById("bookingConfirmation");

        if (confirmation) {
            confirmation.hidden = false;
            confirmation.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }

        // Hide the form after demo confirmation
        bookingForm.hidden = true;

        setText(
            "bookingFormMessage",
            "Your demo booking details have been submitted."
        );
    });

    // Clear individual error messages when fields are edited
    const fieldErrorPairs = [
        ["passengerName", "passengerNameError"],
        ["passengerAge", "passengerAgeError"],
        ["passengerGender", "passengerGenderError"],
        ["bookingEmail", "bookingEmailError"],
        ["bookingPhone", "bookingPhoneError"]
    ];

    fieldErrorPairs.forEach(([fieldId, errorId]) => {
        const field = document.getElementById(fieldId);

        if (field) {
            field.addEventListener("input", () => showError(errorId, ""));
            field.addEventListener("change", () => showError(errorId, ""));
        }
    });

    if (bookingAgreement) {
        bookingAgreement.addEventListener("change", () => {
            showError("bookingAgreementError", "");
        });
    }

    // Return to homepage for a new demo booking
    if (newBookingButton) {
        newBookingButton.addEventListener("click", () => {
            window.location.href = "index.html";
        });
    }

    console.log("TripEasy booking demo initialized.");
})();
