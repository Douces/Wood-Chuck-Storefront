import { useEffect, useRef } from 'react';
import './ProductModal.css';

function ProductModal({ product, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog.open) dialog.showModal();

    // stop the page behind the modal from scrolling
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="product-modal"
      aria-labelledby="modal-title"
      onClose={onClose}
      onClick={(e) => {
        // a click on the dimmed backdrop lands on the dialog itself
        if (e.target === dialogRef.current) onClose();
      }}
    >
      <button
        type="button"
        className="modal-close"
        aria-label="Close"
        onClick={onClose}
      >
        &times;
      </button>

      <div className="modal-layout">
        <div className="modal-images">
          {product.images.map((src, index) => (
            <img
              key={`${src}-${index}`}
              src={src}
              alt={`${product.name}, photo ${index + 1}`}
            />
          ))}
        </div>

        <div className="modal-details">
          <h2 id="modal-title">{product.name}</h2>
          <p>{product.details}</p>
        </div>
      </div>
    </dialog>
  );
}

export default ProductModal;