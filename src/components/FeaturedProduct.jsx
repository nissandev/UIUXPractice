import './FeaturedProduct.css';

const FeaturedProduct = () => {
    return (
        <section className="featured-product section-padding">
            <div className="container featur-content">
                <div className="featured-img">
                    <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1000&auto=format&fit=crop" alt="Featured Sneaker" />
                </div>
                <div className="featured-info">
                    <span className="featured-tag">Featured Pick</span>
                    <h2>The Ultimate <span>Athletic</span> Performance</h2>
                    <p>Engineered for speed, designed for comfort. Experience our most advanced running technology yet.</p>
                    <div className="stats-grid">
                        <div className="stat-item">
                            <h4>Ultra Light</h4>
                            <p>Just 150g</p>
                        </div>
                        <div className="stat-item">
                            <h4>Breathable</h4>
                            <p>Mesh Tech</p>
                        </div>
                    </div>
                    <button className="btn-primary">Buy Now - $129</button>
                </div>
            </div>
        </section>
    );
};

export default FeaturedProduct;
