// controllers/weatherController.js
import axios from "axios"

export const getWeather = async (req, res) => {
  try {
    const { city } = req.query

    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${process.env.WEATHER_API_KEY}&units=metric`
    )

    const data = response.data

    let advice = "Good for crops"

    if (data.main.humidity > 80) {
      advice = "High humidity: fungal risk"
    }

    if (data.wind.speed > 10) {
      advice = "Avoid spraying"
    }

    res.json({
      temp: data.main.temp,
      humidity: data.main.humidity,
      condition: data.weather[0].main,
      advice
    })

  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}