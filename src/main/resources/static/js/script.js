
const API_URL = "/api/trips";

// Get HTML elements
const tripForm = document.getElementById("tripForm");
const tripList = document.getElementById("tripList");
const tripMessage = document.getElementById("tripMessage");

const searchDestination = document.getElementById("searchDestination");
const searchButton = document.getElementById("searchButton");

const filterMonth = document.getElementById("filterMonth");
const filterYear = document.getElementById("filterYear");
const filterButton = document.getElementById("filterButton");

const refreshTrips = document.getElementById("refreshTrips");


// Display messages
function showMessage(message, isError = false) {
    tripMessage.textContent = message;
    tripMessage.style.color = isError ? "#c0392b" : "#244b3b";
}


// Escape text before displaying it in HTML
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, function(character) {
        const characters = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return characters[character];
    });
}


// Display trips
function displayTrips(trips) {

    tripList.innerHTML = "";

    if (!trips || trips.length === 0) {
        tripList.innerHTML = `
            <div class="empty-state">
                <span>✈</span>
                <h4>No trips found</h4>
                <p>Try another search or create a new trip.</p>
            </div>
        `;
        return;
    }

    trips.forEach(function(trip) {

        const tripCard = document.createElement("div");
        tripCard.className = "trip-card";

        tripCard.innerHTML = `
            <div class="trip-card-details">
                <span class="trip-label">✦ YOUR ADVENTURE</span>

                <h4>${escapeHTML(trip.title)}</h4>

                <p>📍 ${escapeHTML(trip.destination)}</p>

                <p>📅 ${escapeHTML(trip.startDate)}</p>

                <small>Trip ID: ${escapeHTML(trip.tripId)}</small>
            </div>

            <div class="trip-actions">
                <button class="edit-button"
                    onclick="editTrip(${Number(trip.tripId)})">
                    Edit
                </button>

                <button class="delete-button"
                    onclick="deleteTrip(${Number(trip.tripId)})">
                    Delete
                </button>
            </div>
        `;

        tripList.appendChild(tripCard);
    });
}


// Get all trips
async function getAllTrips() {

    try {

        showMessage("Loading your journeys...");

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to fetch trips.");
        }

        const trips = await response.json();

        displayTrips(trips);

        showMessage("Your journeys are up to date.");

    } catch (error) {

        showMessage(error.message, true);

    }
}


// Create a new trip
tripForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const trip = {
        title: document.getElementById("title").value.trim(),
        destination: document.getElementById("destination").value.trim(),
        startDate: document.getElementById("startDate").value
    };

    if (!trip.title || !trip.destination || !trip.startDate) {
        showMessage("Please fill in all trip details.", true);
        return;
    }

    try {

        showMessage("Creating your trip...");

        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(trip)
        });

        if (!response.ok) {
            throw new Error("Unable to create trip.");
        }

        await response.json();

        tripForm.reset();

        showMessage("Your trip has been created successfully!");

        await getAllTrips();

    } catch (error) {

        showMessage(error.message, true);

    }

});


// Search trips by destination
searchButton.addEventListener("click", async function() {

    const destination = searchDestination.value.trim();

    if (!destination) {
        showMessage("Please enter a destination to search.", true);
        return;
    }

    try {

        showMessage("Searching for trips...");

        const response = await fetch(
            `${API_URL}/search?destination=${encodeURIComponent(destination)}`
        );

        if (!response.ok) {
            throw new Error("Search failed.");
        }

        const trips = await response.json();

        displayTrips(trips);

        showMessage(trips.length + " trip(s) found.");

    } catch (error) {

        showMessage(error.message, true);

    }

});


// Filter trips by month and year
filterButton.addEventListener("click", async function() {

    const month = filterMonth.value;
    const year = filterYear.value;

    if (!month || !year) {
        showMessage("Please select both month and year.", true);
        return;
    }

    if (!Number.isInteger(Number(year)) ||
        Number(year) < 2000 ||
        Number(year) > 2100) {

        showMessage("Please enter a valid year.", true);
        return;
    }

    try {

        showMessage("Filtering your journeys...");

        const response = await fetch(
            `${API_URL}/filter?month=${month}&year=${year}`
        );

        if (!response.ok) {
            throw new Error("Unable to filter trips.");
        }

        const trips = await response.json();

        displayTrips(trips);

        showMessage(trips.length + " trip(s) found for selected month.");

    } catch (error) {

        showMessage(error.message, true);

    }

});


// Delete a trip
async function deleteTrip(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this trip?"
    );

    if (!confirmDelete) {
        return;
    }

    try {

        showMessage("Deleting trip...");

        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Unable to delete trip.");
        }

        showMessage("Trip deleted successfully!");

        await getAllTrips();

    } catch (error) {

        showMessage(error.message, true);

    }

}


// Update a trip
async function editTrip(id) {

    try {

        const response = await fetch(`${API_URL}/${id}`);

        if (!response.ok) {
            throw new Error("Unable to find this trip.");
        }

        const trip = await response.json();

        const newTitle = prompt("Enter trip title:", trip.title);

        if (newTitle === null) return;

        const newDestination = prompt(
            "Enter destination:",
            trip.destination
        );

        if (newDestination === null) return;

        const newStartDate = prompt(
            "Enter start date (YYYY-MM-DD):",
            trip.startDate
        );

        if (newStartDate === null) return;

        if (!newTitle.trim() || !newDestination.trim() || !newStartDate.trim()) {
            showMessage("All trip fields are required.", true);
            return;
        }

        const updatedTrip = {
            title: newTitle.trim(),
            destination: newDestination.trim(),
            startDate: newStartDate.trim()
        };

        showMessage("Updating trip...");

        const updateResponse = await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(updatedTrip)
        });

        if (!updateResponse.ok) {
            throw new Error("Unable to update trip.");
        }

        showMessage("Trip updated successfully!");

        await getAllTrips();

    } catch (error) {

        showMessage(error.message, true);

    }

}


// Refresh trips
refreshTrips.addEventListener("click", function() {

    searchDestination.value = "";
    filterMonth.value = "";
    filterYear.value = "";

    getAllTrips();

});


// Load all trips when the page opens
document.addEventListener("DOMContentLoaded", function() {
    getAllTrips();
});
