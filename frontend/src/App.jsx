import React, { useEffect, useState } from 'react';

const API = 'http://localhost:8080/api/products';

export default function App() {

  const [products, setProducts] = useState([]);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('Loading...');

  const loadProducts = async () => {
    try {
      const response = await fetch(API);

      if (!response.ok) {
        throw new Error('Backend returned an error');
      }

      const data = await response.json();

      setProducts(data);
      setMessage('');

    } catch (error) {
      setMessage(
          'Cannot connect to Spring Boot. Start the backend first.'
      );
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const addProduct = async (event) => {

    event.preventDefault();

    if (!name.trim()) {
      return;
    }

    try {

      const response = await fetch(API, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: name.trim()
        })
      });

      if (!response.ok) {
        throw new Error('Unable to add product');
      }

      setName('');

      await loadProducts();

    } catch (error) {
      setMessage(
          'Unable to add product. Check that the backend is running.'
      );
    }
  };

  return (
      <main className="container">

        <h1>React + Spring Boot</h1>

        <p>Simple Full-Stack Product Application</p>

        <form onSubmit={addProduct}>

          <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Enter product name"
          />

          <button type="submit">
            Add Product
          </button>

        </form>

        {message && <p>{message}</p>}

        <h2>Products</h2>

        <ul>
          {products.map((product) => (
              <li key={product.id}>
                {product.name}
              </li>
          ))}
        </ul>

      </main>
  );
}