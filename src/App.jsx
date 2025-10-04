import { Routes, Route } from 'react-router'
import './App.css'
import Navbar from './Navbar/Navbar'
import Home from './Home/Home'
import About from './About/About'
import Service from './Service/Service'
import Contact from './Contact/Contact'
import WebDevelopment from './Service/OurServices/WebDevelopment'
import AppDevelopment from './Service/OurServices/AppDevlopment'
import DigitalMarketing from './Service/OurServices/DigitalMarketing'
import SoftwareDevelopment from './Service/OurServices/SoftwareDevelopemt'
import PageNotFound from './PageNotFound/PageNotFound'

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} Home />
        <Route path="/about" element={<About />} About />

        <Route path="/services" element={<Service />}> Service
          <Route path="website-development" element={<WebDevelopment />} />
          <Route path="app-development" element={<AppDevelopment />} />
          <Route path="software-development" element={<SoftwareDevelopment />} />
          <Route path="digital-marketing" element={<DigitalMarketing />} />
        </Route>

        <Route path="/contact" element={<Contact />} Contact />
        <Route path="/*" element={<PageNotFound />} />
      </Routes>
    </>
  )
}

export default App
