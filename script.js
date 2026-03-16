const searchButton = document.getElementById("searchButton");
const cityInput = document.getElementById("cityInput");
const weatherResult = document.getElementById("weatherResult");

searchButton.addEventListener("click", async () => {
  const city = cityInput.value.trim();

  if (city === "") {
    weatherResult.innerHTML = "<p>都市名を入力してください。</p>";
    return;
  }

  const apiKey = "0a50a30fb8bf58c3b6a02bd1cb297837";
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=ja`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.cod !== 200) {
      weatherResult.innerHTML = "<p>都市が見つかりませんでした。</p>";
      return;
    }

    weatherResult.innerHTML = `
      <h2>${data.name}</h2>
      <p>天気：${data.weather[0].description}</p>
      <p>気温：${data.main.temp}℃</p>
      <p>湿度：${data.main.humidity}%</p>
    `;
  } catch (error) {
    weatherResult.innerHTML = "<p>エラーが発生しました。</p>";
  }
});