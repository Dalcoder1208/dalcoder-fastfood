import React from "react";
import "./ProductsSection.css";
import ProductCard from "./ProductCard";
import foodData from "./data";

export default function ProductsSection({ addToCart }) {
  return (
    <section className="products" id="menu">
      <h2 className="section-title">🍕 FastFood Menyusi</h2>
      <p className="section-subtitle">
        Eng mashhur taomlarimizni tanlang va buyurtma bering!
      </p>
      <div className="products-grid">
        {foodData.map((item) => (
          <ProductCard key={item.id} item={item} addToCart={addToCart} />
        ))}
      </div>
    </section>
  );
}
