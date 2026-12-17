
import React from 'react';

function ProductDetails({ product, retour }) {
  return (
    <div className="details">
      <img src={product.image} alt={product.title} />

      <h2>{product.title}</h2>
      <h3>${product.price}</h3>
      <p>{product.description}</p>
      <p>Category: {product.category}</p>

      <button onClick={retour}>Retour</button>
    </div>
  );
}

export default ProductDetails;
