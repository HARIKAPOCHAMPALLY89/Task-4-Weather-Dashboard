const apiKey = "945ac2d7e865dc6678d0dbf644ad78b2";

async function getWeather() {
    const city = document.getElementById("city").value.trim();
    const result = document.getElementById("result");

    if (city === "") {
        result.innerHTML = "<p>Please enter a city name.</p>";
        return;
    }

    result.innerHTML = "<p>Loading weather data...</p>";

    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );

        if (!response.ok) {
            throw new Error("City not found.");
        }

        const data = await response.json();

        result.innerHTML = `
            <div class="weather-card">
                <h2>${data.name}, ${data.sys.country}</h2>
                <p><strong>🌡 Temperature:</strong> ${data.main.temp} °C</p>
                <p><strong>💧 Humidity:</strong> ${data.main.humidity}%</p>
                <p><strong>💨 Wind Speed:</strong> ${data.wind.speed} m/s</p>
                <p><strong>☁ Weather:</strong> ${data.weather[0].description}</p>
            </div>
        `;

    } catch (error) {
        result.innerHTML = `
            <p style="color:red;">
                Error: ${error.message}
            </p>
        `;
    }
}

document.getElementById("city").addEventListener("keypress", function(event){
    if(event.key === "Enter"){
        getWeather();
    }
});