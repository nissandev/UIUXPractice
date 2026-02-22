import './Hero.css';

const Hero = () => {
    return (
        <section className="hero">
            <div className="container hero-content">
                <div className="hero-text">
                    <span className="badge">New Collection 2024</span>
                    <h1>Elevate Your Style With <span>Premium</span> Accessories</h1>
                    <p>Discover our curated collection of high-quality products designed for the modern individual.</p>
                    <div className="hero-btns">
                        <button className="btn-primary">Shop Now</button>
                        <button className="btn-secondary">Explore More</button>
                    </div>
                </div>
                <div className="hero-image">
                    <div className="img-wrapper">
                        <img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000&auto=format&fit=crop" alt="Premium Product" />
                        <div className="floating-card glass">
                            <span>★ 4.9 Rating</span>
                            <p>Trusted by 10k+ customers</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
