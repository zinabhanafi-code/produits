

import React, { useState, useEffect } from 'react';

import './App.css';
import ProductDetails from './components/productDetails';
import ProductList from './components/productList';
import Search from './components/search';
function App() {
  const [products, setProducts] = useState([]);
  const [id, setId] = useState('');
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(response => response.json())
      .then(data => {
        setProducts(data);
      })
      .catch(error => console.log(error));
  }, []);

  function rechercher() {
    if (id === '') {
      alert('Entrer un ID');
      return;
    }

    fetch(`https://fakestoreapi.com/products/${id}`)
      .then(response => response.json())
      .then(data => {
        if (data.id) {
          setProduct(data);
        } else {
          alert('Produit introuvable');
        }
      })
      .catch(error => console.log(error));
  }


  function details(p) {
    setProduct(p);
  }

 
  function retour() {
    setProduct(null);
  }

  return (
    <div className="container">

      <h1>Discover Our Amazing Products</h1>

      <Search
        id={id}
        setId={setId}
        rechercher={rechercher}
      />

      {product ? (
        <ProductDetails
          product={product}
          retour={retour}
        />
      ) : (
        <ProductList
          products={products}
          details={details}
        />
      )}

    </div>
  );
}

export default App;
