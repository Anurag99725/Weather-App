import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Navbar from "./Components/Navbar"
import Forecast from "./Components/Forecast";
import Weather from "./Components/Weather";
import { useState } from 'react'

import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Router>
        <Navbar />
        <Routes>
          {/* <Route path="/" element={<Home />} /> */}
          <Route path="/" element={<Weather />} />
          <Route path="/forecast" element={<Forecast />} />
        </Routes>
      </Router>
    </>
  )
}

export default App
