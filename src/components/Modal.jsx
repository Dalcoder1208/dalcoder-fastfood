import React from "react";

export default function Modal({ item, onClose, onAdd }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <img src={item.img} alt={item.name} />
        <h2>{item.name}</h2>
        <p>{item.price}</p>
        <button onClick={() => onAdd(item)}>🛍 Savatga qo‘shish</button>
        <button onClick={onClose}>❌ Yopish</button>
      </div>
    </div>
  );
}
