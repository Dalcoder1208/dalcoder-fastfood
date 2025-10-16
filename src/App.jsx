import React, { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import ProductCard from "./components/ProductCard";
import Modal from "./components/Modal";
import Footer from "./components/Footer";
import products from "./components/data";
import "./App.css";

export default function App() {
  const [selected, setSelected] = useState(null);
  const [cart, setCart] = useState([]);

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  return (
    <div className="app">
      <Header cartCount={cart.length} />
      <Hero />
      <section className="menu-section" id="menu">
        <h2 className="section-title">🍟 Bizning FastFood Menyu</h2>
        <div className="product-grid">
          {products.map((item) => (
            <ProductCard
              key={item.id}
              item={item}
              onSelect={() => setSelected(item)}
              onAdd={() => addToCart(item)}
            />
          ))}
        </div>
      </section>
      <Footer />
      {selected && (
        <Modal
          item={selected}
          onClose={() => setSelected(null)}
          onAdd={addToCart}
        />
      )}
    </div>
  );
}
