// Get booking information from the URL
const params = new URLSearchParams(window.location.search);
const details = document.getElementById("bookingDetails");
const bookingData = Object.fromEntries(params.entries());

// Display booking information
if (details) {
    details.innerHTML = "";

    if (Object.keys(bookingData).length === 0) {
        details.innerHTML = "<p>No trip details selected yet. Please search for a trip first.</p>";
    } else {
        for (const [key, value] of Object.entries(bookingData)) {
            const paragraph = document.createElement("p");
            paragraph.innerHTML = "<strong>" + key.toUpperCase() + ":</strong> " + value;
            details.appendChild(paragraph);
        }
    }
}

// Confirm booking (frontend demo)
const passengerForm = document.getElementById("passengerForm");

if (passengerForm) {
    passengerForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const passenger = {
            name: document.getElementById("name").value,
            email: document.getElementById("email").value,
            phone: document.getElementById("phone").value,
            booking: bookingData
        };

        localStorage.setItem("tripEasyBooking", JSON.stringify(passenger));

        const messageEl = document.getElementById("message");
        if (messageEl) {
            messageEl.textContent = "✅ Your demo booking has been confirmed, " + passenger.name + "!";

            // Subtle GSAP confirmation pop animation
            if (typeof gsap !== "undefined") {
                gsap.fromTo(messageEl,
                    { scale: 0.85, opacity: 0 },
                    { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.7)" }
                );
            }
        }

        passengerForm.reset();
    });
}

