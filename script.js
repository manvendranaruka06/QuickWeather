const apiKey = "4f0e0a80123b47c2ae6162941262403";

async function getWeather() {
  const city = document.getElementById("cityInput").value;
  const weatherBox = document.getElementById("weatherBox");
  const errorMsg = document.getElementById("errorMsg");

  if (!city) {
    errorMsg.textContent = "Please enter a city name";
    weatherBox.classList.add("hidden");
    return;
  }

  try {
    const url = `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=yes`;

    const response = await fetch(url);
    const data = await response.json();

    if (data.error) {
      throw new Error(data.error.message);
    }

    document.getElementById("cityName").textContent =
      `${data.location.name}, ${data.location.country}`;

    document.getElementById("temp").textContent =
      `🌡 Temperature: ${data.current.temp_c}°C`;

    document.getElementById("condition").textContent =
      `☁ Condition: ${data.current.condition.text}`;

    document.getElementById("humidity").textContent =
      `💧 Humidity: ${data.current.humidity}%`;

    weatherBox.classList.remove("hidden");
    errorMsg.textContent = "";

  } catch (error) {
    errorMsg.textContent = "Error fetching data";
    weatherBox.classList.add("hidden");
  }
}