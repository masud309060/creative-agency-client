import React from 'react';
import './SampleWork.css';
import SlickCarousel from './SlickCarousel';

const SampleWork = () => {
  return (
    <section id="ourPortfolio" className="slide-container">
      <h2 className="text-white text-center mb-5 h3">
        Here are some of <span style={{ color: '#7AB259' }}>our works</span>
      </h2>
      <SlickCarousel />
    </section>
  );
};

export default SampleWork;
