import React, { useEffect } from 'react';
import Hero from '../components/Hero';
import Marquee from '../components/Marquee';
import ProductGrid from '../components/ProductGrid';
import FactoryTour from '../components/FactoryTour';

const Home = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main>
      <Hero />
      <Marquee />
      <ProductGrid />
      <FactoryTour />
    </main>
  );
};

export default Home;
