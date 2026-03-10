const form = document.getElementById('weatherForm');
const cityInput = document.getElementById('cityInput');
const weatherDataDiv = document.getElementById('weatherData');
const errorDiv = document.getElementById('error');

// ⛅ Sua API KEY aqui:
const API_KEY = '36cbd44c7482f73178977c837667bdd8'; 

// Converter Kelvin para Celsius
function kelvinToCelsius(kelvin) {
  return (kelvin - 273.15).toFixed(1);
}

// Exibir os dados do clima
function displayWeather(data) {
  const { name, main, weather } = data;
  weatherDataDiv.innerHTML = `
    <h2>${name}</h2>
    <p>Temperatura: ${kelvinToCelsius(main.temp)}°C</p>
    <p>Umidade: ${main.humidity}%</p>
    <p>Clima: ${weather[0].description}</p>
    <img src="https://openweathermap.org/img/wn/${weather[0].icon}@2x.png" alt="Ícone do clima" />
  `;
}

// Salvar no localStorage
function saveWeatherData(city, data) {
  localStorage.setItem(city.toLowerCase(), JSON.stringify(data));
}

// Verificar localStorage
function getStoredWeatherData(city) {
  const data = localStorage.getItem(city.toLowerCase());
  return data ? JSON.parse(data) : null;
}

// Obter os dados da API
async function getWeatherData(city) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}`;

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error('Cidade não encontrada');
    const data = await response.json();
    displayWeather(data);
    saveWeatherData(city, data);
    errorDiv.textContent = '';
  } catch (error) {
    errorDiv.textContent = error.message;
    weatherDataDiv.innerHTML = '';
  }
}

// Evento de envio do formulário
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const city = cityInput.value.trim();
  if (!city) return;

  const savedData = getStoredWeatherData(city);
  if (savedData) {
    displayWeather(savedData);
    console.log('Dados carregados do localStorage.');
  } else {
    getWeatherData(city);
  }

  cityInput.value = '';
});
