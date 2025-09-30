const apiKey = "ae61a109929330d3565ad0bccbf0791b"; // your API key

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");

const loading = document.getElementById("loading");
const currentWeather = document.getElementById("currentWeather");
const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const weatherIcon = document.getElementById("weatherIcon");

const forecastDiv = document.getElementById("forecast");
const forecastCards = document.getElementById("forecastCards");

// Search button click
searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();
    if (!city) {
        alert("Please enter a city name");
        return;
    }
    getWeather(city);
});

// Enter key support
cityInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") searchBtn.click();
});

// Fetch weather data
async function getWeather(city) {
    try {
        loading.classList.remove("hidden");
        currentWeather.classList.add("hidden");
        forecastDiv.classList.add("hidden");

        // Current weather
        const resCurrent = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );
        if (!resCurrent.ok) throw new Error("City not found");
        const dataCurrent = await resCurrent.json();

        cityName.textContent = `${dataCurrent.name}, ${dataCurrent.sys.country}`;
        temperature.textContent = `Temperature: ${dataCurrent.main.temp} °C`;
        description.textContent = `Weather: ${dataCurrent.weather[0].description}`;
        weatherIcon.src = `https://openweathermap.org/img/wn/${dataCurrent.weather[0].icon}@2x.png`;
        currentWeather.classList.remove("hidden");

        // 3-day forecast
        const resForecast = await fetch(
            `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`
        );
        const dataForecast = await resForecast.json();

        forecastCards.innerHTML = "";
        for (let i = 0; i < 24; i += 8) {
            const dayData = dataForecast.list[i];
            const card = document.createElement("div");
            card.className = "forecast-card";
            const date = new Date(dayData.dt * 1000).toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' });
            card.innerHTML = `
                <h4>${date}</h4>
                <img src="https://openweathermap.org/img/wn/${dayData.weather[0].icon}@2x.png" alt="icon" width="50">
                <p>${dayData.main.temp} °C</p>
                <p>${dayData.weather[0].description}</p>
            `;
            forecastCards.appendChild(card);
        }
        forecastDiv.classList.remove("hidden");

    } catch (error) {
        alert(error.message);
        currentWeather.classList.add("hidden");
        forecastDiv.classList.add("hidden");
    } finally {
        loading.classList.add("hidden");
    }
}
