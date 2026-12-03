import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import './Gallery.css';

function Gallery() {
  return (
    <section>
      <h1 className="page-title">Product Gallery</h1>
      <p className="page-intro">
        A look at some of the pieces built by hand. Have something in mind?
        Send in a project request.
      </p>

      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

export default Gallery;