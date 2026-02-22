import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { PawPrint, Heart, Star } from 'lucide-react';

const GroomingHero = ({ onBookNow }) => {
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth <= 768);
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <section className="section-padding" style={{ overflow: 'hidden', position: 'relative' }}>
            <div className="container">
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    flexWrap: 'wrap-reverse',
                    gap: isMobile ? '40px' : '40px',
                    textAlign: isMobile ? 'center' : 'left'
                }}>

                    <motion.div
                        initial={{ opacity: 0, x: isMobile ? 0 : -50, y: isMobile ? 50 : 0 }}
                        animate={{ opacity: 1, x: 0, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        style={{ flex: 1, minWidth: '300px' }}
                    >
                        <motion.div
                            initial={{ scale: 0.8 }}
                            animate={{ scale: 1 }}
                            transition={{ repeat: Infinity, duration: 2, repeatType: "reverse" }}
                            style={{ display: 'inline-flex', padding: '8px 16px', background: 'var(--pill-bg)', borderRadius: '20px', color: 'var(--primary)', marginBottom: '24px', fontWeight: 600, alignItems: 'center', gap: '8px' }}
                        >
                            <PawPrint size={18} /> Bubbles & Bows Pet Spa
                        </motion.div>

                        <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', marginBottom: '24px', color: 'var(--text-main)', lineHeight: 1.1 }}>
                            Where Every Pet Gets a <span style={{ color: 'var(--primary)' }}>Royal Spa Day!</span>
                        </h1>

                        <p style={{ marginBottom: '40px', maxWidth: '500px', marginLeft: isMobile ? 'auto' : '0', marginRight: isMobile ? 'auto' : '0' }}>
                            Treat your furry friends to the ultimate grooming experience. From bubbly baths to fancy haircuts, we make tails wag with joy!
                        </p>

                        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: isMobile ? 'center' : 'flex-start' }}>
                            <button onClick={onBookNow} className="btn-primary">
                                Book a Spa Day
                            </button>
                            <button style={{ padding: '16px 32px', borderRadius: '50px', fontWeight: 600, border: '2px solid var(--secondary)', color: 'var(--text-main)' }}>
                                View Gallery
                            </button>
                        </div>

                        <div style={{ marginTop: '40px', display: 'flex', gap: '20px', justifyContent: isMobile ? 'center' : 'flex-start' }}>
                            <div style={{ textAlign: 'center' }}>
                                <div style={{ fontWeight: 800, fontSize: '1.5rem', color: 'var(--primary)' }}>5k+</div>
                                <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Happy Paws</div>
                            </div>
                            <div style={{ borderLeft: '1px solid #ddd' }}></div>
                            <div style={{ textAlign: 'center' }}>
                                <div style={{ fontWeight: 800, fontSize: '1.5rem', color: 'var(--accent)' }}>4.9/5</div>
                                <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Love Meter</div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, delay: 0.2 }}
                        style={{ flex: 1, minWidth: '300px', display: 'flex', justifyContent: 'center', position: 'relative' }}
                    >
                        {/* Playful Floating Elements */}
                        <motion.div
                            animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
                            transition={{ repeat: Infinity, duration: 4 }}
                            style={{ position: 'absolute', top: '-10px', left: '10%', background: 'var(--secondary)', padding: '15px', borderRadius: '50%', color: 'white', zIndex: 2 }}
                        >
                            <Heart fill="currentColor" size={isMobile ? 20 : 24} />
                        </motion.div>
                        <motion.div
                            animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
                            transition={{ repeat: Infinity, duration: 5 }}
                            style={{ position: 'absolute', bottom: '10px', right: '10%', background: 'var(--accent)', padding: '15px', borderRadius: '50%', color: 'white', zIndex: 2 }}
                        >
                            <Star fill="currentColor" size={isMobile ? 20 : 24} />
                        </motion.div>

                        <div style={{
                            width: '100%',
                            maxWidth: isMobile ? '300px' : '450px',
                            aspectRatio: '1',
                            background: 'linear-gradient(135deg, var(--secondary), var(--primary))',
                            borderRadius: '35% 65% 70% 30% / 30% 30% 70% 70%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: '0 20px 40px rgba(255, 154, 139, 0.2)',
                            position: 'relative'
                        }}>
                            <motion.img
                                animate={{ y: [-5, 5, -5] }}
                                transition={{ repeat: Infinity, duration: 3 }}
                                src="https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&q=80&w=800"
                                alt="Happy groomed dog"
                                style={{ width: '90%', height: '90%', objectFit: 'cover', borderRadius: '35% 65% 70% 30% / 30% 30% 70% 70%' }}
                            />
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Decorative Circles */}
            <div style={{ position: 'absolute', top: '-100px', right: '-100px', width: '300px', height: '300px', background: 'var(--secondary)', opacity: 0.1, borderRadius: '50%', zIndex: -1 }}></div>
            <div style={{ position: 'absolute', bottom: '-50px', left: '-50px', width: '200px', height: '200px', background: 'var(--accent)', opacity: 0.1, borderRadius: '50%', zIndex: -1 }}></div>
        </section>
    );
};

export default GroomingHero;

