import './FlatSale.css';

const FlatSale = () => {
    return (
        <section id='flat-discount' className="flat-sale">
            <div className="container flat-content">
                <div className="flat-text">
                    <h3>Season Finale</h3>
                    <h2>Flat <span>50%</span> Off</h2>
                    <p>Everything you need for the perfect season, now at half price. Limited time offer.</p>
                    <button className="btn-primary">Claim Discount</button>
                </div>
                <div className="flat-bg-text">SALE</div>
            </div>
        </section>
    );
};

export default FlatSale;
