import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const ContactSection = () => {
    const [status, setStatus] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus('sending');
        setTimeout(() => {
            setStatus('sent');
            e.target.reset();
        }, 1500);
    };

    return (
        <section id="contact" className="section-padding" style={{ background: 'var(--bg-cream)' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        style={{ fontSize: '2.5rem', marginBottom: '16px' }}
                    >
                        Get in Touch 💌
                    </motion.h2>
                    <p style={{ maxWidth: '600px', margin: '0 auto' }}>
                        Have questions about our services or want to say hi? Drop us a message and we'll get back to you with a wagging tail!
                    </p>
                </div>

                <div style={{
                    display: 'flex',
                    gap: '60px',
                    flexWrap: 'wrap',
                    background: 'var(--bg-white)',
                    padding: '40px',
                    borderRadius: 'var(--radius-lg)',
                    boxShadow: 'var(--shadow-soft)',
                    transition: 'var(--transition-theme)'
                }}>
                    {/* Contact Info */}
                    <div style={{ flex: '1 1 300px' }}>
                        <h3 style={{ marginBottom: '32px' }}>Contact Information</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                            <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                                <div style={{ background: 'var(--pill-bg)', padding: '12px', borderRadius: '12px', color: 'var(--primary)' }}>
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <div style={{ fontWeight: 700 }}>Email Us</div>
                                    <div style={{ color: 'var(--text-muted)' }}>hello@bubblesbows.com</div>
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                                <div style={{ background: 'var(--pill-bg)', padding: '12px', borderRadius: '12px', color: 'var(--accent)' }}>
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <div style={{ fontWeight: 700 }}>Call Us</div>
                                    <div style={{ color: 'var(--text-muted)' }}>+1 (555) 123-PAWS</div>
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                                <div style={{ background: 'var(--pill-bg)', padding: '12px', borderRadius: '12px', color: 'var(--secondary)', color: '#9d50bb' }}>
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <div style={{ fontWeight: 700 }}>Visit Us</div>
                                    <div style={{ color: 'var(--text-muted)' }}>123 Fluffy Lane, Petville</div>
                                </div>
                            </div>
                        </div>

                        <div style={{ marginTop: '40px' }}>
                            <img
                                src="https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&q=80&w=400"
                                alt="Puppy contact"
                                style={{ width: '100%', borderRadius: 'var(--radius-md)', maxHeight: '200px', objectFit: 'cover' }}
                            />
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div style={{ flex: '2 1 400px' }}>
                        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
                                <div style={{ flex: 1, minWidth: '200px' }}>
                                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600 }}>Name</label>
                                    <input
                                        required
                                        type="text"
                                        placeholder="Your Name"
                                        style={{ width: '100%', padding: '14px', borderRadius: '12px', border: '2px solid #f0f0f0', outline: 'none' }}
                                    />
                                </div>
                                <div style={{ flex: 1, minWidth: '200px' }}>
                                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600 }}>Email</label>
                                    <input
                                        required
                                        type="email"
                                        placeholder="your@email.com"
                                        style={{ width: '100%', padding: '14px', borderRadius: '12px', border: '2px solid #f0f0f0', outline: 'none' }}
                                    />
                                </div>
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600 }}>Message</label>
                                <textarea
                                    required
                                    rows="5"
                                    placeholder="Tell us about your pet..."
                                    style={{ width: '100%', padding: '14px', borderRadius: '12px', border: '2px solid #f0f0f0', outline: 'none', resize: 'vertical' }}
                                ></textarea>
                            </div>
                            <button
                                type="submit"
                                disabled={status === 'sending'}
                                className="btn-primary"
                                style={{
                                    width: 'fit-content',
                                    border: 'none',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '10px',
                                    opacity: status === 'sending' ? 0.7 : 1
                                }}
                            >
                                {status === 'sending' ? 'Sending...' : status === 'sent' ? 'Sent! 🐾' : <>Send Message <Send size={18} /></>}
                            </button>
                        </form>
                    </div>
                </div>
            </div>

            <style>{`
                input:focus, textarea:focus {
                    border-color: var(--primary) !important;
                }
            `}</style>
        </section>
    );
};

export default ContactSection;
