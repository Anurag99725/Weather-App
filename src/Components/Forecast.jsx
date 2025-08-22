import { useState, useEffect } from "react";
import ScratchCard from "./ScratchCard";
function Forecast() {
    const [city, setCity] = useState("")
    const [Weather, setWeather] = useState(null)
    const [error, setError] = useState("")
    const [Obj, setObj] = useState({});
    const [modal, setModal] = useState(false)
    const [selectedData, setSelectedData] = useState({});
    const [selectedDate, setSelectedDate] = useState("")
    useEffect(() => {
        navigator.geolocation.getCurrentPosition(
            async (position) => {
                const { latitude, longitude } = position.coords
                try {
                    const response1 = await fetch(`https://api.openweathermap.org/data/2.5/forecast?lat=${latitude}&lon=${longitude}&appid=435f14ed30300408798a0d234945ced9`)
                    const currForecast = await response1.json()
                    setWeather(currForecast)
                } catch (err) {
                    setError("Something went wrong")
                }
            }
        )
    }, [])
    useEffect(() => {
        const myObj = {}
        let currDate = Weather?.list[0].dt_txt.slice(0, 10)
        let currWeather = Weather?.list[0].weather[0].main
        let Temperature = Weather?.list[0].main.temp
        let currTime = Weather?.list[0].dt_txt.slice(11,)
        myObj[currDate] = {}
        myObj[currDate][0] = { currTime, currWeather, Temperature }
        let i = 0
        for (const x of Weather?.list ?? []) {
            let weat = x.weather[0].main
            let time = x.dt_txt.slice(11,)
            let temp = x.main.temp
            if (x.dt_txt.slice(0, 10) != currDate) {
                currDate = x.dt_txt.slice(0, 10)
                myObj[x.dt_txt.slice(0, 10)] = {}
                myObj[x.dt_txt.slice(0, 10)][0] = { time, weat, temp }
                i = 1
            } else {
                myObj[x.dt_txt.slice(0, 10)][i] = { time, weat, temp }
                i += 1
            }
        }
        setObj(myObj)
    }, [Weather])
    const handleSearch = async () => {
        if (!city) {
            setError("Please enter a city name!")
            return
        }
        try {
            const response = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=435f14ed30300408798a0d234945ced9`)
            const forecast = await response.json()
            if (forecast.message == "city not found") {
                setError("City Not Found")
            } else {
                setWeather(forecast)
            }
        } catch (err) {
            setError("Something went wrong!")
        }
    }
    const handleViewMore = (date) => {
        setSelectedData(Obj[date])
        setSelectedDate(date)
        setModal(true)
    }
    console.log(Weather?.city.name)
    return (
        <div className="container mt-4">
            {/* 🔹 Search Box */}
            <div className="row mb-4">
                <div className="col-md-6 mx-auto">
                    <div className="input-group">
                        <input
                            type="text"
                            className="form-control"
                            value={city}
                            placeholder="Enter city name..."
                            onChange={(e) => setCity(e.target.value)}
                        />
                        <button
                            className="btn btn-primary"
                            onClick={handleSearch}
                        >
                            Search
                        </button>
                    </div>
                </div>
            </div>
            {error && <div className="alert alert-danger w-100 text-center" style={{ maxWidth: "400px", margin: "0px auto" }}>{error}</div>}

            {Weather ?.city.name && (
                <h3 className="text-center mb-4">
                    📍 Current City: <span className="text-primary">{Weather?.city.name}</span>
                </h3>
            )}

            {/* 🔹 Weather Cards */}
            <div className="d-flex align-content-center justify-content-center flex-wrap column-gap-3" style={{ rowGap: "30px" }}>
                {Object.keys(Obj).map((date, index) => {
                    const firstEntry = Obj[date][0];
                    return (
                        <div className="col-md-4" key={index}>
                            <ScratchCard
                                Date={date}
                                Weather={firstEntry.weat}
                                Temp={firstEntry.temp}
                                Time={firstEntry.time}
                                onViewMore={() => handleViewMore(date)}
                            />
                        </div>
                    );
                })}

                {/* 🔹 Modal */}
                {modal && (
                    <div
                        className="modal fade show"
                        style={{ display: "block", background: "rgba(0,0,0,0.5)" }}
                    >
                        <div className="modal-dialog modal-dialog-centered">
                            <div className="modal-content">
                                <div className="modal-header">
                                    <h5 className="modal-title">{selectedDate}</h5>
                                    <button
                                        type="button"
                                        className="btn-close"
                                        onClick={() => setModal(false)}
                                    ></button>
                                </div>
                                <div className="modal-body text-center">
                                    <ul className="list-group">
                                        {selectedData &&
                                            Object.values(selectedData).map((entry, index) => (
                                                <li
                                                    key={index}
                                                    className="list-group-item d-flex justify-content-between align-items-center"
                                                >
                                                    <span>🕒 {entry.time}</span>
                                                    <span>{entry.weat}</span>
                                                    <span>🌡 {Math.round(entry.temp - 273.15)}°C</span>
                                                </li>
                                            ))}
                                    </ul>
                                </div>
                                <div className="modal-footer">
                                    <button
                                        type="button"
                                        className="btn btn-secondary"
                                        onClick={() => setModal(false)}
                                    >
                                        Close
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
export default Forecast