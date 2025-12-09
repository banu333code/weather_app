
const apikey = "1726979ba07a68cf19abdd01bdb11238";
const apiurl =
  "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weathericon = document.querySelector(".weather-icon");

async function checkweather(city) {
  document.querySelector(".search input").value = "";
  try {
    const response = await fetch(apiurl + city + `&appid=${apikey}`);
    var data = await response.json();
    if (response.status == 404) {
      document.querySelector(".error").style.display = "block";
      document.querySelector(".weather").style.display = "none";
    } else {
      document.querySelector(".city").innerHTML = data.name;
      document.querySelector(".temp").innerHTML =
        Math.round(data.main.temp) + "°C";
      document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
      document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";

      if (data.weather[0].main == "Clouds") {
        weathericon.src = "images/clouds.png";
      } else if (data.weather[0].main == "Clear") {
        weathericon.src = "images/clear.png";
      } else if (data.weather[0].main == "Rain") {
        weathericon.src = "images/rain.png";
      } else if (data.weather[0].main == "Drizzle") {
        weathericon.src = "images/drizzle.png";
      } else if (data.weather[0].main == "Mist") {
        weathericon.src = "images/mist.png";
      }

      document.querySelector(".weather").style.display = "block";
      document.querySelector(".error").style.display = "none";
    }
  } catch (e) {
    console.log(e + "error while fetching data");
  }
}

searchBtn.addEventListener("click", () => {
  checkweather(searchBox.value);
});
searchBox.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    checkweather(searchBox.value);
  }
});