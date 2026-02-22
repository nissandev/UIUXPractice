import { Heart, Eye } from 'lucide-react';
import './NewArrival.css';

const arrivals = [
    { id: 1, name: "Minimalist Desk Lamp", category: "Home", price: 59, image: "https://images.unsplash.com/photo-1507473885765-e6ed04393482?q=80&w=500&auto=format&fit=crop" },
    { id: 2, name: "Premium Backpack", category: "Accessories", price: 89, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=500&auto=format&fit=crop" },
    { id: 3, name: "Wireless Headphones", category: "Tech", price: 149, image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?q=80&w=500&auto=format&fit=crop" },
    { id: 4, name: "Designer Sunglasses", category: "Fashion", price: 120, image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=500&auto=format&fit=crop" },
    { id: 5, name: "Ceramic Coffee Set", category: "Home", price: 45, image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=500&auto=format&fit=crop" },
    { id: 6, name: "Bluetooth Speaker", category: "Tech", price: 79, image: "https://images.unsplash.com/photo-1608156639585-34a0a56ee6c9?q=80&w=500&auto=format&fit=crop" },
];

const NewArrival = () => {
    return (
        <section className="new-arrival section-padding">
            <div className="container">
                <div className="section-title">
                    <h2>New <span>Arrivals</span></h2>
                    <p>Style meets substance in our latest drop.</p>
                </div>

                <div className="arrival-grid">
                    {arrivals.map(item => (
                        <div key={item.id} className="arrival-card">
                            <div className="arrival-img">
                                <img src={item.image} alt={item.name} />
                                <div className="img-overlay">
                                    <button className="action-btn" id={item.id === 1 ? "tour-bookmark" : undefined}><Heart size={18} /></button>
                                    <button className="action-btn"><Eye size={18} /></button>
                                </div>
                            </div>
                            <div className="arrival-info">
                                <span className="category">{item.category}</span>
                                <h3>{item.name}</h3>
                                <p className="arrival-price">${item.price}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default NewArrival;
