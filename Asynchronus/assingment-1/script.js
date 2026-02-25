async function getWeather(city, lat, lon) {
    const display = document.getElementById("weather-text");
    
    try {
        display.innerText = `Fetching data for ${city}...`;

        // Modern API fetch call
        const response = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`
        );

        if (!response.ok) throw new Error("Network issue");

        const data = await response.json();
        const temp = data.current_weather.temperature;
        const wind = data.current_weather.windspeed;

        // UI Update using Template Literals
        display.innerHTML = `
            <strong>City:</strong> ${city}<br>
            <strong>Temperature:</strong> ${temp}°C<br>
            <strong>Wind Speed:</strong> ${wind} km/h
        `;

    } catch (error) {
        display.innerText = "Error: System could not reach the server.";
        console.error("Fetch Error:", error);
    }
}