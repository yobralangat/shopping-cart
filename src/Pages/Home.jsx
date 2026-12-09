import { Link } from "react-router-dom";

export function Home({ products=[] }) {
  const featured = products.slice(0, 4);
  console.log(featured);
  return (
    
    <div className="home-container">
      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-tag">New season Arrivals</span>
          <h1>High Quality Goods for Everyday Life</h1>
          <p>Explore our hand-picked collection of premium essentials curated for style and surability.</p>
          <Link to='/shop' className="hero-cta">Shop Catalog →</Link>
        </div>
      </section>
      <section className="featured-section">
        <div className="featured-header">
          <h2>Featured Products</h2>
          <p>Top picks loved by our customers</p>
        </div>
        <div className="featured-grid">
          {featured.map(product => (
            <Link
            to='/shop'
            key={product.id}
            className="featured-card"
            >
              <div className="featured-image-box">
                <img
                  src={product.image}
                  alt={product.title}
                />
              </div>
              <div className="card-info">
                <h3 title={product.title}>{product.title}</h3>
                <span className="price">${product.price.toFixed(2)}</span>
              </div>
            
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}