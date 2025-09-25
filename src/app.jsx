import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import WhyChooseUs from './components/WhyChooseUs' // Fixed import
import ImpactNumbers from './components/ImpactNumbers'
import HowItWorks from './components/HowItWorks' // Fixed import to match actual filename
import Services from './components/Services'
import MobileApp from './components/MobileApp' // Fixed import
import Testimonials from './components/Testimonials' // Fixed import
import FoundersTeam from './components/FoundersTeam' // Fixed import
import Newsletter from './components/Newsletter'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <WhyChooseUs /> {/* Fixed component name */}
      <ImpactNumbers />
      <HowItWorks /> {/* Fixed component name */}
      <Services />
      <MobileApp /> {/* Fixed component name */}
      <Testimonials /> {/* Fixed component name */}
      <FoundersTeam /> {/* Fixed component name */}
      <Newsletter />
      <Footer />
    </div>
  )
}



export default App