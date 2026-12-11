import { useState } from 'react';
import { Link } from 'react-router-dom';
import { products } from '../../data/products';
import ProductCard from '../ProductCard';
import ProductModal from '../ProductModal';
import './FeaturedWork.css';

const featuredProducts = products.slice(0, 3);

function FeaturedWork() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <section className="featured-work">
      <div className="section-inner">
        <h2 className="section-title">Featured work</h2>
        <p className="section-subtitle">
          A few recent pieces. Click any of them for a closer look.
        </p>

        <div className="featured-grid">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={setSelectedProduct}
            />
          ))}
        </div>

        <div className="featured-footer">
          <Link to="/gallery" className="btn btn-dark">
            See all work
          </Link>
        </div>
      </div>

      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </section>
  );
}

export default FeaturedWork;