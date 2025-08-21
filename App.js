import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  // Load products from backend
  useEffect(() => {
    axios.get("http://localhost:5000/api/products")
      .then(res => setProducts(res.data))
      .catch(err => console.error(err));
  }, []);

  // Add product
  const addProduct = () => {
    axios.post("http://localhost:5000/api/products", { name, price })
      .then(res => setProducts([...products, res.data]))
      .catch(err => console.error(err));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>🛒 Store App</h2>
      <input
        placeholder="Name"
        onChange={e => setName(e.target.value)}
      />
      <input
        placeholder="Price"
        type="number"
        onChange={e => setPrice(e.target.value)}
      />
      <button onClick={addProduct}>Add</button>

      <ul>
        {products.map(p => (
          <li key={p.id}>
            {p.name} - Rs.{p.price}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
