import React from 'react';
import LandingPage from './Components/LandingPage';
import Marquee from './Components/Marquee';
import Featured from './Components/Featured';
import Eyes from './Components/Eyes';
import About from './Components/About';
import Footer from './Components/Footer';
import ContactUs from './Components/ContactUs';
import LocomotiveScroll from 'locomotive-scroll';


function App() {

  const scroll = new LocomotiveScroll();

  return (
    <div className='select-none'>
      <LandingPage />
      <Marquee />
      <Featured />
      <Eyes />
      <About />
      <ContactUs />
      <Footer />
    </div>
  )
}

export default App;