import './ProductCard.css';

function ProductCard({ product, onSelect }) {
  return (
    <button
      type="button"
      className="product-card"
      onClick={() => onSelect(product)}
    >
      <img src={product.images[0]} alt={product.name} />
      <span className="product-info">
        <span className="product-name">{product.name}</span>
        <span className="product-description">{product.description}</span>
      </span>
    </button>
  );
}

export default ProductCard;