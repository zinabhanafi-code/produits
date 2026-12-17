
import React from 'react';

function ProductList({ products, details }) {
  return (
    <div className="products">
      {products.map((p) => (
        <div className="card" key={p.id}>
          <img src={p.image} alt={p.title} />
          <h3>{p.title}</h3>
          <p>${p.price}</p>

          <button onClick={() => details(p)}>
            Détails
          </button>
        </div>
      ))}
    </div>
  );
}

export default ProductList;
