import { useEffect } from 'react';

import AOS from 'aos';
import 'aos/dist/aos.css';

import Header from '../components/header/Header';
import Hero from '../components/hero/Hero';
import Arrivals from '../components/arrivals/Arrivals';
import Collections from '../components/collections/Collections';
import OurStory from '../components/ourstory/OurStory';
import Featured from '../components/featured/Featured';
import CusReview from '../components/customerreview/CusReview';
import Footer from '../components/footer/Footer';
import BackToTop from '../components/backtotop/BackToTop';
import CustomCursor from '../components/customcurser/CustomCursor';
import Preloader from '../components/preloader/Preloader';
import Contact from '../components/contact/Contact';
 

import './App.css'

function App() {

  useEffect(() => {
  AOS.init({
    startEvent: 'nadifPreloaderFinished',
    duration: 1000,
    easing: 'ease-out-cubic',
    once: true,
    offset: 80,
  });
}, []);

  return(
    <>
    <CustomCursor/>
    <Preloader/>
      <Header/>
      <Hero/>
      <Arrivals/>
      <Collections/>
      <OurStory/>
      <Featured/>
      <Contact/>
      <CusReview/>
      <Footer/>
      <BackToTop/>
    </>
  )
}

export default App;
