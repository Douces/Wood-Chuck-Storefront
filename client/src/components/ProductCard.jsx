import './ProductCard.css';

function ProductCard({ product }) {
  return (
    <article className="product-card">
      {product.imageUrl ? (
        <img src={product.imageUrl} alt={product.name} />
      ) : (
        <div className="product-image-placeholder">Photo coming soon</div>
      )}

      <div className="product-info">
        <h2>{product.name}</h2>
        <p>{product.description}</p>
      </div>
    </article>
  );
}

export default ProductCard;