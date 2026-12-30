import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Pricing from './components/Pricing';
import PageTransition from './components/PageTransition';
import Floating from './components/Floating';
import { BookingDialog } from './components/Booking';
import { Marquee, Visit } from './components/Extras';

function App() {
  const [hash, setHash] = useState(window.location.hash);
  const onPricing = hash === '#/pricing';

  useEffect(() => {
    const change = () => setHash(window.location.hash);
    window.addEventListener('hashchange', change);
    return () => window.removeEventListener('hashchange', change);
  }, []);

  useEffect(() => {
    if (onPricing) window.scrollTo(0, 0);
    else if (hash.length > 1) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [onPricing]);

  useEffect(() => {
    const seen = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); }
    }), { threshold: 0.12 });
    document.querySelectorAll('[data-reveal]').forEach((el) => seen.observe(el));
    return () => seen.disconnect();
  }, [onPricing]);

  return (
    <div className="min-h-screen overflow-x-clip">
      <Navbar />
      {onPricing ? <Pricing /> : (
        <><Marquee /><Hero /><About /><Services /><Visit /><Testimonials /><Gallery /><Contact /></>
      )}
      <div className="pb-20 bg-navy-deep"><Footer /></div>
      <Floating />
      <BookingDialog />
      <PageTransition />
    </div>
  );
}

export default App;
