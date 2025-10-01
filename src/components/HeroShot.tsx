import React from "react";
import '../styles/main.css'
import SecondaryBtn from "./SecondaryBtn";
import useSmallScreen from "../hooks/useSmallScreen";
import heroDesktop from '../img/hero-desktop.jpg';
import heroMobile from '../img/hero-mobile.jpg';

function HeroShot() {
  const isSmallScreen = useSmallScreen();
  return (
    <div id="heroShot">
      <img src={isSmallScreen ? heroMobile : heroDesktop} alt="heroShot" width={isSmallScreen ? 1024 : 1400} height={isSmallScreen ? 1535 : 973} />
      <div className="heroShot-info">
        <h1>Modern Living, Naturally Inspired</h1>
        <span>Transform your space with contemporary furniture crafted for modern living. From statement pieces to everyday essentials, Urban Nest brings warmth and character to every corner of your home.</span>
        <SecondaryBtn text="Get in Touch" />
      </div>

    </div>
  );
}

export default HeroShot;