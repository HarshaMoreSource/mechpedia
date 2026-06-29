let vehicles = [];

const vehicleContainer = document.querySelector(".vehicle-container");

const searchInput = document.getElementById("searchInput");
const typeFilter = document.getElementById("typeFilter");
const countryFilter = document.getElementById("countryFilter");
const eraFilter = document.getElementById("eraFilter");
const sortFilter = document.getElementById("sortFilter");
const resetButton = document.getElementById("resetButton");

const noResults = document.getElementById("noResults");
const vehicleCount = document.getElementById("vehicleCount");

const detailsTitle = document.getElementById("detailsTitle");
const detailsText = document.getElementById("detailsText");
const detailsSpecs = document.getElementById("detailsSpecs");
const clearDetailsButton = document.getElementById("clearDetailsButton");

const addVehicleForm = document.getElementById("addVehicleForm");
const addVehicleMessage = document.getElementById("addVehicleMessage");

const newName = document.getElementById("newName");
const newCountry = document.getElementById("newCountry");
const newType = document.getElementById("newType");
const newCategory = document.getElementById("newCategory");
const newEra = document.getElementById("newEra");
const newYear = document.getElementById("newYear");
const newDescription = document.getElementById("newDescription");

function displayVehicles(vehicleList) {
    vehicleContainer.innerHTML = "";

    vehicleList.forEach(function (vehicle) {
        const vehicleCard = document.createElement("div");
        vehicleCard.classList.add("vehicle-card");

        vehicleCard.innerHTML = `
            <div class="vehicle-image">Image Coming Soon</div>
            <h2>${vehicle.name}</h2>
            <p><strong>Country:</strong> ${vehicle.country}</p>
            <p><strong>Type:</strong> ${vehicle.type}</p>
            <p><strong>Era:</strong> ${vehicle.era}</p>
            <p><strong>Year:</strong> ${vehicle.year}</p>
            <button class="details-button">View Details</button>
        `;

        const detailsButton = vehicleCard.querySelector(".details-button");

        detailsButton.addEventListener("click", function () {
            detailsTitle.innerText = vehicle.name;
            detailsText.innerText = vehicle.description;

            if (vehicle.specs) {
                detailsSpecs.innerText = vehicle.specs;
            } else {
                detailsSpecs.innerText = "";
            }
        });

        vehicleContainer.appendChild(vehicleCard);
    });

    vehicleCount.innerText = "Showing " + vehicleList.length + " vehicle(s)";

    if (vehicleList.length === 0) {
        noResults.style.display = "block";
    } else {
        noResults.style.display = "none";
    }
}

function getFilteredVehicles() {
    const searchText = searchInput.value.toLowerCase();
    const selectedType = typeFilter.value;
    const selectedCountry = countryFilter.value;
    const selectedEra = eraFilter.value;

    let filteredVehicles = vehicles.filter(function (vehicle) {
        const matchesSearch =
            vehicle.name.toLowerCase().includes(searchText) ||
            vehicle.country.toLowerCase().includes(searchText) ||
            vehicle.type.toLowerCase().includes(searchText);

        const matchesType =
            selectedType === "all" || vehicle.category === selectedType;

        const matchesCountry =
            selectedCountry === "all" || vehicle.country.toLowerCase() === selectedCountry;

        const matchesEra =
            selectedEra === "all" || vehicle.era === selectedEra;

        return matchesSearch && matchesType && matchesCountry && matchesEra;
    });

    const selectedSort = sortFilter.value;

    if (selectedSort === "name-az") {
        filteredVehicles.sort(function (a, b) {
            return a.name.localeCompare(b.name);
        });
    }

    if (selectedSort === "name-za") {
        filteredVehicles.sort(function (a, b) {
            return b.name.localeCompare(a.name);
        });
    }

    if (selectedSort === "year-old-new") {
        filteredVehicles.sort(function (a, b) {
            return a.year - b.year;
        });
    }

    if (selectedSort === "year-new-old") {
        filteredVehicles.sort(function (a, b) {
            return b.year - a.year;
        });
    }

    return filteredVehicles;
}

function filterVehicles() {
    const filteredVehicles = getFilteredVehicles();
    displayVehicles(filteredVehicles);
}

function clearDetails() {
    detailsTitle.innerText = "Select a vehicle";
    detailsText.innerText = "Click the View Details button on any vehicle card to see more information here.";
    detailsSpecs.innerText = "";
}

function resetPage() {
    searchInput.value = "";
    typeFilter.value = "all";
    countryFilter.value = "all";
    eraFilter.value = "all";
    sortFilter.value = "default";

    clearDetails();
    displayVehicles(vehicles);
}

async function loadVehicles() {
    try {
        vehicleContainer.innerHTML = "<p>Loading vehicles...</p>";

        const response = await fetch("http://localhost:3000/api/vehicles");

        if (!response.ok) {
            throw new Error("Could not load backend API");
        }

        vehicles = await response.json();

        displayVehicles(vehicles);
    } catch (error) {
        vehicleContainer.innerHTML = "<p>Vehicle data could not be loaded. Please check if the backend server is running.</p>";
        vehicleCount.innerText = "Showing 0 vehicle(s)";
        noResults.style.display = "none";

        console.log(error);
    }
}

async function addVehicle(event) {
    event.preventDefault();

    const newVehicle = {
        name: newName.value.trim(),
        country: newCountry.value.trim(),
        type: newType.value.trim(),
        category: newCategory.value.trim(),
        era: newEra.value.trim(),
        year: Number(newYear.value),
        description: newDescription.value.trim()
    };

    try {
        const response = await fetch("http://localhost:3000/api/vehicles", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newVehicle)
        });

        const data = await response.json();

        if (!response.ok) {
            addVehicleMessage.innerText = data.message;
            addVehicleMessage.style.color = "red";
            return;
        }

        addVehicleMessage.innerText = "Vehicle added successfully!";
        addVehicleMessage.style.color = "green";

        addVehicleForm.reset();

        vehicles.push(data);
        displayVehicles(vehicles);
    } catch (error) {
        addVehicleMessage.innerText = "Could not add vehicle. Check if backend is running.";
        addVehicleMessage.style.color = "red";
        console.log(error);
    }
}

searchInput.addEventListener("input", filterVehicles);
typeFilter.addEventListener("change", filterVehicles);
countryFilter.addEventListener("change", filterVehicles);
eraFilter.addEventListener("change", filterVehicles);
sortFilter.addEventListener("change", filterVehicles);
resetButton.addEventListener("click", resetPage);
clearDetailsButton.addEventListener("click", clearDetails);
addVehicleForm.addEventListener("submit", addVehicle);

loadVehicles();