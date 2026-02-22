import { ShoppingCart, Search, User, Menu, Play } from 'lucide-react';
import { useTour } from '@reactour/tour';
import './Header.css';

const Header = () => {
    const { setIsOpen } = useTour();

    return (
        <header className="header glass">
            <div className="container header-content">
                <div className="logo">
                    <h1>LUXE<span>Store</span></h1>
                </div>

                <nav className="nav-links">
                    <ul>
                        <li><a href="#">Home</a></li>
                        <li><a href="#" id="tour-shop">Shop</a></li>
                        <li><a href="#">Featured</a></li>
                        <li><a href="#">Arrivals</a></li>
                        <li><a href="#">Contact</a></li>
                    </ul>
                </nav>

                <div className="header-actions">
                    <button className="tour-btn" onClick={() => setIsOpen(true)}>
                        <Play size={16} fill="var(--primary)" />
                        <span>Tour</span>
                    </button>
                    <button className="icon-btn"><Search size={20} /></button>
                    <button className="icon-btn"><User size={20} /></button>
                    <div className="cart-btn" id="tour-cart">
                        <ShoppingCart size={20} />
                        <span className="cart-count">2</span>
                    </div>
                    <button className="menu-btn"><Menu size={20} /></button>
                </div>
            </div>
        </header>
    );
};


export default Header;
