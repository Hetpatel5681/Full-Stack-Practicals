const weatherData = {
    Ahmedabad: 40,
    Mumbai: 32,
    Delhi: 38,
    Bengaluru: 30,
    Chennai: 35
};

document.getElementById("getWeatherBtn").addEventListener("click", () => {
    const city = document.getElementById("cityInput").value.trim();
    const result = document.getElementById("result");

    if (weatherData[city]) {
        result.textContent = `The weather in ${city} is ${weatherData[city]}°C`;
        result.style.color = "black";
    } else {
        result.textContent = `Sorry, weather data for "${city}" is not available.`;
        result.style.color = "darkred";
    }
});
