const apiKey = "7a17e3884c1b427c32a0f5702604ed64";

function getWeather() {
  const city = document.getElementById("cityInput").value;
  const result = document.getElementById("result");

  if (city === "") {
    result.innerText = "Please enter a city name";
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  fetch(url)
    .then(response => response.json())
    .then(data => {

      if (data.cod === "404") {
      
    result.innerText = "City not found";
        return;
      }
      
      const now = new Date();
  const dateTime = now.toLocaleString();

result.innerHTML = `
  <h3>${data.name}</h3>
  <p><strong>${dateTime}</strong></p>
  <p>Temperature: ${data.main.temp} °C</p>
  <p>Weather: ${data.weather[0].description}</p>
  <p>Humidity: ${data.main.humidity}%</p>
  <p>Wind Speed: ${data.wind.speed} m/s</p>
`;
 
  }) 
    .catch(() => {
      result.innerText = "Error fetching data";
    });
}
