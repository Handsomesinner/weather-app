const API_KEY = '1652c500cc39bb74f47e29db779809e7'

const cityInput = document.querySelector('#cityInput')
const searchBtn = document.querySelector('#searchBtn')
const result = document.querySelector('#result')
const error = document.querySelector('#error')

async function getWeather() {
  const city = cityInput.value.trim()
  if (city === '') return

  error.textContent = ''
  result.innerHTML = '<p>Loading...</p>'

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
    )

    if (!response.ok) throw new Error('City not found')

    const data = await response.json()
console.log(data)
    result.innerHTML = `
      <h2>${data.name}, ${data.sys.country}</h2>
      <h2>${Math.round(data.main.temp)}°C</h2>
      <p>${data.weather[0].description}</p>
      <p>Humidity: ${data.main.humidity}%</p>
       <p>Wind: ${data.wind.speed} m/s</p>
    `
  } catch (err) {
    result.innerHTML = ''
    error.textContent = err.message
  }
}

searchBtn.addEventListener('click', getWeather)
cityInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') getWeather()
})