import { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from "@/pages/Home.jsx"

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/travel-modes" element={<TravelModes />} />
        <Route path="/fare-estimator" element={<FareEstimator />} />
      </Routes>
    </>
  )
}

export default App
