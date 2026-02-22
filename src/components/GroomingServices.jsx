import React from 'react';
import { motion } from 'framer-motion';
import { Scissors, Bath, Sparkles, Dog } from 'lucide-react';

const services = [
    {
        title: "The Bubble Bath",
        description: "Deep cleaning with organic, hypoallergenic shampoos that smell like heaven.",
        icon: <Bath size={32} />,
        color: "#6DC9C9"
    },
    {
        title: "Fancy Haircut",
        description: "Stylish trims and breed-specific grooming to make your pet look their best.",
        icon: <Scissors size={32} />,
        color: "#FF9A8B"
    },
    {
        title: "Paw-dicure",
        description: "Nail trimming, paw pad moisturizing, and optional non-toxic nail polish.",
        icon: <Sparkles size={32} />,
        color: "#FFD1FF"
    },
    {
        title: "Puppy's First Spa",
        description: "Gentle introduction to grooming for the little ones under 6 months.",
        icon: <Dog size={32} />,
        color: "#FFD700"
    }
];

const GroomingServices = () => {
    return (
        <section className="section-padding" style={{ background: 'var(--bg-white)', transition: 'var(--transition-theme)' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        style={{ fontSize: '2.5rem', marginBottom: '16px' }}
                    >
                        Our Pawsome Services
                    </motion.h2>
                    <p style={{ maxWidth: '600px', margin: '0 auto' }}>
                        We provide a wide range of grooming services tailored to your pet's needs and personality.
                    </p>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '30px'
                }}>
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ scale: 1.05, rotate: index % 2 === 0 ? 1 : -1 }}
                            style={{
                                background: 'var(--bg-cream)',
                                padding: '40px',
                                borderRadius: 'var(--radius-lg)',
                                textAlign: 'center',
                                boxShadow: 'var(--shadow-soft)',
                                cursor: 'pointer'
                            }}
                        >
                            <div style={{
                                width: '70px',
                                height: '70px',
                                background: service.color,
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                margin: '0 auto 24px',
                                color: 'white'
                            }}>
                                {service.icon}
                            </div>
                            <h3 style={{ marginBottom: '16px', fontSize: '1.4rem' }}>{service.title}</h3>
                            <p style={{ fontSize: '0.95rem' }}>{service.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default GroomingServices;
