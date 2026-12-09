import { useState } from "react";
import { ProductCard } from "../Components/ProductCard";

export function Shop({ products=[], onClick }) {
  const [activeProductId, setActiveProductId] = useState(null);
  const handleToggleCard = (id) => {
    setActiveProductId(prevId => (prevId === id ? null : id));
  }
  return (
    <div className="shop-page">
      <div className="shop-header">
        <h1>All Products</h1>
        <p className="shop-subtitle">Showing {products.length} items</p>
      </div>
      <div className="shop-grid">
        {products.map(product => (
          <ProductCard key={product.id}
            product={product}
            isExpanded={activeProductId === product.id}
            onToggle={() => handleToggleCard(product.id)}
            onClick={onClick}
          />
        ))}
      </div>
    </div>
  );
}