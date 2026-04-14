import { Route, Routes, useLocation } from 'react-router-dom'
import Home from "@/pages/Home"
import TravelModes from "@/pages/Travel-modes"
import FareEstimator from "@/pages//Fare-estimiator"
import { Navbar } from './components/navbar'
import { Footer } from './components/footer'
import { useEffect } from 'react'

function App() {
const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [pathname]);
  return (
    <>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/travel-modes" element={<TravelModes />} />
        <Route path="/fare-estimator" element={<FareEstimator />} />
      </Routes>
      <Footer/>

    </>
  )
}

export default App
