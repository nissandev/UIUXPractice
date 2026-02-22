import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import GroomingHero from './components/GroomingHero';
import GroomingServices from './components/GroomingServices';
import BookingModal from './components/BookingModal';
import ContactSection from './components/ContactSection';
import Ant from './components/Ant';
import { Instagram, Facebook, Twitter, Mail, Phone, MapPin, Menu, X, Sun, Moon } from 'lucide-react';

function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <div className="app">
      {/* Friendly Navigation */}
      <nav style={{ padding: '12px 0', borderBottom: '1px solid rgba(255, 154, 139, 0.1)', background: 'var(--bg-white)', position: 'sticky', top: 0, zIndex: 100 }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div className="brand-logo" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 800, color: 'var(--primary)', whiteSpace: 'nowrap' }}>
            <span style={{ transform: 'rotate(-10deg)', display: 'inline-block' }}>🐾</span> Bubbles & Bows
          </div>

          {/* Desktop Links */}
          <div className="desktop-menu-container" style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
            <div className="desktop-menu" style={{ display: 'flex', gap: '32px', fontWeight: 600 }}>
              {navLinks.map((link) => (
                <a key={link.name} href={link.href} className="desktop-link">{link.name}</a>
              ))}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <button
                onClick={toggleTheme}
                style={{ color: 'var(--text-main)', padding: '8px', borderRadius: '50%', background: 'var(--pill-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              >
                {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
              </button>

              <button
                onClick={() => setIsBookingOpen(true)}
                className="desktop-menu"
                style={{ background: 'var(--accent)', color: 'white', padding: '10px 24px', borderRadius: '50px', fontWeight: 700 }}
              >
                Book Now
              </button>
            </div>
          </div>

          {/* Hamburger Menu Toggle (Mobile) */}
          <div className="mobile-only" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <button
              onClick={toggleTheme}
              style={{ color: 'var(--text-main)', padding: '8px', borderRadius: '50%', background: 'var(--pill-bg)', display: 'none' }}
              className="mobile-theme-toggle"
            >
              {theme === 'light' ? <Moon size={22} /> : <Sun size={22} />}
            </button>
            <button
              onClick={toggleMenu}
              className="mobile-menu-toggle"
              style={{ color: 'var(--text-main)', padding: '4px', display: 'none' }}
            >
              {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>

        {/* CSS for Desktop vs Mobile Nav (Inline for simplicity) */}
        <style>
          {`
            .brand-logo { font-size: 1.4rem; }
            @media (max-width: 768px) {
              .desktop-menu { display: none !important; }
              .desktop-menu-container { display: none !important; }
              .mobile-menu-toggle, .mobile-theme-toggle { display: block !important; }
              .mobile-only { display: flex !important; }
            }
            @media (max-width: 380px) {
              .brand-logo { font-size: 1.1rem; }
            }
          `}
        </style>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={toggleMenu}
              style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', zIndex: 998 }}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="mobile-drawer"
              style={{ position: 'fixed', top: 0, right: 0, bottom: 0, width: '80%', background: 'var(--bg-white)', padding: '80px 40px', zIndex: 999, boxShadow: '-10px 0 30px rgba(0,0,0,0.1)' }}
            >
              <button
                onClick={toggleMenu}
                style={{ position: 'absolute', top: '24px', right: '24px', color: 'var(--text-main)' }}
              >
                <X size={32} />
              </button>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={toggleMenu}
                    className="mobile-nav-link"
                  >
                    {link.name}
                  </a>
                ))}
                <button
                  onClick={() => { setIsBookingOpen(true); toggleMenu(); }}
                  style={{ background: 'var(--primary)', color: 'white', padding: '16px', borderRadius: '16px', fontWeight: 700, marginTop: '20px', fontSize: '1.2rem' }}
                >
                  Book now
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <main>
        <GroomingHero onBookNow={() => setIsBookingOpen(true)} />

        <div id="services">
          <GroomingServices />
        </div>

        {/* Playful About Section */}
        <section id="about" className="section-padding">
          <div className="container">
            <div style={{ display: 'flex', alignItems: 'center', gap: '60px', flexWrap: 'wrap-reverse' }}>
              <div style={{ flex: 1, minWidth: '300px' }}>
                <img
                  src="https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=800"
                  alt="Happy dog being groomed"
                  style={{ width: '100%', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-soft)' }}
                />
              </div>
              <div style={{ flex: 1, minWidth: '300px' }}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  <h2 style={{ fontSize: '2.5rem', marginBottom: '24px' }}>We ❤️ Your Pets as Much as You Do!</h2>
                  <p style={{ marginBottom: '24px' }}>
                    Started by pet lovers for pet lovers, Bubbles & Bows is on a mission to make grooming the highlight of your pet's week.
                  </p>
                  <div style={{ background: 'var(--bg-white)', padding: '24px', borderRadius: 'var(--radius-md)', borderLeft: '5px solid var(--primary)', transition: 'var(--transition-theme)' }}>
                    <p style={{ fontStyle: 'italic', marginBottom: 0, color: 'var(--text-main)' }}>
                      "The only place where my cat actually purrs during a bath. Truly magical!"
                    </p>
                    <p style={{ fontWeight: 700, marginTop: '12px', fontSize: '0.9rem', color: 'var(--text-main)' }}>— Sarah, Cat Mom</p>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        <ContactSection />

        {/* Footer Design */}
        <footer style={{ background: 'var(--bg-white)', color: 'var(--text-main)', padding: '80px 0 40px', borderTop: '1px solid rgba(255, 154, 139, 0.1)', transition: 'var(--transition-theme)' }}>
          <div className="container">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '40px', marginBottom: '60px' }}>
              <div>
                <h3 style={{ marginBottom: '24px' }}>Bubbles & Bows</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>Your pet's favorite corner of the world. Making paws happy since 2015.</p>
              </div>
              <div>
                <h4 style={{ marginBottom: '20px' }}>Say Hello</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}><Mail size={16} /> info@bubblesbows.com</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}><Phone size={16} /> +1 (555) 123-PAWS</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}><MapPin size={16} /> 123 Fluffy Lane, Petville</div>
                </div>
              </div>
              <div>
                <h4 style={{ marginBottom: '20px' }}>Follow Us</h4>
                <div style={{ display: 'flex', gap: '16px' }}>
                  <Instagram style={{ cursor: 'pointer' }} />
                  <Facebook style={{ cursor: 'pointer' }} />
                  <Twitter style={{ cursor: 'pointer' }} />
                </div>
              </div>
            </div>
            <div style={{ borderTop: '1px solid rgba(255, 154, 139, 0.1)', paddingTop: '40px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
              © 2026 Bubbles & Bows Pet Spa. All rights reserved. Made with ❤️ for pets.
            </div>
          </div>
        </footer>
      </main>

      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />

      {/* Keeps the random ant component for extra playfulness as requested/maintained */}
      <Ant />
    </div>
  );
}

export default App;



