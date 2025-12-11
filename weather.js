const apiKey = "2736a9b15a357a8cb3d017377004b25d";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
// either by id or by class -- both work now
const weatherIcon = document.querySelector("#weatherIcon"); // or ".weathericon"

async function checkWeather(city) {
  if (!city) return;

  try {
    const response = await fetch(apiUrl + encodeURIComponent(city) + `&appid=${apiKey}`);
    if (!response.ok) {
      // handle 404 (city not found) or other errors
      const err = await response.json();
      console.error("API error:", err);
      alert("City not found. Please check spelling.");
      return;
    }

    const data = await response.json();
    console.log(data);

    document.querySelector(".city").textContent = data.name;
    document.querySelector(".temp").textContent = Math.round(data.main.temp) + "°C";
    document.querySelector(".Humidity").textContent = data.main.humidity + "%";
    
    const windMs = (data.wind && data.wind.speed) || 0;
    const windKmh = (windMs * 3.6);
    document.querySelector(".Wind-Speed").textContent = Math.round(windKmh) + " km/h";

    // Normalize weather main to lowercase for more robust checks
    const main = (data.weather[0].main || "").toLowerCase();

    if (main.includes("cloud")) {
      weatherIcon.src = "cloudy-icon.jpg";
      weatherIcon.alt = "Cloudy";
    } else if (main.includes("clear")) {
      weatherIcon.src = "sunny-icon.png";
      weatherIcon.alt = "Clear / Sunny";
    } else if (main.includes("rain") || main.includes("drizzle")) {
      weatherIcon.src = "rainy-icon.png";
      weatherIcon.alt = "Rain";
    } else if (main.includes("mist") || main.includes("fog") || main.includes("haze")) {
      weatherIcon.src = "mist-icon.png"; 
      weatherIcon.alt = "Mist/Fog";
    } else if (main.includes("snow")) {
      weatherIcon.src = "snow-icon.png";
      weatherIcon.alt = "Snow";
    } else if (main.includes("thunder")) {
      weatherIcon.src = "thunder-icon.png";
      weatherIcon.alt = "Thunderstorm";
    } else {
      // fallback
      weatherIcon.src = "weather-icon.png";
      weatherIcon.alt = data.weather[0].description || "Weather";
    }

  } catch (err) {
    console.error("Fetch error:", err);
    alert("Unable to fetch weather. Check connection.");
  }
}

searchBtn.addEventListener("click", () => {
  checkWeather(searchBox.value.trim());
});

// Optional: allow Enter key
searchBox.addEventListener("keydown", (e) => {
  if (e.key === "Enter") checkWeather(searchBox.value.trim());
});
