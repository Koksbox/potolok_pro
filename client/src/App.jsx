import { useEffect, useState } from 'react';
import { fetchCeilings } from './api.js';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import CeilingTypes from './components/CeilingTypes.jsx';
import Process from './components/Process.jsx';
import Contact from './components/Contact.jsx';
import BusinessCard from './components/BusinessCard.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  const [ceilings, setCeilings] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchCeilings()
      .then(setCeilings)
      .catch((err) => setError(err.message));
  }, []);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <CeilingTypes items={ceilings} error={error} />
        <Process />
        <Contact />
        <BusinessCard />
      </main>
      <Footer />
    </>
  );
}
