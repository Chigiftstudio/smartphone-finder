import { useRef, useState } from 'react';

import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import BrandSection from '../components/BrandSection';
import CategorySection from '../components/CategorySection';
import FeaturedPhones from '../components/FeaturedPhones';
import AIRecommendation from '../components/AIRecommendation';

import './Home.css';

function Home() {
  const [showRecommendation, setShowRecommendation] = useState(false);
  const recommendationRef = useRef(null);

  const handleGetRecommendation = () => {
    setShowRecommendation(true);

    setTimeout(() => {
      recommendationRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }, 100);
  };

  return (
    <div className="home-page" id="home">

      {/* Navigation */}
      <Navbar />

      {/* Hero and Search */}
      <Hero />

      {/* Browse by Brand */}
      <BrandSection />

      {/* Browse by Category */}
      <CategorySection />

      {/* Featured Smartphones */}
      <FeaturedPhones />

      {/* AI Recommendation Banner */}
      <section className="home-recommendation-banner">
        <h2>Not Sure Which Phone to Choose?</h2>

        <p>
          Tell us your budget and what you need in a smartphone.
          Our recommendation system will help you find suitable options.
        </p>

        <button
          onClick={handleGetRecommendation}
          className="home-recommendation-btn"
        >
          Get AI Recommendations
        </button>
      </section>

      {/* AI Recommendation Form */}
      {showRecommendation && (
        <div ref={recommendationRef} id="ai-recommendation">
          <AIRecommendation />
        </div>
      )}

      {/* Footer */}
      <footer className="home-footer">
        <div className="footer-brand">
          <h3>CellSense AI Portal</h3>
          <p>
            Find, explore and compare smartphones with confidence.
          </p>
        </div>

        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#browse">Browse Phones</a>
          <a href="#compare">Compare Phones</a>
          <a href="#ai-recommendation">AI Assistant</a>
        </div>

        <p className="footer-copyright">
          © 2026 CellSense AI Portal. All rights reserved.
        </p>
      </footer>

    </div>
  );
}

export default Home;