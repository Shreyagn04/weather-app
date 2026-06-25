const btn = document.querySelector("#searchButton");
const input = document.getElementById("cname");

async function getCoordinates(city) {
    const url = `https://nominatim.openstreetmap.org/search?city=${city}&format=json`;
    const response = await fetch(url);
    const data = await response.json();
    return data.length > 0 ? { lat: data[0].lat, lon: data[0].lon } : null;
}


    async function getWeather(city) {
    const coordinates = await getCoordinates(city);
    if (!coordinates) {
        alert("City not found!");
        return;
    }

    // Notice we ensure current_weather=true is there
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${coordinates.lat}&longitude=${coordinates.lon}&current_weather=true&hourly=relative_humidity_2m`;
    
    try {
        const response = await fetch(url);
        const data = await response.json();
        
        // Open-Meteo puts basic data in current_weather
        const cw = data.current_weather;

        // 1. Update Temperature
        document.querySelector(".displayTemp").textContent = `${Math.round(cw.temperature)}°C`;
        
        // 2. Update City Name
        document.querySelector(".cityName").textContent = city.toUpperCase();
        
        // 3. Update Wind Speed
        document.getElementById("windSpeed").textContent = `${Math.round(cw.windspeed)} km/h`;

        // 4. Update Humidity (Usually found in hourly[0] for this API)
        if(data.hourly && data.hourly.relative_humidity_2m) {
            document.getElementById("humidity").textContent = `${data.hourly.relative_humidity_2m[0]}%`;
        }

        // 5. Update Icon
        updateWeatherIcon(cw.weathercode);

    } catch (error) {
        console.error("Error fetching weather:", error);
    }
}

function updateWeatherIcon(weatherType) {
    const icon = document.getElementById("weatherIcon");
    // Your existing switch logic is great! Just ensure your image paths are correct.
    switch(weatherType) {
        case 0: case 1: icon.src = "images/clear.png"; break;
        case 2: case 3: icon.src = "images/clouds.png"; break;
        case 45: case 48: icon.src = "images/mist.png"; break;
        case 51: case 53: case 55: icon.src = "images/drizzle.png"; break;
        case 61: case 63: case 65: icon.src = "images/rain.png"; break;
        case 71: case 73: case 75: icon.src = "images/snow.png"; break;
        default: icon.src = "images/clear.png";
    }
}

btn.addEventListener("click", () => {
    console.log("Searching weather..."); // This should show up in your Console
    const city = input.value;
    if (city) {
        getWeather(city);
    } else {
        console.log("Input is empty");
    }
});


// Allow pressing "Enter" key to search
input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") btn.click();
});