import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import SubscriptionPlans from './components/SubscriptionPlans';
import SinglePurchase from './components/SinglePurchase';
import AboutUs from './components/AboutUs';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white font-poppins">
      <Header />
      <Hero />
      <SubscriptionPlans />
      <SinglePurchase />
      <AboutUs />
      <Footer />
    </div>
  );
}

export default App;