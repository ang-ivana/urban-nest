import React, { useState } from "react";
import '../styles/main.css';
import useSmallScreen from "../hooks/useSmallScreen";
import arrow from '../img/footer-arrow.svg'

function Footer() {
  const [openSection, setOpenSection] = useState(null);
  const isMobile = useSmallScreen(1024);

  const toggleSection = (sectionName) => {
    if (isMobile) {
      setOpenSection((prev) => (prev === sectionName ? null : sectionName));
    }
  };

  return (
    <footer className="footer">
      <div className="footer-sections main-padding">
        <div className={`footer-section ${openSection === 'links' ? 'open' : ''} ${!isMobile ? 'always-open' : ''}`}>
          <h3 className="footer-title" onClick={() => toggleSection('links')}>Useful Links
            {isMobile && (
              <img src={arrow} alt="arrow" width={24} height={24} />
            )}
          </h3>
          <ul className="footer-content">
            <li><a href="#privacy">Privacy Policy</a></li>
            <li><a href="#terms">Terms & Conditions</a></li>
            <li><a href="#support">Support</a></li>
          </ul>
        </div>
        <div className={`footer-section ${openSection === 'company' ? 'open' : ''} ${!isMobile ? 'always-open' : ''}`}>
          <h3 className="footer-title" onClick={() => toggleSection('company')}>Company
            {isMobile && (
              <img src={arrow} alt="arrow" width={24} height={24} />
            )}</h3>
          <ul className="footer-content">
            <li><a href="#AboutUs">About Us</a></li>
            <li><a href="#careers">Careers</a></li>
            <li><a href="#partners">Partners</a></li>
          </ul>
        </div>
        <div className={`footer-section ${openSection === 'fast' ? 'open' : ''} ${!isMobile ? 'always-open' : ''}`}>
          <h3 className="footer-title" onClick={() => toggleSection('fast')}>Fast Links
            {isMobile && (
              <img src={arrow} alt="arrow" width={24} height={24} />
            )}</h3>
          <ul className="footer-content">
            <li><a href="/">Home</a></li>
            <li><a href="#Products">Products</a></li>
            <li><a href="#Blog">Blog</a></li>
            <li><a href="#Services">Services</a></li>
          </ul>
        </div>
        <div className="footer-socials">
          <h3 className="footer-title">Socials</h3>
          <a href="#" target="_blank">Facebook</a>
          <a href="#" target="_blank">Instagram</a>
          <a href="#" target="_blank">YouTube</a>
        </div>
      </div>
      <div className="footer-bottom">
        © {new Date().getFullYear()} Urban Nest. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer;