const btn = document.querySelector(".sear");
const inp = document.querySelector("input");
const container = document.querySelector(".weather");

async function addNewWeather() {
  container.innerHTML = "";

  const searchText = inp.value.trim();
  if (!searchText) {
    alert("Please enter a city/country");
    return;
  }

  const res = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${searchText}`,
  );
  const data = await res.json();

  if (!data.results || data.results.length === 0) {
    container.innerHTML = "Location not found";
    return;
  }

  const { latitude, longitude, name, country } = data.results[0];

  const response = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`,
  );
  const weatherData = await response.json();
  const current = weatherData.current_weather;

  const card = document.createElement("div");
  card.innerHTML = `
    <div class="berlin">
      <div class="soz">
        <strong>${name}, ${country}</strong>
        <p>${new Date().toDateString()}</p>
      </div>
      <div class="gradus">
        <img src="assets/images/icon-fog.webp" width="100px" />
        <h2 style="font-size: 44px;">${current.temperature}°C</h2>
      </div>
    </div>
  `;

  container.appendChild(card);
}
btn.addEventListener("click", addNewWeather);
