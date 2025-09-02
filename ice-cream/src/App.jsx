import React from 'react'
import Hero from './components/Hero/Hero.jsx'
import Services from './components/Services/Services.jsx'
import Navbar from './components/Navbar/Navbar.jsx'
import Buy from './components/Buy/Buy.jsx'
import AppBenner from './components/AppBenner/AppBenner.jsx'
import Footer from './components/Footer/Footer.jsx'

const App = () => {
  return (
    <div className='overflow-x-hidden'>
      <Hero />
      <Navbar />
      <Services />
      <Buy />
      <AppBenner />
      <Footer />
    </div>
  )
}

export default App