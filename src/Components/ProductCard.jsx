import { useState } from "react";
export function ProductCard({ product, isExpanded=false, onClick, onToggle}) {
  const [quantity, setQuantity] = useState(1);
  const handleDecrement = () => {
    setQuantity(prev => Math.max(1, prev - 1));
  };

  const handleIncrement = () => {
    setQuantity(prev => Math.min(20, prev + 1));
  };

  const handleInputChange = (e) => {
    const val = parseInt(e.target.value, 10);
    if (isNaN(val) || val < 1) {
      setQuantity(1);
    } else if (val > 20) {
      setQuantity(20)
    } else {
      setQuantity(val);
    }
  };

  return (
    <div className="product-card">
      <div className="image-container">
        <img
          src={product.image}
          alt={product.title}
        />
      </div>
      <div className="card-body">
        <h2 title={product.title}>{product.title}</h2>
        <h3 className="card-price">${' '}{product.price}</h3>
        <p className={`card-description ${isExpanded ? "expanded" : ""}`}>{product.description}</p>
        <div className="card-actions">
          <div className="quantity-container">
            <button onClick={handleDecrement}>-</button><input type="number" min={1} max={20} value={quantity} onChange={handleInputChange} /><button onClick={handleIncrement}>+</button>
          </div>
          <button onClick={() => onClick(product, quantity)}>Add to cart</button>
        </div>
      </div>
      
      
    </div>
    
  );
}