// src/components/ProductCard.js
export default function ProductCard({ name, price, image, rating = 4.6, sold = "32.1k" }) {
  return (
    <div className="product-card-final">
      <div className="product-image">
        <img src={image || "https://via.placeholder.com/300x240/f5f5f5/999?text=No+Image"} alt={name} />
        <div className="discount-tag">Up to 50% off</div>
      </div>

      <div className="product-info-final">
        <h3>{name}</h3>
        
        <div className="rating-sold">
          <span className="rating">★ {rating}</span>
          <span className="sold">({sold} sold)</span>
        </div>

        <div className="price-final">৳{price.toLocaleString()}</div>

        <button className="add-to-cart-final">
          Add to Cart
        </button>
      </div>
    </div>
  )
}