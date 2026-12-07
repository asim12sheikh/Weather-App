import React, { useEffect, useState } from 'react'
import clouds from "./assets/thunder.png"
import rainy from "./assets/rain_with_cloud.png"
import haze from "./assets/Tornado.png"
import sunny from "./assets/sunny.png"
import snowy from "./assets/snowy.png"

const App = () => {

  const [city,setCity] = useState("Delhi")
  const [weatherData,setWeatherData] = useState(null)
  const [error,setError] = useState("")

  const currentDate = new Date()
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ]

  const month = months[currentDate.getMonth()]
  const day = currentDate.getDate()
  const year = currentDate.getFullYear()
  
  const formattedDate = `${month} ${day}, ${year}`

  const API_KEY = "03ab9e91454c64a2c62de43d1428f18d";


  const fetchWeatherApi = async () => {
    try {
      const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`)

      const data = await response.json()
      if (!response.ok) {
        setError("Enter a valid city")
        return;
      }
      setWeatherData(data)
      setError("")
    } catch (error) {
      console.error(error)
      setError("Something went wrong.Try again")
    }
  }

  useEffect(()=>{
    fetchWeatherApi()
  },[])

  const handleWeatherData = (e) => {
    setCity(e.target.value)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    fetchWeatherApi()
  }

  const getWeatherIcon = (main) => {
    switch(main) {
      case "Clouds":
        return clouds;
      case "Rain":
        return rainy;
      case "Mist":
        return haze;
        case "Haze":
        return sunny;
        case "Snow":
        return snowy
        default:
        return null
    }
  }

  return (
    <div className='min-h-screen bg-[#79C9A5] flex flex-col items-center font-bold'>
      <h2 className='text-white pt-4 text-5xl'>Weather App</h2>
      <div className='w-[320px] min-h-120 mt-10 bg-emerald-900 text-white shadow-lg p-5 rounded-xl'>
      {weatherData && (
        <>
         <h2 className='text-center text-3xl'>{formattedDate}</h2>
      <div className='items-center flex flex-col'>
        <h2 className='text-center pt-4 text-2xl pb-6'>{weatherData.name}</h2>
       <img src={getWeatherIcon(weatherData.weather[0].main)} width="160px" />
        <h2 className='mt-2 text-2xl'>{weatherData.main.temp}°C</h2>
        <h2 className='pt-1 text-2xl'>{weatherData.weather[0].main}</h2>
        <form onSubmit={handleSubmit} className='pt-4 flex w-full items-center gap-1' action="">
        <input className=' font-sans bg-white text-black flex-1 min-w-0 rounded-lg px-3 py-3' type="text" placeholder='enter city' onChange={handleWeatherData} />
        <button className='rounded-lg text-emerald-600 bg-white px-5 py-3 shrink-0' type='submit'>get</button>
        </form>
        {error && (
          <p className='text-red-300 text-center mt-1'>{error}</p>
        )}
      </div>
        </>
      )}
      </div>
    </div>
  )
}

export default App
