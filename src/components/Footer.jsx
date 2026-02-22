import { Facebook, Twitter, Instagram, Youtube, ArrowUp } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-top">
                    <div className="footer-brand">
                        <h2>LUXE<span>Store</span></h2>
                        <p>Your destination for premium accessories and lifestyle products.</p>
                        <div className="social-links">
                            <a href="#"><Facebook size={20} /></a>
                            <a href="#"><Twitter size={20} /></a>
                            <a href="#"><Instagram size={20} /></a>
                            <a href="#"><Youtube size={20} /></a>
                        </div>
                    </div>

                    <div className="footer-links">
                        <div className="link-group">
                            <h4>Shop</h4>
                            <ul>
                                <li><a href="#">New Arrivals</a></li>
                                <li><a href="#">Best Sellers</a></li>
                                <li><a href="#">Flash Sale</a></li>
                                <li><a href="#">All Collections</a></li>
                            </ul>
                        </div>
                        <div className="link-group">
                            <h4>Support</h4>
                            <ul>
                                <li><a href="#">Terms of Service</a></li>
                                <li><a href="#">Privacy Policy</a></li>
                                <li><a href="#">Shipping Policy</a></li>
                                <li><a href="#">Contact Us</a></li>
                            </ul>
                        </div>
                    </div>

                    <div className="newsletter">
                        <h4>Join Our Newsletter</h4>
                        <p>Get exclusive offers and style inspiration.</p>
                        <div className="newsletter-form">
                            <input type="email" placeholder="Enter your email" />
                            <button>Subscribe</button>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; 2024 LUXEStore. All rights reserved.</p>
                    <button className="scroll-btn" onClick={scrollToTop}>
                        <ArrowUp size={20} />
                    </button>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
