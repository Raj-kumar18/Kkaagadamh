import React from 'react';
import HeroSection from '../components/sections/HeroSection';
import MetricsBand from '../components/sections/MetricsBand';
import ProductShowcase from '../components/sections/ProductShowcase';
import BulkCalculator from '../components/sections/BulkCalculator';
import VideoSection from '../components/sections/VideoSection';

const HomePage = () => {
  return (
    <main>
      <HeroSection />
      <MetricsBand />
      <ProductShowcase />
      <BulkCalculator />
      <VideoSection />
    </main>
  );
};

export default HomePage;
