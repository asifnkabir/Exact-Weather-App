const input = document.getElementById("cityInput");
const btn = document.getElementById("btn");
const output = document.getElementById("output");

btn.addEventListener("click", function () {
  const city = input.value.trim();

  if (!city) {
    output.textContent = "Please type a city.";
    return;
  }

  fetch("https://geocoding-api.open-meteo.com/v1/search?name=" + city)
    .then(function (res) {
      return res.json();
    })
    .then(function (data) {
      if (!data.results || data.results.length === 0) {
        output.textContent = "City not found!";
        return;
      }

      const latitude = data.results[0].latitude;
      const longitude = data.results[0].longitude;

      return fetch(
        "https://api.open-meteo.com/v1/forecast?latitude=" +
          latitude +
          "&longitude=" +
          longitude +
          "&current_weather=true"
      );
    })
    .then(function (weatherRes) {
      if (!weatherRes) return;
      return weatherRes.json();
    })
    .then(function (weatherData) {
      if (!weatherData) return;

      const temp = weatherData.current_weather.temperature;

      output.textContent = "Temperature: " + temp + "°C";
    })
    .catch(function () {
      output.textContent = "Something went wrong!";
    });
});
