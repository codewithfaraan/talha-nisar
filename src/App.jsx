import React, { useState, useEffect } from 'react';
import LandingPage from './Components/LandingPage';
import Marquee from './Components/Marquee';
import Featured from './Components/Featured';
import Eyes from './Components/Eyes';
import About from './Components/About';
import Footer from './Components/Footer';
import ContactUs from './Components/ContactUs';
import LocomotiveScroll from 'locomotive-scroll';
import Loader from './Components/Loader';

function App() {
  const [loaderDone, setLoaderDone] = useState(false);

  useEffect(() => {
    if (!loaderDone) return;
    const scroll = new LocomotiveScroll();
    return () => scroll.destroy();
  }, [loaderDone]);

  return (
    <div className='select-none'>
      <Loader duration={2500} onComplete={() => setLoaderDone(true)} />
      <LandingPage />
      <Marquee />
      <Featured />
      <Eyes />
      <About />
      <ContactUs />
      <Footer />
    </div>
  );
}

export default App;
