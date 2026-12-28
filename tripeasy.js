// ==========================================
// 1. HOME SEARCH FORM VALIDATION & REDIRECT
// ==========================================
const searchForm = document.getElementById("homeSearchForm");

if (searchForm) {
    const fromInput = document.getElementById("from");
    const toInput = document.getElementById("to");
    const departureInput = document.getElementById("departure");
    const travellersInput = document.getElementById("travellers");

    // Get today's date & prevent selecting a past date
    const today = new Date().toLocaleDateString("en-CA");
    if (departureInput) {
        departureInput.min = today;
    }

    searchForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const from = fromInput.value.trim();
        const to = toInput.value.trim();
        const departure = departureInput.value;
        const travellers = travellersInput.value;

        // Check empty fields
        if (from === "" || to === "" || departure === "") {
            alert("Please fill all the fields.");
            return;
        }

        // Check same source and destination
        if (from.toLowerCase() === to.toLowerCase()) {
            alert("From and To locations cannot be the same.");
            return;
        }

        // Check past date
        if (departure < today) {
            alert("Please select a valid travel date.");
            return;
        }

        // Prepare search details & redirect
        const searchDetails = new URLSearchParams({
            from: from,
            to: to,
            date: departure,
            travellers: travellers
        });

        window.location.href = "flight.html?" + searchDetails.toString();
    });
}


// ==========================================
// 2. SIGN UP FORM VALIDATION
// ==========================================
const signupForm = document.getElementById("signupForm");

if (signupForm) {
    signupForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("signupName").value;
        const email = document.getElementById("signupEmail").value;
        const password = document.getElementById("signupPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        if (password.length < 8) {
            alert("Password must contain at least 8 characters.");
            return;
        }

        if (!/[A-Z]/.test(password)) {
            alert("Password must contain at least one uppercase letter.");
            return;
        }

        if (!/[0-9]/.test(password)) {
            alert("Password must contain at least one number.");
            return;
        }

        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        alert("Welcome to TripEasy, " + name + "! Sign Up demo completed.");
        signupForm.reset();
    });
}


// ==========================================
// 3. LOGIN FORM VALIDATION
// ==========================================
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const email = document.getElementById("loginEmail").value;
        const password = document.getElementById("loginPassword").value;

        if (email === "" || password === "") {
            alert("Please enter your email and password.");
            return;
        }

        alert("Login form submitted successfully! This is a demo.");
        loginForm.reset();
    });
}


// ==========================================
// 4. GSAP SMOOTH ENTRANCE ANIMATIONS
// ==========================================
window.addEventListener("DOMContentLoaded", () => {
    if (typeof gsap === "undefined") return;

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    if (document.querySelector(".navbar")) {
        tl.from(".navbar", { y: -30, opacity: 0, duration: 0.5 });
    }
    if (document.querySelector(".hero-content h1")) {
        tl.from(".hero-content h1", { y: 20, opacity: 0, duration: 0.5 }, "-=0.2");
    }
    if (document.querySelector(".hero-content p")) {
        tl.from(".hero-content p", { y: 15, opacity: 0, duration: 0.4 }, "-=0.3");
    }
    if (document.querySelector(".search-panel")) {
        tl.from(".search-panel", { y: 25, opacity: 0, duration: 0.6 }, "-=0.2");
    }
    if (document.querySelector(".hero-cta")) {
        tl.from(".hero-cta", { y: 15, opacity: 0, duration: 0.4 }, "-=0.2");
    }
    if (document.querySelector(".destination-card")) {
        tl.from(".destination-card", { y: 25, opacity: 0, duration: 0.5, stagger: 0.15 }, "-=0.3");
    }
    if (document.querySelector(".info-card")) {
        tl.from(".info-card", { y: 25, opacity: 0, duration: 0.5, stagger: 0.15 }, "-=0.3");
    }
    if (document.querySelector(".offer-card")) {
        tl.from(".offer-card", { y: 25, opacity: 0, duration: 0.5, stagger: 0.12 }, "-=0.3");
    }
    if (document.querySelector(".login-container")) {
        gsap.from(".login-container", { y: 25, opacity: 0, duration: 0.6, ease: "power3.out" });
    }
});

