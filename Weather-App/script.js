
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const message = document.getElementById("message");
const weatherCard = document.getElementById("weatherCard");

searchBtn.addEventListener("click", getWeather);

cityInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        getWeather();
    }
});

async function getWeather() {
    const city = cityInput.value.trim();

    if (city === "") {
        message.textContent = "Please enter a city name.";
        weatherCard.style.display = "none";
        return;
    }

    searchBtn.disabled = true;
    searchBtn.textContent = "Loading...";
    message.textContent = "";
    weatherCard.style.display = "none";

    try {
        // Step 1: Find the city's coordinates
        const geoURL =
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

        const geoResponse = await fetch(geoURL);

        if (!geoResponse.ok) {
            throw new Error("Unable to search for this city.");
        }

        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            throw new Error("City not found. Please try another city.");
        }

        const location = geoData.results[0];

        const latitude = location.latitude;
        const longitude = location.longitude;

        // Step 2: Get weather using coordinates
        const weatherURL =
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,wind_speed_10m&timezone=auto`;

        const weatherResponse = await fetch(weatherURL);

        if (!weatherResponse.ok) {
            throw new Error("Unable to get weather details.");
        }

        const weatherData = await weatherResponse.json();

        displayWeather(location, weatherData.current);

    } catch (error) {
        message.textContent = error.message ||
            "Something went wrong. Please try again.";
    } finally {
        searchBtn.disabled = false;
        searchBtn.textContent = "Search";
    }
}

function displayWeather(location, weather) {
    document.getElementById("cityName").textContent =
        location.name + ", " + location.country;

    document.getElementById("temperature").textContent =
        Math.round(weather.temperature_2m) + "°C";

    document.getElementById("humidity").textContent =
        weather.relative_humidity_2m + "%";

    document.getElementById("wind").textContent =
        weather.wind_speed_10m + " km/h";

    document.getElementById("feelsLike").textContent =
        Math.round(weather.apparent_temperature) + "°C";

    const condition = getWeatherCondition(weather.weather_code);

    document.getElementById("condition").textContent =
        condition.text;

    document.getElementById("weatherIcon").textContent =
        condition.icon;

    weatherCard.style.display = "block";
}

function getWeatherCondition(code) {
    if (code === 0) {
        return { text: "Clear Sky", icon: "☀️" };
    }

    if (code === 1 || code === 2) {
        return { text: "Partly Cloudy", icon: "🌤️" };
    }

    if (code === 3) {
        return { text: "Cloudy", icon: "☁️" };
    }

    if (code === 45 || code === 48) {
        return { text: "Foggy", icon: "🌫️" };
    }

    if (code >= 51 && code <= 67) {
        return { text: "Drizzle / Rain", icon: "🌧️" };
    }

    if (code >= 71 && code <= 77) {
        return { text: "Snow", icon: "❄️" };
    }

    if (code >= 80 && code <= 82) {
        return { text: "Rain Showers", icon: "🌦️" };
    }

    if (code >= 95) {
        return { text: "Thunderstorm", icon: "⛈️" };
    }

    return { text: "Weather Updated", icon: "🌤️" };
}
