const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const container = document.querySelector(".container");
const error = document.createElement("p");
const cityName = document.getElementById("cityName");
const temp = document.getElementById("temp");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const weatherIcon = document.getElementById("weatherIcon");
const sunrise = document.getElementById("sunrise");
const sunset = document.getElementById("sunset");

let data;
searchBtn.addEventListener("click", async () => {
  // Input validation
  const city = cityInput.value.trim();
  if (city === "") {
    error.textContent = "Please enter city";
    container.appendChild(error);
    return;
  }
  error.textContent = "";

  // console.log(city);
  const apiKey = "50f9b58ae7a54b44b4a82548263103";

  const URL = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`;
  const astroURL = `https://api.weatherapi.com/v1/astronomy.json?key=${apiKey}&q=${city}`;
  // console.log(URL);

  cityName.textContent = "Loading...";
  const response = await fetch(URL);
  const astroResponse = await fetch(astroURL);

  // Get data in json or js object format
  data = await response.json();
  const astroData = await astroResponse.json();
  // console.log(data.current);
  console.log(data);
  console.log(astroData);

  // Error Handling
  if (data.error) {
    error.textContent = data.error.message;
    container.appendChild(error);
    return;
  }
  error.textContent = "";

  sunrise.textContent = `🌅 Sunrise : ${astroData.astronomy.astro.sunrise}`;
  sunset.textContent = `🌇 Sunset : ${astroData.astronomy.astro.sunset}`;

  weatherIcon.src = `https:${data.current.condition.icon}`;
  cityName.textContent = `City :📍 ${data.location.name} ,${data.location.region} ,${data.location.country}`;
  temp.textContent = `Temperature : ${data.current.temp_c}`;
  humidity.textContent = `Humidity : ${data.current.humidity}`;
  wind.textContent = `Wind :${data.current.wind_kph}`;
});
