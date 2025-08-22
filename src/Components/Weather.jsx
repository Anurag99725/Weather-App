// import {Link} from "react-router-dom"
import { useState, useEffect } from "react"
function Weather() {
    const [city, setCity] = useState("")
    const [Weather, setWeather] = useState(null)
    const [error, setError] = useState("")
    const weatherBackgrounds = {
        Clear: "/images/sunny.jpg",
        Clouds: "/images/cloudy.jpg",
        Rain: "/images/rainy.jpg",
        Snow: "/images/snow.jpg",
        Drizzle: "/images/drizzle.jpg",
        Thunderstorm: "/images/thunderstorm.jpg",
        Mist: "/images/mist.jpg",
        Smoke: "/images/mist.jpg",
        Haze: "/images/mist.jpg",
        Fog: "/images/mist.jpg"
    };
    useEffect(() => {
        navigator.geolocation.getCurrentPosition(
            async (position) => {
                const { latitude, longitude } = position.coords;
                try {
                    const response1 = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=435f14ed30300408798a0d234945ced9&units=metric`)
                    const info = await response1.json()
                    setWeather(info)
                    console.log(info)
                } catch (err) {
                    setError("Something went wrong!")
                }
            },
            (error) => {
                setError("Error getting Location ", error)
            }
        )
    }, [])
    const handleSearch = async () => {
        if (!city) {
            setError("Please enter a city name")
            return;
        }
        setError("");
        try {
            const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=435f14ed30300408798a0d234945ced9`)
            const weather = await response.json()
            if (weather.message == "city not found") {
                setError("City Not Found")
            } else {
                setWeather(weather)
            }
        } catch (err) {
            setError("Something went wrong!")
        }
    }
    const weatherType=Weather?.weather[0].main
    const backgroundImage=weatherBackgrounds[weatherType]

    return (
        <div className="d-flex flex-column align-items-center justify-content-center" style={{ minHeight: "100vh" , background: `url(${backgroundImage}) no-repeat center center / cover`}}>
            {/* Search Bar */}
            <div className="input-group mb-3" style={{ maxWidth: "400px" }}>
                <input
                    type="text"
                    className="form-control"
                    placeholder="Enter city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                />
                <button className="btn btn-primary" onClick={handleSearch}>
                    Search
                </button>
            </div>

            {/* Error Message */}
            {error && <div className="alert alert-danger w-100 text-center" style={{ maxWidth: "400px" }}>{error}</div>}

            {/* Weather Card */}
            {Weather && (
                <div className="card shadow text-center" style={{ width: "350px" }}>
                    <div className="card-body">
                        <h3 className="card-title">{Weather.name}, {Weather.sys?.country}</h3>
                        {Weather.main.temp < 200 && <p className="card-text">🌡 Temperature: {Weather.main.temp} °C</p>}
                        {Weather.main.temp > 200 && <p className="card-text">🌡 Temperature: {(Weather.main.temp - 273.15).toFixed(2)} °C</p>}
                        <p className="card-text">☁ {Weather.weather[0].description}</p>
                        <p className="card-text">💧 Humidity: {Weather.main.humidity}%</p>
                        <p className="card-text">🌬 Wind: {Weather.wind.speed} m/s</p>
                    </div>
                </div>
            )}
        </div>
    );
}
export default Weather
