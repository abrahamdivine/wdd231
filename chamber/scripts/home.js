// MOBILE NAVIGATION

const menuButton = document.querySelector("#menu-button");
const navigation = document.querySelector("#navigation");

if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
        const isOpen = navigation.classList.toggle("open");

        menuButton.setAttribute("aria-expanded", isOpen);
        menuButton.textContent = isOpen ? "✕" : "☰";
    });
}


// FOOTER COPYRIGHT YEAR

const currentYear = document.querySelector("#current-year");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


// LAST MODIFIED DATE

const lastModified = document.querySelector("#last-modified");

if (lastModified) {
    lastModified.textContent = document.lastModified;
}


// BUSINESS SPOTLIGHTS

const spotlightsContainer = document.querySelector("#spotlights-container");

async function getSpotlights() {
    try {
        const response = await fetch("data/members.json");

        if (!response.ok) {
            throw new Error("Unable to load business members.");
        }

        const members = await response.json();

        // Select only Gold and Silver members
        const eligibleMembers = members.filter(
            member => member.membership === 2 || member.membership === 3
        );

        // Randomly shuffle the eligible businesses
        eligibleMembers.sort(() => Math.random() - 0.5);

        // Select two or three businesses
        const numberToShow = Math.min(
            eligibleMembers.length,
            Math.random() < 0.5 ? 2 : 3
        );

        const selectedMembers = eligibleMembers.slice(0, numberToShow);

        displaySpotlights(selectedMembers);

    } catch (error) {
        console.error("Spotlight error:", error);

        spotlightsContainer.innerHTML =
            "<p>Business spotlights are currently unavailable.</p>";
    }
}


// DISPLAY SPOTLIGHTS

function displaySpotlights(members) {

    spotlightsContainer.innerHTML = "";

    members.forEach(member => {

        const membershipName =
            member.membership === 3 ? "Gold Member" : "Silver Member";

        const card = document.createElement("article");

        card.classList.add("spotlight-card");

        card.innerHTML = `
            <img src="${member.image}" alt="${member.name}" loading="lazy">

            <h3>${member.name}</h3>

            <p>${membershipName}</p>

            <p><strong>Phone:</strong> ${member.phone}</p>

            <p><strong>Address:</strong> ${member.address}</p>

            <a href="${member.website}" target="_blank"
               rel="noopener noreferrer">
                Visit Website
            </a>
        `;

        spotlightsContainer.appendChild(card);
    });
}

if (spotlightsContainer) {
    getSpotlights();
}


// WEATHER API

const API_KEY = "f60774b270e4fcb53038807dc8581ead";

const CITY = "Ikeja";
const COUNTRY = "NG";

const currentWeatherContainer =
    document.querySelector("#current-weather");

const forecastContainer =
    document.querySelector("#weather-forecast");


async function getWeather() {

    try {

        // CURRENT WEATHER

        const currentURL =
            `https://api.openweathermap.org/data/2.5/weather?q=${CITY},${COUNTRY}&units=metric&appid=${API_KEY}`;

        const currentResponse = await fetch(currentURL);

        if (!currentResponse.ok) {
            throw new Error("Could not retrieve current weather.");
        }

        const currentData = await currentResponse.json();

        displayCurrentWeather(currentData);


        // FIVE-DAY FORECAST

        const forecastURL =
            `https://api.openweathermap.org/data/2.5/forecast?q=${CITY},${COUNTRY}&units=metric&appid=${API_KEY}`;

        const forecastResponse = await fetch(forecastURL);

        if (!forecastResponse.ok) {
            throw new Error("Could not retrieve weather forecast.");
        }

        const forecastData = await forecastResponse.json();

        displayForecast(forecastData);

    } catch (error) {

        console.error("Weather error:", error);

        currentWeatherContainer.innerHTML =
            "<p>Weather information is currently unavailable.</p>";

        forecastContainer.innerHTML =
            "<p>Forecast is currently unavailable.</p>";
    }
}


// DISPLAY CURRENT WEATHER

function displayCurrentWeather(data) {

    const temperature = Math.round(data.main.temp);

    const description = data.weather[0].description;

    const icon = data.weather[0].icon;

    currentWeatherContainer.innerHTML = `
        <img
            src="https://openweathermap.org/img/wn/${icon}@2x.png"
            alt="${description}"
        >

        <p><strong>${temperature}°C</strong></p>

        <p>${description}</p>
    `;
}


// DISPLAY THREE-DAY FORECAST

function displayForecast(data) {

    forecastContainer.innerHTML = "";

    const dailyForecasts = {};

    data.list.forEach(item => {

        const date = item.dt_txt.split(" ")[0];

        if (!dailyForecasts[date]) {
            dailyForecasts[date] = [];
        }

        dailyForecasts[date].push(item);
    });

    const nextThreeDays = Object.entries(dailyForecasts).slice(1, 4);

    nextThreeDays.forEach(([date, forecasts]) => {

        const temperatures = forecasts.map(
            item => item.main.temp
        );

        const averageTemperature =
            Math.round(
                temperatures.reduce((total, temp) => total + temp, 0)
                / temperatures.length
            );

        const formattedDate = new Date(`${date}T12:00:00`)
            .toLocaleDateString("en-NG", {
                weekday: "long"
            });

        const dayCard = document.createElement("div");

        dayCard.classList.add("forecast-card");

        dayCard.innerHTML = `
            <h4>${formattedDate}</h4>
            <p>${averageTemperature}°C</p>
        `;

        forecastContainer.appendChild(dayCard);
    });
}


// LOAD WEATHER

if (currentWeatherContainer && forecastContainer) {
    getWeather();
}