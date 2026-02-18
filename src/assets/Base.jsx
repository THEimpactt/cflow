import React, { useState, useRef, useEffect } from 'react';
import cflow from './cflow.png';
import cups from './hero.webp';
import './Base.css';

import espresso from './expresso.webp';
import cappuccino from './cappuccino.webp';
import latte from './latte.webp';
import americano from './americano.webp';
import flatWhite from './whitecoffee.webp';
import affogato from './affogatto.webp';
import icedLatte from './icedlatte.webp';
import icedAmericano from './icedamericano.webp';
import icedMocha from './icedmocha.webp';
import icedRosedLatte from './icedrosedlatte.webp';
import caramelFrappe from './caremalfrappe.webp';
import choclateFrappe from './choclatefrappe.webp';
import vanillaFrappe from './vanillafrappe.webp';
import hazelnutFrappe from './hazelnutfrappe.webp';
import MENUone from './Menu.webp';
import MENUtwo from './Menu1.webp';

const CATEGORIES = ['hot', 'cold', 'blended'];
const LABELS = { hot: 'Hot Brew', cold: 'Cold Brew', blended: 'Blended' };

export default function Base() {
  const [activeCategory, setActiveCategory] = useState('hot');
  const [pillStyle, setPillStyle] = useState({ left: 0, width: 0 });
  const categoryRef = useRef(null);
  const btnRefs = useRef({});

  // Measure and position the pill whenever activeCategory changes
  useEffect(() => {
    const activeBtn = btnRefs.current[activeCategory];
    const container = categoryRef.current;
    if (!activeBtn || !container) return;

    const containerRect = container.getBoundingClientRect();
    const btnRect = activeBtn.getBoundingClientRect();

    setPillStyle({
      left: btnRect.left - containerRect.left,
      width: btnRect.width,
    });
  }, [activeCategory]);

  // Also re-measure on resize so it doesn't drift
  useEffect(() => {
    const handleResize = () => {
      const activeBtn = btnRefs.current[activeCategory];
      const container = categoryRef.current;
      if (!activeBtn || !container) return;

      const containerRect = container.getBoundingClientRect();
      const btnRect = activeBtn.getBoundingClientRect();

      setPillStyle({
        left: btnRect.left - containerRect.left,
        width: btnRect.width,
      });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [activeCategory]);

  const menuContent = {
    hot: {
      title: "Hot Brew Collection",
      items: [
        { name: "Espresso", image: espresso },
        { name: "Cappuccino", image: cappuccino },
        { name: "Latte", image: latte },
        { name: "Americano", image: americano },
        { name: "Flat White", image: flatWhite },
        { name: "Affogato", image: affogato },
      ]
    },
    cold: {
      title: "Cold Brew Collection",
      items: [
        { name: "Iced Latte", image: icedLatte },
        { name: "Iced Americano", image: icedAmericano },
        { name: "Iced Mocha", image: icedMocha },
        { name: "Iced Rosed Latte", image: icedRosedLatte },
      ]
    },
    blended: {
      title: "Blended Collection",
      items: [
        { name: "Caramel Frappe", image: caramelFrappe },
        { name: "Chocolate Frappe", image: choclateFrappe },
        { name: "Vanilla Frappe", image: vanillaFrappe },
        { name: "Hazelnut Frappe", image: hazelnutFrappe },
      ]
    }
  };

  const scrollToMenu = () => {
    const menuSection = document.querySelector('.full-menu');
    if (menuSection) {
      menuSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="container">
      {/* Navigation */}
      <nav className="nav">
        <img src={cflow} alt="CFlow Coffee Logo" className="nav__logo" />
      </nav>
      
      {/* Hero Section */}
      <header className="hero">
        <img className="hero__image" src={cups} alt="Artisanal coffee cups" />
        <p className="hero__motto">Community | Culture | Coffee</p>
        <button className="hero__btn" onClick={scrollToMenu} aria-label="Explore our menu">
          Explore Menu
        </button>
      </header>
      
      {/* Category Selection */}
      <section className="main">
        <div className="category" ref={categoryRef}>
          {/* Sliding pill — sits behind buttons via z-index */}
          <div
            className="category__pill"
            style={{
              left: pillStyle.left,
              width: pillStyle.width,
            }}
          />

          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              ref={(el) => (btnRefs.current[cat] = el)}
              className={`category__btn ${activeCategory === cat ? 'category__btn--active' : ''}`}
              onClick={() => setActiveCategory(cat)}
              aria-pressed={activeCategory === cat}
              aria-label={`Show ${LABELS[cat]} drinks`}
            >
              {LABELS[cat]}
              <span className="category__dot" />
            </button>
          ))}
        </div>
      </section>

      {/* Menu Content */}
      <section className="menu">
        <h2 className="menu__title">{menuContent[activeCategory].title}</h2>
        <div className="menu__grid">
          {menuContent[activeCategory].items.map((item, index) => (
            <article key={index} className="menu__item">
              <div className="menu__item-image-wrapper">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="menu__item-image"
                  loading="lazy"
                />
                <div className="menu__item-overlay"></div>
              </div>
              <h3 className="menu__item-name">{item.name}</h3>
            </article>
          ))}
        </div>

        {/* Full Menu Section */}
        <div className="full-menu">
          <h2 className="full-menu__title">Our Full Menu</h2>
          <div className="full-menu__images">
            <img 
              src={MENUone} 
              alt="CFlow menu page 1" 
              className="full-menu__image"
              loading="lazy"
            />
            <img 
              src={MENUtwo} 
              alt="CFlow menu page 2" 
              className="full-menu__image"
              loading="lazy"
            />
          </div>
        </div>

        {/* Location Section */}
        <div className="location">
          <h2 className="location__title">Visit Us</h2>
          <address className="location__address">
            <p className="location__text">
              Commercial Market, Gate No. 2, Garden Town, Dera Ghazi Khan 32200
            </p>
          </address>
          <div className="location__map">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3453.8461762610054!2d70.65103727423296!3d30.041270618723452!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x393ab1c16181c483%3A0x3714cd51d985928a!2scFlow!5e0!3m2!1sen!2s!4v1771158700243!5m2!1sen!2s" 
              width="100%" 
              height="450" 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="CFlow Coffee location map"
              className="location__iframe"
            ></iframe>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer__content">
          <div className="footer__brand">
            <img src={cflow} alt="CFlow Coffee" className="footer__logo" />
            <p className="footer__tagline">Community | Culture | Coffee</p>
          </div>

          <div className="footer__info">
            <div className="footer__section">
              <h3 className="footer__heading">Location</h3>
              <address className="footer__address">
                Commercial Market, Gate No. 2,<br />
                Garden Town, Dera Ghazi Khan 32200
              </address>
            </div>

            <div className="footer__section">
              <h3 className="footer__heading">Contact</h3>
              <a href="tel:+923356041004" className="footer__contact-item">
                <svg className="footer__icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
                <span>0335 6041004</span>
              </a>
            </div>

            <div className="footer__section">
              <h3 className="footer__heading">Follow Us</h3>
              <div className="footer__social">
                <a 
                  href="https://www.instagram.com/cflow.pk/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="footer__social-link"
                  aria-label="Follow us on Instagram"
                >
                  <svg className="footer__icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                  <span>Instagram</span>
                </a>
                <a 
                  href="https://www.tiktok.com/@cflowshop" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="footer__social-link"
                  aria-label="Follow us on TikTok"
                >
                  <svg className="footer__icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                  </svg>
                  <span>TikTok</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copyright">© 2026 CFlow Coffee. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}