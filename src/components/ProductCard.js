// src/components/ProductCard.js
export default function ProductCard({ 
  name, 
  price, 
  image, 
  rating = 4.6, 
  sold = "32.1k" 
}) {
  const imageUrl = image || "https://via.placeholder.com/300x240/f5f5f5/999?text=No+Image"

  return (
    <div className="product-card">
      <div className="product-thumb">
        <img src={imageUrl} alt={name} loading="lazy" />
        <span className="discount-badge">Up to 50% off</span>
      </div>

      <div className="product-details">
        <h3 className="product-title">{name}</h3>

        <div className="rating-info">
          <span className="rating">
            ★ {rating}
          </span>
          <span className="sold-count">({sold} sold)</span>
        </div>

        <div className="price">
          ৳{price.toLocaleString()}
        </div>

        <button className="add-to-cart-btn">
          Add to Cart
        </button>
      </div>
    </div>
  )
}