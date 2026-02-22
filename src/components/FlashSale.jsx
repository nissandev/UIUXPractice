import { Timer, Star, ArrowRight } from 'lucide-react';
import './FlashSale.css';

const products = [
    { id: 1, name: "Premium Watch X1", price: 199, originalPrice: 299, rating: 4.8, image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?q=80&w=500&auto=format&fit=crop" },
    { id: 2, name: "Noise Cancelling Buds", price: 89, originalPrice: 149, rating: 4.9, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=500&auto=format&fit=crop" },
    { id: 3, name: "Smart Fitness Tracker", price: 129, originalPrice: 199, rating: 4.7, image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?q=80&w=500&auto=format&fit=crop" },
    { id: 4, name: "Leather Minimalist Wallet", price: 45, originalPrice: 75, rating: 4.6, image: "https://images.unsplash.com/photo-1627123424574-724758594e93?q=80&w=500&auto=format&fit=crop" },
];

const FlashSale = () => {
    return (
        <section className="flash-sale section-padding">
            <div className="container">
                <div className="section-header">
                    <div className="title-area">
                        <Timer className="timer-icon" />
                        <h2>Flash <span>Sale</span></h2>
                        <div className="countdown">
                            <span className="count">08</span>:<span className="count">12</span>:<span className="count">45</span>
                        </div>
                    </div>
                    <button className="view-all">View All <ArrowRight size={16} /></button>
                </div>

                <div className="product-grid">
                    {products.map(product => (
                        <div key={product.id} className="product-card glass">
                            <div className="product-img">
                                <img src={product.image} alt={product.name} />
                                <span className="sale-badge">-{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%</span>
                            </div>
                            <div className="product-info">
                                <h3>{product.name}</h3>
                                <div className="rating">
                                    <Star size={14} fill="var(--primary)" color="var(--primary)" />
                                    <span>{product.rating}</span>
                                </div>
                                <div className="price-area">
                                    <span className="price">${product.price}</span>
                                    <span className="old-price">${product.originalPrice}</span>
                                </div>
                                <button className="add-to-cart" id={product.id === 1 ? "tour-add-to-cart" : undefined}>Add to Cart</button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FlashSale;
