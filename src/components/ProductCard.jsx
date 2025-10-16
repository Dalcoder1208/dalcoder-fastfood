import React from "react";
import "./ProductCard.css";

export default function ProductCard({ item, onAdd, onSelect }) {
  return (
    <div className="product-card" onClick={onSelect}>
      <div className="product-img-wrap">
        <img src={item.img} alt={item.name} className="product-img" />
      </div>
      <div className="product-info">
        <h3>{item.name}</h3>
        <p className="price">{item.price}</p>
        <button
          className="add-btn"
          onClick={(e) => {
            e.stopPropagation();
            onAdd(item);
          }}
        >
          🛒 Savatga qo‘shish
        </button>
      </div>
    </div>
  );
}
