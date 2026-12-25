const API_KEY = "be88836b165a9bd094056ec3222fbc92";

const weatherForm = document.getElementById("weather-form");
const cityInput = document.getElementById("city-input");
const statusText = document.getElementById("status");
const weatherResult = document.getElementById("weather-result");

function showMessage(message, isError = false) {
    statusText.textContent = message;
    statusText.style.color = isError ? "red" : "green";
}

async function getWeather(city) {
    try {
        if (!API_KEY || API_KEY === "YOUR_OPENWEATHERMAP_API_KEY") {
            showMessage("Please add your OpenWeatherMap API key first.", true);
            weatherResult.classList.add("hidden");
            return;
        }

        showMessage("Loading weather...");
        weatherResult.classList.add("hidden");

        const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;

        const response = await fetch(url);

        if (!response.ok) {
            if (response.status === 401) {
                throw new Error("Invalid API key or API key not activated.");
            }

            if (response.status === 404) {
                throw new Error("City not found. Try another city.");
            }

            throw new Error("Something went wrong. Please try again.");
        }

        const data = await response.json();

        displayWeather(data);

        showMessage("Weather loaded successfully!");

    } catch (error) {
        showMessage(error.message, true);
        weatherResult.classList.add("hidden");
    }
}

function displayWeather(data) {
    weatherResult.classList.remove("hidden");

    weatherResult.innerHTML = `
        <h2>${data.name}, ${data.sys.country}</h2>

        <h1>${Math.round(data.main.temp)}°C</h1>

        <p>${data.weather[0].description}</p>

        <img 
            src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png"
            alt="Weather Icon"
        >

        <p>Feels Like: ${Math.round(data.main.feels_like)}°C</p>
        <p>Humidity: ${data.main.humidity}%</p>
        <p>Wind Speed: ${data.wind.speed} m/s</p>
        <p>Pressure: ${data.main.pressure} hPa</p>
    `;
}

weatherForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const city = cityInput.value.trim();

    if (!city) {
        showMessage("Please enter a city name.", true);
        weatherResult.classList.add("hidden");
        return;
    }

    getWeather(city);
});