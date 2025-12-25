import React from 'react'

import Hero from "../components/Hero";
import Services from "../components/Services";
import About from "../components/About";
import Contact from "../components/Contact";
import Testimonial from '../components/Testimonial';
import ServicePricing from '../components/ServicePricing';
import ListServices from '../components/ListServices';
import TechnologiesUsed from '../components/TechnologiesUsed';
import Developers from '../components/Developers';

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <TechnologiesUsed/>
      <About />
      <Developers/>
      <Testimonial/>
      {/* <ListServices/> */}
      {/* <ServicePricing/> */}
      <Contact />
    </>
  );
}
