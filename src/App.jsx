import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import OurStory from './components/OurStory';
import SignatureSpecials from './components/SignatureSpecials';
import MenuSection from './components/MenuSection';
import CafeExperience from './components/CafeExperience';
import ReviewsSection from './components/ReviewsSection';
import GallerySection from './components/GallerySection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

function CafePage({ initialSection }) {
  const { hash } = useLocation();

  useEffect(() => {
    const targetId = (hash ? hash.slice(1) : initialSection) || '';
    if (!targetId) return;
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, [hash, initialSection]);

  return (
    <div className="site-shell">
      <Navbar />
      <main>
        <Hero />
        <OurStory />
        <SignatureSpecials />
        <MenuSection />
        <CafeExperience />
        <ReviewsSection />
        <GallerySection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<CafePage />} />
      <Route path="/menu" element={<CafePage initialSection="menu" />} />
      <Route path="/specials" element={<CafePage initialSection="specials" />} />
      <Route path="/contact" element={<CafePage initialSection="contact" />} />
      <Route path="*" element={<CafePage />} />
    </Routes>
  );
}
