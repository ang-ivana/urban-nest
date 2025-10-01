import React, { useState } from "react";
import '../styles/main.css';
import logo from '../img/Urban-Nest-Logo.svg';
import logoShort from '../img/Urban-Nest-Logo-Short.svg'
import closeBtn from '../img/close.svg';
import PrimaryBtn from "./PrimaryBtn";
import useSmallScreen from "../hooks/useSmallScreen";

function Header() {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const isSmallScreen = useSmallScreen();

  return (
    <header className="main-padding">
      <a href="/" className="logo">
        <img src={isSmallScreen ? logoShort : logo} alt="logo" width={isSmallScreen ? 40 : 239} height={isSmallScreen ? 41 : 40} />
      </a>
      <PrimaryBtn text="Get in Touch" />
      <button className="burgerBtn" onClick={() => setIsNavOpen(true)}>
        <span id="line1"></span>
        <span id="line2"></span>
        <span id="line3"></span>
      </button>
      <div className={`nav-modal ${isNavOpen ? 'open' : ''}`}>
        <button className="close-btn" onClick={() => setIsNavOpen(false)}>
          <img src={closeBtn} alt="close burger" />
        </button>
        <nav>
          <ul>
            <li><a href="#Products">Products</a></li>
            <li><a href="#Blog">Blog</a></li>
            <li><a href="#Services">Services</a></li>
            <li><a href="#AboutUs">About Us</a></li>
          </ul>
        </nav>
      </div>
      {isNavOpen && <div className="overlay" onClick={() => setIsNavOpen(false)} />}
    </header>

  );
}
export default Header;
