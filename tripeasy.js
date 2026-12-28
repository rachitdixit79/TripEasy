
(() => {
    "use strict";

    // ==========================================
    // 1. COMMON WEBSITE ELEMENTS
    // ==========================================

    const currentYear = document.getElementById("currentYear");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

    // ==========================================
    // 2. MOBILE NAVIGATION
    // ==========================================

    const menuToggle = document.getElementById("menuToggle");
    const mainNav = document.getElementById("mainNav");

    if (menuToggle && mainNav) {
        menuToggle.addEventListener("click", () => {
            const isOpen = mainNav.classList.toggle("show");

            menuToggle.setAttribute("aria-expanded", String(isOpen));
            menuToggle.textContent = isOpen ? "✕" : "☰";
        });

        mainNav.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                mainNav.classList.remove("show");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.textContent = "☰";
            });
        });
    }

    // ==========================================
    // 3. DATE HELPERS
    // ==========================================

    function getToday() {
        const today = new Date();

        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, "0");
        const day = String(today.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;
    }

    const today = getToday();

    // Prevent users from selecting past dates
    [
        "departure",
        "flightDate",
        "hotelCheckIn",
        "hotelCheckOut",
        "trainDate",
        "busDate"
    ].forEach(id => {
        const input = document.getElementById(id);

        if (input) {
            input.min = today;
        }
    });

    // ==========================================
    // 4. HOMEPAGE SEARCH TABS
    // ==========================================

    const searchTabs = document.querySelectorAll("[data-type]");
    const homeSearchForm = document.getElementById("homeSearchForm");

    let selectedTravelType = "flight";

    searchTabs.forEach(tab => {
        tab.addEventListener("click", () => {
            selectedTravelType = tab.dataset.type;

            searchTabs.forEach(item => {
                item.classList.remove("active");
                item.setAttribute("aria-selected", "false");
            });

            tab.classList.add("active");
            tab.setAttribute("aria-selected", "true");
        });
    });

    // ==========================================
    // 5. HOMEPAGE SEARCH FORM
    // ==========================================

    if (homeSearchForm) {
        homeSearchForm.addEventListener("submit", event => {
            event.preventDefault();

            const from = document.getElementById("from")?.value.trim() || "";
            const to = document.getElementById("to")?.value.trim() || "";
            const date = document.getElementById("departure")?.value || "";
            const travellers = document.getElementById("travellers")?.value || "1";

            if (!from || !to || !date) {
                alert("Please enter your starting point, destination and travel date.");
                return;
            }

            if (from.toLowerCase() === to.toLowerCase()) {
                alert("Starting point and destination cannot be the same.");
                return;
            }

            if (date < today) {
                alert("Please select today or a future date.");
                return;
            }

            const pages = {
                flight: "flight.html",
                hotel: "hotel.html",
                train: "trains.html",
                bus: "buses.html"
            };

            const destinationPage = pages[selectedTravelType];

            if (!destinationPage) {
                alert("Please select a valid travel category.");
                return;
            }

            const params = new URLSearchParams({
                from,
                to,
                date,
                travellers
            });

            window.location.href = `${destinationPage}?${params.toString()}`;
        });
    }

    // ==========================================
    // 6. PREFILL TRAVEL SEARCH FORMS
    // ==========================================

    const urlParams = new URLSearchParams(window.location.search);

    const savedFrom = urlParams.get("from") || "";
    const savedTo = urlParams.get("to") || "";
    const savedDate = urlParams.get("date") || "";
    const savedTravellers = urlParams.get("travellers") || "1";

    function fillInput(id, value) {
        const input = document.getElementById(id);

        if (input && value) {
            input.value = value;
        }
    }

    // Flight page
    fillInput("flightFrom", savedFrom);
    fillInput("flightTo", savedTo);
    fillInput("flightDate", savedDate);
    fillInput("flightTravellers", savedTravellers);

    // Hotel page
    fillInput("hotelDestination", savedTo || savedFrom);
    fillInput("hotelCheckIn", savedDate);
    fillInput("hotelGuests", savedTravellers);

    // Train page
    fillInput("trainFrom", savedFrom);
    fillInput("trainTo", savedTo);
    fillInput("trainDate", savedDate);
    fillInput("trainTravellers", savedTravellers);

    // Bus page
    fillInput("busFrom", savedFrom);
    fillInput("busTo", savedTo);
    fillInput("busDate", savedDate);
    fillInput("busTravellers", savedTravellers);

    // ==========================================
    // 7. CONNECT FLIGHT, HOTEL, TRAIN AND BUS FORMS
    // ==========================================

    function connectTravelForm(formId, type, fieldIds) {
        const form = document.getElementById(formId);

        if (!form) return;

        form.addEventListener("submit", event => {
            event.preventDefault();

            const from = document.getElementById(fieldIds.from)?.value.trim() || "";
            const to = document.getElementById(fieldIds.to)?.value.trim() || "";
            const date = document.getElementById(fieldIds.date)?.value || "";
            const travellers = document.getElementById(fieldIds.travellers)?.value || "1";

            if (!to || !date) {
                alert("Please enter your destination and travel date.");
                return;
            }

            if (type !== "Hotel" && !from) {
                alert("Please enter your starting location.");
                return;
            }

            if (
                type !== "Hotel" &&
                from.toLowerCase() === to.toLowerCase()
            ) {
                alert("Starting point and destination cannot be the same.");
                return;
            }

            if (date < today) {
                alert("Please select today or a future date.");
                return;
            }

            const params = new URLSearchParams({
                type,
                from,
                to,
                date,
                travellers
            });

            if (type === "Hotel") {
                const checkout =
                    document.getElementById("hotelCheckOut")?.value || "";

                if (!checkout) {
                    alert("Please select your check-out date.");
                    return;
                }

                if (checkout <= date) {
                    alert("Check-out date must be after check-in date.");
                    return;
                }

                params.set("checkout", checkout);
            }

            window.location.href = `booking.html?${params.toString()}`;
        });
    }

    connectTravelForm("flightSearchForm", "Flight", {
        from: "flightFrom",
        to: "flightTo",
        date: "flightDate",
        travellers: "flightTravellers"
    });

    connectTravelForm("hotelSearchForm", "Hotel", {
        from: "hotelDestination",
        to: "hotelDestination",
        date: "hotelCheckIn",
        travellers: "hotelGuests"
    });

    connectTravelForm("trainSearchForm", "Train", {
        from: "trainFrom",
        to: "trainTo",
        date: "trainDate",
        travellers: "trainTravellers"
    });

    connectTravelForm("busSearchForm", "Bus", {
        from: "busFrom",
        to: "busTo",
        date: "busDate",
        travellers: "busTravellers"
    });

    // ==========================================
    // 8. INDIAN STATES AND UNION TERRITORIES
    // ==========================================

    function createStateCard(state, className = "state-card") {
        const card = document.createElement("a");

        card.className = className;
        card.href = `holidays.html?state=${encodeURIComponent(state.name)}`;

        const icon = document.createElement("span");
        icon.className = "state-card-icon";
        icon.textContent = state.icon || "🇮🇳";

        const name = document.createElement("h3");
        name.textContent = state.name;

        const capital = document.createElement("p");
        capital.textContent = `Capital: ${state.capital}`;

        card.append(icon, name, capital);

        return card;
    }

    function renderStates(states, container, className) {
        if (!container) return;

        container.replaceChildren();

        states.forEach(state => {
            container.appendChild(createStateCard(state, className));
        });
    }

    const statesAvailable =
        typeof indianStates !== "undefined" ? indianStates : [];

    const territoriesAvailable =
        typeof indianTerritories !== "undefined" ? indianTerritories : [];

    // Homepage state explorer
    const statesGrid = document.getElementById("statesGrid");
    const territoriesGrid = document.getElementById("territoriesGrid");

    renderStates(statesAvailable, statesGrid, "state-card");
    renderStates(territoriesAvailable, territoriesGrid, "state-card");

    // Homepage state search
    const stateSearch = document.getElementById("stateSearch");

    if (stateSearch) {
        stateSearch.addEventListener("input", () => {
            const searchText = stateSearch.value.trim().toLowerCase();

            const filteredStates = statesAvailable.filter(state =>
                state.name.toLowerCase().includes(searchText) ||
                state.capital.toLowerCase().includes(searchText)
            );

            const filteredTerritories = territoriesAvailable.filter(state =>
                state.name.toLowerCase().includes(searchText) ||
                state.capital.toLowerCase().includes(searchText)
            );

            renderStates(filteredStates, statesGrid, "state-card");
            renderStates(filteredTerritories, territoriesGrid, "state-card");
        });
    }

    // ==========================================
    // 9. HOLIDAYS PAGE STATE EXPLORER
    // ==========================================

    const holidayStatesGrid =
        document.getElementById("holidayStatesGrid");

    const holidayTerritoriesGrid =
        document.getElementById("holidayTerritoriesGrid");

    const holidayStateSearch =
        document.getElementById("holidayStateSearch");

    const holidaySearchMessage =
        document.getElementById("holidaySearchMessage");

    function renderHolidayExplorer(searchText = "") {
        const query = searchText.trim().toLowerCase();

        const matchingStates = statesAvailable.filter(state =>
            state.name.toLowerCase().includes(query) ||
            state.capital.toLowerCase().includes(query)
        );

        const matchingTerritories = territoriesAvailable.filter(state =>
            state.name.toLowerCase().includes(query) ||
            state.capital.toLowerCase().includes(query)
        );

        renderStates(
            matchingStates,
            holidayStatesGrid,
            "holiday-state-card"
        );

        renderStates(
            matchingTerritories,
            holidayTerritoriesGrid,
            "holiday-state-card"
        );

        if (holidaySearchMessage) {
            const total = matchingStates.length + matchingTerritories.length;

            holidaySearchMessage.textContent = total
                ? `${total} matching destinations found.`
                : "No matching state or Union Territory found.";
        }
    }

    if (holidayStatesGrid || holidayTerritoriesGrid) {
        renderHolidayExplorer();

        if (holidayStateSearch) {
            holidayStateSearch.addEventListener("input", () => {
                renderHolidayExplorer(holidayStateSearch.value);
            });
        }
    }

    // Display a message when a state is selected from a link
    const selectedStateName = urlParams.get("state");

    if (selectedStateName && holidaySearchMessage) {
        holidaySearchMessage.textContent =
            `You selected ${selectedStateName}. Explore its destinations below.`;
    }

    // ==========================================
    // 10. OFFERS PAGE COUPON BUTTONS
    // ==========================================

    const couponButtons = document.querySelectorAll(".coupon-copy");
    const couponMessage = document.getElementById("couponMessage");

    couponButtons.forEach(button => {
        button.addEventListener("click", async () => {
            const coupon = button.dataset.coupon;

            if (!coupon) return;

            try {
                await navigator.clipboard.writeText(coupon);

                if (couponMessage) {
                    couponMessage.textContent =
                        `Coupon ${coupon} copied. This is a demo coupon.`;
                }
            } catch (error) {
                if (couponMessage) {
                    couponMessage.textContent =
                        `Your demo coupon code is: ${coupon}`;
                } else {
                    alert(`Demo coupon code: ${coupon}`);
                }
            }
        });
    });

    // ==========================================
    // 11. FINAL INITIALIZATION MESSAGE
    // ==========================================

    console.log("TripEasy website JavaScript initialized.");

    console.log(
        `Loaded ${statesAvailable.length} states and ` +
        `${territoriesAvailable.length} Union Territories.`
    );

})();
