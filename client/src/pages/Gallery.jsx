import { useState } from 'react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import ProductModal from '../components/ProductModal';
import './Gallery.css';

function Gallery() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <section className="container">
      <h1 className="page-title">Product Gallery</h1>
      <p className="page-intro">
        A look at some of the projects I built by hand for other customers. Have something in mind?
        Send in a project request!
      </p>

      <div className="product-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onSelect={setSelectedProduct}
          />
        ))}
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

export default Gallery;