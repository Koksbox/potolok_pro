import { useEffect, useState } from 'react';
import { fetchCeilings } from './api.js';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import CeilingTypes from './components/CeilingTypes.jsx';
import Geography from './components/Geography.jsx';
import Process from './components/Process.jsx';
import Contact from './components/Contact.jsx';
import BusinessCard from './components/BusinessCard.jsx';
import Footer from './components/Footer.jsx';
import Privacy from './components/Privacy.jsx';
import { currentPage } from './paths.js';

function isPrivacyPage() {
  return currentPage() === '/privacy';
}

export default function App() {
  const [ceilings, setCeilings] = useState([]);
  const [error, setError] = useState('');
  const privacyPage = isPrivacyPage();

  useEffect(() => {
    if (privacyPage) {
      document.title = 'Политика обработки персональных данных — Потолок про';
      return;
    }

    fetchCeilings()
      .then(setCeilings)
      .catch((err) => setError(err.message));
  }, [privacyPage]);

  if (privacyPage) {
    return (
      <>
        <Header inner />
        <Privacy />
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <CeilingTypes items={ceilings} error={error} />
        <Geography />
        <Process />
        <Contact />
        <BusinessCard />
      </main>
      <Footer />
    </>
  );
}
