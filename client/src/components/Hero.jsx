import React from 'react';
import '../styles/Hero.css';

const Hero = () => {
    return (
        <section className="hero" id="home">
            <div className="hero-content">
                <div className="brand-tag">★ <span className="neon-text">EST. 2026</span></div>
                
                <h1 className="hero-title">
                    FORGE YOUR <br />
                    <span className="outline-text">LEGACY</span>
                </h1>
                
                <h2 className="creative-subline">
                    STOP DEBATING. <br className="mobile-break" />
                    <span className="glitch-text">START DOMINATING.</span>
                </h2>
                
                <p className="hero-description">
                    Welcome to Beast Fitness Unisex Gym, where every body and every goal 
                    matters. Train stronger, move better, and push past your limits together.
                </p>
                
                <div className="button-wrapper">
                    <button className="btn-creative-join">
                        <span>GET STARTED — IT'S FREE</span>
                        <div className="btn-blob"></div>
                    </button>
                </div>
            </div>

            <div className="hero-dots">
                <span className="dot active"></span>
                <span className="dot"></span>
                <span className="dot"></span>
                <span className="dot"></span>
            </div>
        </section>
    );
};

export default Hero;