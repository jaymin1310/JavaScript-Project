const apiKey = "&appid=bd3033352728417fffe29bc568b4ae79&units=metric";
const URL = `https://api.openweathermap.org/data/2.5/weather?q=`;

const cityQuery = document.querySelector("#cityInput");
const searchBtn = document.querySelector("#searchBtn");
const loading = document.querySelector(".loading");
const weatherBox = document.querySelector(".weather-box");

const temp = document.querySelector("#temp-value");
const desc = document.querySelector("#desc-value");
const weaIcon = document.querySelector("#weather-icon");
const humVal = document.querySelector("#humidity-value");
const windVal = document.querySelector("#wind-value");
const cityN = document.querySelector("#city-name");
displayWeather = (data) => {
  loading.style.display = "none";
  const temperature = data.main.temp;
  const description = data.weather[0].description;
  const humidity = data.main.humidity;
  const windSpeed = data.wind.speed;
  const cityName = data.name;

  weatherBox.style.display = "block";
  notFound.style.display = "none";

  temp.innerText = temperature;
  desc.innerText = description;
  weaIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
  humVal.innerText = humidity;
  windVal.innerText = windSpeed;
  cityN.innerText = cityName;
  // console.log(`City: ${cityName}`);
  // console.log(`Temperature: ${temperature}°C`);
  // console.log(`Description: ${description}`);
  // console.log(`Humidity: ${humidity}%`);
  // console.log(`Wind Speed: ${windSpeed} km/h`);
};

const notFound = document.querySelector(".not-found");
async function getWeatherData(city) {
  loading.style.display = "block";
  weatherBox.style.display = "none";
  try {
    const response = await fetch(`${URL}${city}${apiKey}`);
    if (!response.ok) {
      throw new Error("City not found or Other Api Error");
    }
    const data = await response.json();
    displayWeather(data);
  } catch (error) {
    loading.style.display = "none";
    weatherBox.style.display = "none";
    notFound.style.display = "block";
  }
}
function submitCity() {
  let city = cityQuery.value.trim();
  if (city) {
    getWeatherData(city);
  } else {
    notFound.style.display = "none";
    weatherBox.style.display = "none";
  }
  cityQuery.value = "";
}
cityQuery.addEventListener("keyup", (e) => {
  if (e.key === "Enter") {
    submitCity();
  }
});
searchBtn.addEventListener("click", submitKey);
