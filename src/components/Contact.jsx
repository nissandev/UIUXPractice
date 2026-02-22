import { Mail, Phone, MapPin, Send } from 'lucide-react';
import './Contact.css';

const Contact = () => {
    return (
        <section className="contact section-padding" id="contact">
            <div className="container">
                <div className="contact-grid">
                    <div className="contact-info">
                        <h2>Get in <span>Touch</span></h2>
                        <p>Have questions? We're here to help you find the perfect product.</p>

                        <div className="info-list">
                            <div className="info-item">
                                <div className="info-icon"><Mail size={20} /></div>
                                <div>
                                    <h4>Email Us</h4>
                                    <p>support@luxestore.com</p>
                                </div>
                            </div>
                            <div className="info-item">
                                <div className="info-icon"><Phone size={20} /></div>
                                <div>
                                    <h4>Call Us</h4>
                                    <p>+1 (555) Luxe-Shop</p>
                                </div>
                            </div>
                            <div className="info-item">
                                <div className="info-icon"><MapPin size={20} /></div>
                                <div>
                                    <h4>Visit Us</h4>
                                    <p>123 Luxury Ave, NY 10001</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <form className="contact-form glass" onSubmit={(e) => e.preventDefault()}>
                        <div className="form-group">
                            <input type="text" placeholder="Your Name" required />
                        </div>
                        <div className="form-group">
                            <input type="email" placeholder="Your Email" required />
                        </div>
                        <div className="form-group">
                            <textarea placeholder="Your Message" rows="5" required></textarea>
                        </div>
                        <button type="submit" className="submit-btn">
                            Send Message <Send size={18} />
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
