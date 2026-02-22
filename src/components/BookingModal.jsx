import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, User, Dog, Phone } from 'lucide-react';

const BookingModal = ({ isOpen, onClose }) => {
    const [formData, setFormData] = useState({
        petName: '',
        service: 'Bubble Bath',
        date: '',
        phone: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(`Pawsome! We've received a request for ${formData.petName}. We'll call you shortly!`);
        onClose();
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 1000,
                    padding: '20px'
                }}>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            background: 'rgba(0,0,0,0.5)',
                            backdropFilter: 'blur(5px)'
                        }}
                    />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, y: 50 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8, y: 50 }}
                        className="booking-modal-content"
                        style={{
                            width: '100%',
                            maxWidth: '500px',
                            maxHeight: '100%',
                            background: 'var(--bg-white)',
                            borderRadius: 'var(--radius-lg)',
                            zIndex: 1001,
                            boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)',
                            overflowY: 'auto',
                            position: 'relative',
                            transition: 'var(--transition-theme)'
                        }}
                    >
                        <button
                            onClick={onClose}
                            style={{ position: 'absolute', top: '20px', right: '20px', color: 'var(--text-muted)', zIndex: 2 }}
                        >
                            <X size={24} />
                        </button>

                        <div style={{ padding: '40px 30px' }} className="modal-inner">
                            <h2 className="modal-title" style={{ textAlign: 'center', marginBottom: '8px' }}>Book a Spa Day 🐾</h2>
                            <p className="modal-sub" style={{ textAlign: 'center', marginBottom: '32px', fontSize: '1rem' }}>We can't wait to meet your furry friend!</p>

                            <form onSubmit={handleSubmit}>
                                <div style={{ marginBottom: '20px' }}>
                                    <label style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', fontWeight: 600 }}>
                                        <Dog size={18} /> Pet Name
                                    </label>
                                    <input
                                        required
                                        type="text"
                                        placeholder="e.g. Buddy"
                                        style={{ width: '100%', padding: '12px 16px', borderRadius: '12px', border: '2px solid rgba(0,0,0,0.1)', outline: 'none', transition: 'border-color 0.3s', background: 'var(--bg-cream)', color: 'var(--text-main)' }}
                                        value={formData.petName}
                                        onChange={(e) => setFormData({ ...formData, petName: e.target.value })}
                                    />
                                </div>

                                <div style={{ marginBottom: '20px' }}>
                                    <label style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', fontWeight: 600 }}>
                                        <Calendar size={18} /> Preferred Service
                                    </label>
                                    <select
                                        style={{ width: '100%', padding: '12px 16px', borderRadius: '12px', border: '2px solid rgba(0,0,0,0.1)', outline: 'none', background: 'var(--bg-cream)', color: 'var(--text-main)' }}
                                        value={formData.service}
                                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                                    >
                                        <option>Bubble Bath</option>
                                        <option>Fancy Haircut</option>
                                        <option>Paw-dicure</option>
                                        <option>Puppy Spa</option>
                                    </select>
                                </div>

                                <div style={{ marginBottom: '32px' }}>
                                    <label style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', fontWeight: 600 }}>
                                        <Phone size={18} /> Your Phone Number
                                    </label>
                                    <input
                                        required
                                        type="tel"
                                        placeholder="+1 (555) 000-0000"
                                        style={{ width: '100%', padding: '12px 16px', borderRadius: '12px', border: '2px solid rgba(0,0,0,0.1)', outline: 'none', background: 'var(--bg-cream)', color: 'var(--text-main)' }}
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                    />
                                </div>

                                <button type="submit" className="btn-primary" style={{ width: '100%', border: 'none' }}>
                                    Confirm Booking
                                </button>
                            </form>
                        </div>
                        <style>{`
                            .modal-title { font-size: 1.8rem; }
                            @media (max-width: 480px) {
                                .modal-inner { padding: 40px 20px 30px !important; }
                                .modal-title { font-size: 1.4rem; text-align: left !important; padding-right: 40px; line-height: 1.2; }
                                .modal-sub { text-align: left !important; font-size: 0.9rem !important; }
                            }
                        `}</style>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default BookingModal;
