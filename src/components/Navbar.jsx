import { Menu, X, Calendar } from 'lucide-react';
import { useState, useEffect } from 'react';
import logoImg from '../assets/logo.jpeg';
import { openBooking } from '../clinic';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Prices', href: '#/pricing' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = () => setIsOpen(false);

  return (
    <nav className={`sticky top-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-white/95 backdrop-blur-md shadow-card' : 'bg-white/80 backdrop-blur-sm border-b border-navy/10'
    }`}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-3 flex justify-between items-center">
        
        {/* Logo */}
        <a href="#home" onClick={() => handleNavClick('#home')} className="flex items-center gap-3 group">
          <img
            src={logoImg}
            alt="Elegant Dental Care Logo"
            className="w-14 h-14 rounded-full object-cover ring-2 ring-navy/15 group-hover:ring-leaf transition"
          />
          <div className="leading-none whitespace-nowrap">
            <span className="block font-serif font-bold text-2xl sm:text-[28px] text-navy">Elegant</span>
            <span className="block font-sans font-semibold text-[13px] sm:text-sm tracking-[0.08em] text-leaf-dark">Dental Care</span>
            <svg viewBox="0 0 100 10" preserveAspectRatio="none" className="w-full h-2 mt-0.5 text-leaf" aria-hidden="true">
              <path d="M2 2Q50 12 98 2" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
            <span className="block font-serif italic text-[11px] sm:text-xs text-navy/80">Precision, Care, Confidence</span>
          </div>
        </a>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-6 text-sm font-medium tracking-wide">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleNavClick}
              className="text-ink/70 hover:text-leaf-dark uppercase text-xs tracking-widest font-light"
            >
              {link.label}
            </a>
          ))}
          <button onClick={() => { setIsOpen(false); openBooking(); }} className="flex items-center gap-2 bg-navy hover:bg-leaf hover:text-navy-deep text-white px-5 py-2.5 text-xs uppercase tracking-widest font-medium">
            <Calendar className="w-3.5 h-3.5" />
            Book appointment
          </button>
        </div>

        {/* Mobile toggle */}
        <button
          className="lg:hidden p-2 text-ink hover:text-leaf-dark"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-mist-dark px-6 py-5 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleNavClick}
              className="text-sm uppercase tracking-widest text-ink/70 hover:text-leaf-dark py-1 font-light"
            >
              {link.label}
            </a>
          ))}
          <button onClick={() => { setIsOpen(false); openBooking(); }} className="mt-2 flex items-center justify-center gap-2 bg-navy text-white py-3 uppercase tracking-widest text-xs font-medium">
            <Calendar className="w-3.5 h-3.5" />
            Book appointment
          </button>
        </div>
      )}
    </nav>
  );
}
