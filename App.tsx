import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProblemStatement from './components/ProblemStatement';
import AdInnovationHub from './components/AdInnovationHub';
import Roadmap from './components/Roadmap';
import MerchantHub from './components/MerchantHub';
import FutureVision from './components/FutureVision';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <Navbar />
      <Hero />
      <ProblemStatement />
      <AdInnovationHub />
      <Roadmap />
      <MerchantHub />
      <FutureVision />
      <Footer />
    </div>
  );
}

export default App;