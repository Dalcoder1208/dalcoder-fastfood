import React from "react";
import { FaShoppingCart, FaHamburger } from "react-icons/fa";

export default function Header({ cartCount }) {
  return (
    <header className="header">
      <div className="logo">
        <FaHamburger className="icon" /> <span>FastFoodZone</span>
      </div>
      <nav className="nav">
        <a href="#menu">Menyu</a>
        <a href="#contact">Aloqa</a>
        <a href="#about">Biz haqimizda</a>
      </nav>
      <div className="cart">
        <FaShoppingCart className="cart-icon" />
        <span className="cart-count">{cartCount}</span>
      </div>
    </header>
  );
}
