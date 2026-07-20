/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [currentMenu, setCurrentMenu] = useState<'main' | 'media'>('main');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 200) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleMenuClick = (targetId?: string) => {
    setMenuOpen(false);
    if (!targetId) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="gta-landing-page" id="gta-landing-page">
      {/* Header Section */}
      <header className={`gta-header ${scrolled ? 'scrolled' : ''}`} id="gta-header">
        <div className="header-logo" id="header-logo">
          <svg viewBox="0 0 60 40" className="vi-logo" fill="white" id="vi-logo-svg">
            <polygon points="0,0 12,0 22,26 32,0 44,0 28,40 16,40" />
            <rect x="49" y="0" width="11" height="40" />
          </svg>
        </div>
        <div className="header-right" id="header-right">
          {scrolled && (
            <a href="#" className="header-preorder-btn" id="header-preorder-btn">Pre-Order Now</a>
          )}
          <button 
            className="header-menu-btn" 
            id="header-menu-btn" 
            aria-label="Menu"
            onClick={() => {
              setCurrentMenu('main');
              setMenuOpen(true);
            }}
          >
            <span className="menu-bar"></span>
            <span className="menu-bar"></span>
          </button>
        </div>
      </header>

      {/* Hero Main Section */}
      <section className="gta-hero" id="gta-hero">
        <div className="hero-container" id="hero-container">
          {/* Cover Art Collage Wrapper */}
          <div className="cover-art-wrapper" id="cover-art-wrapper">
            <img 
              src="https://www.rockstargames.com/VI/_next/static/media/Official_Cover_Art_landscape.12.uu2irr.2_a.jpg?akim=1&imdensity=1&imwidth=1920" 
              alt="GTA VI Official Cover Art" 
              className="cover-art-img" 
              id="cover-art-image"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Info Bar beneath the image */}
          <div className="hero-info-bar" id="hero-info-bar">
            {/* Column 1: Release Info */}
            <div className="info-col release-info" id="release-info-col">
              <span className="coming-label" id="coming-label">COMING</span>
              <span className="release-date" id="release-date">NOVEMBER 19, 2026</span>
            </div>

            {/* Column 2: CTA Button */}
            <div className="info-col cta-container" id="cta-container-col">
              <a href="#" className="btn-preorder" id="btn-preorder">Pre-Order Now</a>
            </div>

            {/* Column 3: Platform Logos */}
            <div className="info-col platform-logos" id="platform-logos-col">
              {/* PS5 Logo Row */}
              <div className="logo-row ps5-logo" id="ps5-logo-row">
                <img 
                  className="ps5-logo-icon" 
                  src="https://static0.thegamerimages.com/wordpress/wp-content/uploads/2020/01/Playstation-logo-1.jpg?w=1600&h=900&fit=crop" 
                  alt="PlayStation 5 Logo" 
                  id="ps5-svg"
                  style={{ objectFit: 'cover', borderRadius: '4px' }}
                  referrerPolicy="no-referrer"
                />
                <span className="ps5-text" id="ps5-text">PS5</span>
              </div>
              
              {/* Xbox Logo Row */}
              <div className="logo-row xbox-logo" id="xbox-logo-row">
                <img 
                  className="xbox-logo-icon" 
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Xbox_app_logo.svg/960px-Xbox_app_logo.svg.png?_=20220212004239" 
                  alt="Xbox Logo" 
                  id="xbox-svg"
                  style={{ objectFit: 'cover', borderRadius: '50%' }}
                  referrerPolicy="no-referrer"
                />
                <span className="xbox-text" id="xbox-text">XBOX SERIES XS</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Down Chevron at the bottom of hero */}
        <div className="hero-scroll-indicator" id="hero-scroll-indicator">
          <svg className="scroll-arrow" viewBox="0 0 24 24" fill="none" stroke="#fca3b5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" id="chevron-down-svg">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </div>
      </section>

      {/* Character Showcase Section */}
      <section className="gta-showcase" id="gta-showcase">
        <div className="showcase-img-container" id="showcase-img-container">
          <img 
            src="https://www.rockstargames.com/VI/_next/static/media/desktop.0iky3x6.hl8fo.jpg?akim=1&imdensity=1&imwidth=1920" 
            alt="Lucia and Jason Leaning on Sports Car" 
            className="showcase-bg-img" 
            id="showcase-bg-image"
            referrerPolicy="no-referrer"
          />
          <div className="showcase-overlay" id="showcase-overlay"></div>
        </div>
      </section>

      {/* Ultimate Edition Section */}
      <section className="gta-ultimate" id="gta-ultimate">
        {/* Palm Leaf Silhouettes */}
        <div className="palm-leaves-left" id="palm-leaves-left">
          <svg viewBox="0 0 100 100" fill="currentColor" className="palm-svg" id="palm-svg-left">
            <path d="M0,100 C15,85 35,75 60,75 C55,65 45,55 30,50 C45,52 60,58 70,68 C68,52 60,38 45,30 C58,35 70,45 76,58 C72,40 62,24 48,15 C62,22 74,34 78,48 C72,30 60,15 45,5 C58,12 68,22 72,35 C65,18 53,5 38,0 C52,5 64,15 67,28 C58,12 44,2 28,0 C42,4 52,12 55,24 C45,10 30,2 15,0 C28,4 38,12 40,24 C30,10 15,4 0,4 C15,8 25,16 26,28 C16,16 4,12 0,12 C10,16 18,24 18,34 C10,24 2,22 0,22 C6,26 12,32 12,40 C6,32 2,32 0,32 C4,36 8,42 8,50" />
          </svg>
        </div>
        <div className="palm-leaves-right" id="palm-leaves-right">
          <svg viewBox="0 0 100 100" fill="currentColor" className="palm-svg" id="palm-svg-right">
            <path d="M100,100 C85,85 65,75 40,75 C45,65 55,65 70,50 C55,52 40,58 30,68 C32,52 40,38 55,30 C42,35 30,45 24,58 C28,40 38,24 52,15 C38,22 26,34 22,48 C28,30 40,15 55,5 C42,12 32,22 28,35 C35,18 47,5 62,0 C48,5 36,15 33,28 C42,12 56,2 72,0 C58,4 48,12 45,24 C55,10 70,2 85,0 C72,4 62,12 60,24 C70,10 85,4 100,4 C85,8 75,16 74,28 C84,16 96,12 100,12 C90,16 82,24 82,34 C90,24 98,22 100,22 C94,26 88,32 88,40 C94,32 98,32 100,32 C96,36 92,42 92,50" />
          </svg>
        </div>

        <div className="ultimate-container" id="ultimate-container">
          {/* Left Column: Ultimate Collage Box */}
          <div className="ultimate-left" id="ultimate-left-col">
            <div className="ultimate-collage-box" id="ultimate-collage-box"></div>
          </div>

          {/* Right Column: Ultimate Info Content */}
          <div className="ultimate-right" id="ultimate-right-col">
            <h2 className="ultimate-heading" id="ultimate-heading">
              ULTIMATE<br />EDITION
            </h2>
            <p className="ultimate-description" id="ultimate-description">
              An exclusive collection of items threaded across all aspects of Jason and Lucia's story.
            </p>
            <a href="#" className="btn-learn-more" id="btn-learn-more">
              Learn More
              <svg className="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" id="arrow-right-svg">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* Vintage Vice City Pack Section */}
      <section className="gta-vintage-pack" id="gta-vintage-pack">
        {/* Background Image with Overlay */}
        <div className="vintage-bg-wrapper" id="vintage-bg-wrapper">
          <img 
            src="https://www.rockstargames.com/VI/_next/static/media/VINTAGE_VICE_CITY_PACK_01.05zaof7o1uz.3.jpg?akim=1&imdensity=1&imwidth=1920" 
            alt="Vintage Vice City Pack" 
            className="vintage-bg-img" 
            id="vintage-bg-image"
            referrerPolicy="no-referrer"
          />
          <div className="vintage-overlay" id="vintage-overlay"></div>
        </div>

        <div className="vintage-container" id="vintage-container">
          <div className="vintage-content" id="vintage-content-block">
            <span className="vintage-tag" id="vintage-tag">PRE-ORDER BONUSES</span>
            <h2 className="vintage-heading" id="vintage-heading">
              VINTAGE<br />VICE CITY PACK
            </h2>
            <p className="vintage-description" id="vintage-description">
              Pre-order to get unique benefits that flash back to when the neon burned brightest.
            </p>
            <a href="#" className="btn-learn-more-vintage" id="btn-learn-more-vintage">
              Learn More
              <svg className="arrow-icon-vintage" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" id="arrow-vintage-svg">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* Standard Edition Section */}
      <section className="gta-standard-edition" id="gta-standard-edition">
        {/* Background Image with Overlay */}
        <div className="standard-bg-wrapper" id="standard-bg-wrapper">
          <img 
            src="https://www.rockstargames.com/VI/_next/static/media/desktop.00.5pzu2sm-z4.jpg?akim=1&imdensity=1&imwidth=1920" 
            alt="Grand Theft Auto VI Standard Edition" 
            className="standard-bg-img" 
            id="standard-bg-image"
            referrerPolicy="no-referrer"
          />
          <div className="standard-overlay" id="standard-overlay"></div>
        </div>

        <div className="standard-container" id="standard-container">
          <div className="standard-content" id="standard-content-block">
            <span className="standard-tag" id="standard-tag">GAME</span>
            <h2 className="standard-heading" id="standard-heading">
              Vice City, USA.
            </h2>
            <p className="standard-description" id="standard-description">
              Jason and Lucia have always known the deck is stacked against them. But when an easy score goes wrong, they find themselves on the darkest side of the sunniest place in America, in the middle of a criminal conspiracy stretching across the state of Leonida – forced to rely on each other more than ever if they want to make it out alive.
            </p>
            <a href="#" className="btn-learn-more-standard" id="btn-learn-more-standard">
              Learn More
              <svg className="arrow-icon-standard" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" id="arrow-standard-svg">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* Trailer Section */}
      <section className="gta-trailer-section" id="gta-trailer-section">
        {/* Background Image with Overlay */}
        <div className="trailer-bg-wrapper" id="trailer-bg-wrapper">
          <img 
            src="https://www.rockstargames.com/VI/_next/static/media/trailerDesktop.0uzwsiu0bz4qr.jpg?akim=1&imdensity=1&imwidth=1920" 
            alt="Grand Theft Auto VI Trailer 2" 
            className="trailer-bg-img" 
            id="trailer-bg-image"
            referrerPolicy="no-referrer"
          />
          <div className="trailer-overlay" id="trailer-overlay"></div>
        </div>

        <div className="trailer-container" id="trailer-container">
          <div className="trailer-content" id="trailer-content-block">
            <span className="trailer-tag" id="trailer-tag">VIDEOS</span>
            <h2 className="trailer-heading" id="trailer-heading">
              TRAILER 2
            </h2>
            <p className="trailer-description" id="trailer-description">
              The biggest, most immersive evolution of the Grand Theft Auto series yet.
            </p>
            <a href="#" className="btn-watch-trailer" id="btn-watch-trailer">
              <span className="play-icon-trailer" id="play-icon-trailer">▶</span>
              Watch Now
            </a>
          </div>
        </div>
      </section>

      {/* Only in Leonida Section */}
      <section className="gta-leonida-section" id="gta-leonida-section">
        {/* Background Image with Overlay */}
        <div className="leonida-bg-wrapper" id="leonida-bg-wrapper">
          <img 
            src="https://www.rockstargames.com/VI/_next/static/media/onlyInLeonidaDesktop.15y2n40f3axwo.jpg?akim=1&imdensity=1&imwidth=1920" 
            alt="Grand Theft Auto VI Only In Leonida" 
            className="leonida-bg-img" 
            id="leonida-bg-image"
            referrerPolicy="no-referrer"
          />
          <div className="leonida-overlay" id="leonida-overlay"></div>
        </div>

        <div className="leonida-container" id="leonida-container">
          <div className="leonida-content" id="leonida-content-block">
            <span className="leonida-tag" id="leonida-tag">PEOPLE & PLACES</span>
            <h2 className="leonida-heading" id="leonida-heading">
              ONLY IN LEONIDA
            </h2>
            <p className="leonida-description" id="leonida-description">
              Vice City, USA. The darkest side of the sunniest place in America.
            </p>
            <a href="#" className="btn-explore-leonida" id="btn-explore-leonida">
              Explore More
              <svg className="arrow-icon-leonida" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" id="arrow-leonida-svg">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* Media & Artwork Section */}
      <section className="gta-media-section" id="gta-media-section">
        {/* Background Image with Overlay */}
        <div className="media-bg-wrapper" id="media-bg-wrapper">
          <img 
            src="https://www.rockstargames.com/VI/_next/static/media/mediaDesktop.06xrr56h6f14r.jpg?akim=1&imdensity=1&imwidth=1920" 
            alt="Grand Theft Auto VI Media and Artwork" 
            className="media-bg-img" 
            id="media-bg-image"
            referrerPolicy="no-referrer"
          />
          <div className="media-overlay" id="media-overlay"></div>
        </div>

        <div className="media-container" id="media-container">
          <div className="media-content" id="media-content-block">
            <span className="media-tag" id="media-tag">DOWNLOADS</span>
            <h2 className="media-heading" id="media-heading">
              MEDIA & ARTWORK
            </h2>
            <p className="media-description" id="media-description">
              Download and share official videos, screenshots, and more.
            </p>
            <a href="#" className="btn-see-all-media" id="btn-see-all-media">
              See All
              <svg className="arrow-icon-media" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" id="arrow-media-svg">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="gta-footer" id="gta-footer">
        <div className="footer-vi-logo-wrapper" id="footer-vi-logo-wrapper">
          <img 
            src="https://www.rockstargames.com/VI/_next/static/media/vi.0hxa9~pf214xe.png?akim=1&imdensity=1&imwidth=420" 
            alt="Grand Theft Auto VI Logo" 
            className="footer-vi-logo" 
            id="footer-vi-logo"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Propaganda box */}
        <div className="propaganda-box" id="propaganda-box">
          <div className="propaganda-left" id="propaganda-left">
            <div className="propaganda-star-icon" id="propaganda-star-icon">
              {/* Authentic Rockstar Games Logo */}
              <img 
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTt7PVGrfAou7JxvZv-c1fEXBtr5hfrFN3Yd4YKPyDN9A&s" 
                alt="Rockstar Games Logo" 
                className="rockstar-star-r" 
                style={{ width: '32px', height: '32px', objectFit: 'cover', borderRadius: '6px' }} 
                id="rockstar-logo-svg"
                referrerPolicy="no-referrer"
              />
            </div>
            <span className="propaganda-title" id="propaganda-title">GET ROCKSTAR PROPAGANDA</span>
          </div>
          <div className="propaganda-right" id="propaganda-right">
            Get the latest game announcements, updates on special events and offers, and much more from Rockstar Games.
          </div>
        </div>

        {/* Social media links */}
        <div className="footer-socials" id="footer-socials">
          <a href="#" className="social-link" id="social-link-x" aria-label="X (formerly Twitter)">
            <svg viewBox="0 0 24 24" fill="currentColor" className="social-icon">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
          </a>
          <a href="#" className="social-link" id="social-link-instagram" aria-label="Instagram">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="social-icon">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
          </a>
          <a href="#" className="social-link" id="social-link-youtube" aria-label="YouTube">
            <svg viewBox="0 0 24 24" fill="currentColor" className="social-icon">
              <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.518 3.545 12 3.545 12 3.545s-7.518 0-9.388.507a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.87.507 9.388.507 9.388.507s7.518 0 9.388-.507a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
            </svg>
          </a>
          <a href="#" className="social-link" id="social-link-tiktok" aria-label="TikTok">
            <svg viewBox="0 0 24 24" fill="currentColor" className="social-icon">
              <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.05 1.62 4.2 1.22 1.4 3 2.2 4.85 2.32v3.89c-1.78-.02-3.53-.54-5.01-1.58-.19-.13-.37-.27-.55-.42v6.62c.03 2.24-.72 4.48-2.13 6.22-1.63 1.98-4.14 3.16-6.73 3.16-2.58 0-5.1-1.18-6.73-3.16C.33 19.5-.4 17.26-.37 15.02c.03-2.24.78-4.48 2.19-6.22 1.63-1.98 4.14-3.16 6.73-3.16.86 0 1.71.13 2.53.4V9.92c-.82-.28-1.7-.35-2.55-.18-1.46.28-2.73 1.22-3.4 2.54-.66 1.32-.69 2.92-.08 4.26a5.1 5.1 0 0 0 3.4 2.96c1.55.35 3.2-.01 4.48-.99 1.25-.97 1.94-2.5 1.92-4.11V.02z"/>
            </svg>
          </a>
          <a href="#" className="social-link" id="social-link-facebook" aria-label="Facebook">
            <svg viewBox="0 0 24 24" fill="currentColor" className="social-icon">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
          </a>
          <a href="#" className="social-link" id="social-link-twitch" aria-label="Twitch">
            <svg viewBox="0 0 24 24" fill="currentColor" className="social-icon">
              <path d="M11.571 4.714h1.715v5.143H11.57zm4.715 0H18v5.143h-1.714zM6 0L1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143l-3.428 3.428h-3.429l-3 3v-3H6.857V1.714h13.714Z"/>
            </svg>
          </a>
          <a href="#" className="social-link" id="social-link-discord" aria-label="Discord">
            <svg viewBox="0 0 24 24" fill="currentColor" className="social-icon">
              <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.094 13.094 0 0 1-1.873-.894.077.077 0 0 1-.008-.128c.126-.093.252-.19.372-.287a.075.075 0 0 1 .077-.011c3.92 1.793 8.18 1.793 12.061 0a.073.073 0 0 1 .078.009c.12.099.246.195.373.289a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.894.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.156-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.156 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.156-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.156 2.418z"/>
            </svg>
          </a>
        </div>

        {/* Footer Navigation */}
        <div className="footer-nav" id="footer-nav">
          <a href="#" className="footer-nav-link" id="footer-nav-link-corporate">Corporate</a>
          <a href="#" className="footer-nav-link" id="footer-nav-link-privacy">Privacy</a>
          <a href="#" className="footer-nav-link" id="footer-nav-link-cookie-settings">Cookie Settings</a>
          <a href="#" className="footer-nav-link" id="footer-nav-link-cookie-policy">Cookie Policy</a>
          <a href="#" className="footer-nav-link" id="footer-nav-link-legal">Legal</a>
          <a href="#" className="footer-nav-link" id="footer-nav-link-personal-info">Do Not Sell or Share My Personal Information</a>
        </div>

        {/* ESRB block */}
        <div className="esrb-block" id="esrb-block">
          <img 
            src="https://www.rockstargames.com/VI/_next/static/media/esrb.0k15g0b94ftr6.svg?akim=1&imdensity=1&imwidth=360" 
            alt="ESRB RP Rating Logo" 
            className="esrb-logo" 
            id="esrb-logo"
            referrerPolicy="no-referrer"
          />
          <div className="esrb-text" id="esrb-text">
            May contain content inappropriate for children. <br />
            Visit <a href="https://esrb.org" className="esrb-link" id="esrb-external-link" target="_blank" rel="noopener noreferrer">esrb.org</a> for rating information.
          </div>
        </div>
      </footer>

      {/* Rockstar Menu Overlay */}
      <div className={`gta-menu-overlay ${menuOpen ? 'open' : ''}`} id="gta-menu-overlay">
        {/* Left Panel */}
        <div className="menu-left-panel" id="menu-left-panel">
          {/* Top Left Header */}
          <div className="menu-left-header" id="menu-left-header">
            <img 
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTt7PVGrfAou7JxvZv-c1fEXBtr5hfrFN3Yd4YKPyDN9A&s" 
              alt="Rockstar Games Logo" 
              className="menu-rockstar-logo" 
              style={{ width: '32px', height: '32px', objectFit: 'cover', borderRadius: '6px' }} 
              id="menu-rockstar-logo"
              referrerPolicy="no-referrer"
            />
            <div className="menu-header-divider" id="menu-header-divider"></div>
            <span className="menu-header-title" id="menu-header-title">Grand Theft Auto VI</span>
          </div>

          {/* Centered VI Logo */}
          <div className="menu-vi-logo-container" id="menu-vi-logo-container">
            <img 
              src="https://www.rockstargames.com/VI/_next/static/media/vi.0hxa9~pf214xe.png?akim=1&imdensity=1&imwidth=420" 
              alt="Grand Theft Auto VI Logo" 
              className="menu-vi-logo" 
              id="menu-vi-logo-img"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Bottom Info bar */}
          <div className="menu-left-bottom" id="menu-left-bottom">
            <div className="menu-release-info" id="menu-release-info">
              <span className="menu-coming-label" id="menu-coming-label">COMING</span>
              <span className="menu-release-date" id="menu-release-date">NOVEMBER 19, 2026</span>
            </div>

            <button className="menu-preorder-btn" id="menu-preorder-btn" onClick={() => setMenuOpen(false)}>
              Pre-Order Now
            </button>

            <div className="menu-platforms" id="menu-platforms">
              <div className="menu-platform-item" id="menu-platform-ps5-item">
                <img 
                  className="menu-platform-icon" 
                  src="https://static0.thegamerimages.com/wordpress/wp-content/uploads/2020/01/Playstation-logo-1.jpg?w=1600&h=900&fit=crop" 
                  alt="PS5 Logo" 
                  style={{ objectFit: 'cover', borderRadius: '3px' }}
                  referrerPolicy="no-referrer"
                />
                <span>PS5</span>
              </div>
              <div className="menu-platform-item" id="menu-platform-xbox-item">
                <img 
                  className="menu-platform-icon" 
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Xbox_app_logo.svg/960px-Xbox_app_logo.svg.png?_=20220212004239" 
                  alt="Xbox Logo" 
                  style={{ objectFit: 'cover', borderRadius: '50%' }}
                  referrerPolicy="no-referrer"
                />
                <span>XBOX SERIES XS</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel */}
        <div className="menu-right-panel" id="menu-right-panel">
          {/* Header inside Right Panel */}
          <div className="menu-right-header" id="menu-right-header">
            {currentMenu === 'media' ? (
              <button className="menu-back-btn" id="menu-back-btn" onClick={() => setCurrentMenu('main')}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="back-arrow-icon" id="back-arrow-svg">
                  <line x1="19" y1="12" x2="5" y2="12"></line>
                  <polyline points="12 19 5 12 12 5"></polyline>
                </svg>
                <span>Back</span>
                <span className="menu-header-divider-thin">|</span>
                <span className="submenu-title">Media</span>
              </button>
            ) : (
              <div className="menu-header-spacer"></div>
            )}

            <button className="menu-close-btn" id="menu-close-btn" onClick={() => setMenuOpen(false)}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="close-icon" id="close-svg">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>

          {/* Navigation Items */}
          <div className="menu-items-container" id="menu-items-container">
            {currentMenu === 'main' ? (
              <ul className="menu-list" id="menu-list-main">
                <li className="menu-item active" style={{ animationDelay: '0.05s' }} id="menu-item-home">
                  <span onClick={() => handleMenuClick()}>HOME</span>
                </li>
                <li className="menu-item" style={{ animationDelay: '0.1s' }} id="menu-item-ultimate">
                  <span onClick={() => handleMenuClick('gta-ultimate')}>ULTIMATE EDITION</span>
                </li>
                <li className="menu-item" style={{ animationDelay: '0.15s' }} id="menu-item-leonida">
                  <span onClick={() => handleMenuClick('gta-vintage-pack')}>ONLY IN LEONIDA</span>
                </li>
                <li className="menu-item" style={{ animationDelay: '0.2s' }} id="menu-item-trailers">
                  <span onClick={() => handleMenuClick('gta-trailer-section')}>TRAILERS</span>
                </li>
                <li className="menu-item has-submenu" style={{ animationDelay: '0.25s' }} id="menu-item-media" onClick={() => setCurrentMenu('media')}>
                  <span>MEDIA</span>
                  <svg className="menu-arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" id="menu-item-arrow-svg">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </li>
              </ul>
            ) : (
              <ul className="menu-list" id="menu-list-media">
                <li className="menu-item active" style={{ animationDelay: '0.05s' }} id="submenu-item-featured">
                  <span onClick={() => handleMenuClick('gta-media-section')}>FEATURED</span>
                </li>
                <li className="menu-item" style={{ animationDelay: '0.1s' }} id="submenu-item-videos">
                  <span onClick={() => handleMenuClick('gta-trailer-section')}>VIDEOS</span>
                </li>
                <li className="menu-item" style={{ animationDelay: '0.15s' }} id="submenu-item-screenshots">
                  <span onClick={() => handleMenuClick('gta-showcase')}>SCREENSHOTS</span>
                </li>
                <li className="menu-item" style={{ animationDelay: '0.2s' }} id="submenu-item-artwork">
                  <span onClick={() => handleMenuClick('gta-media-section')}>ARTWORK</span>
                </li>
              </ul>
            )}
          </div>

          {/* Right Panel Footer */}
          <div className="menu-right-footer" id="menu-right-footer">
            <div className="menu-footer-lang" id="menu-footer-lang">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lang-globe-icon" id="globe-svg">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="2" y1="12" x2="22" y2="12"></line>
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
              </svg>
              <span className="lang-text">English</span>
              <svg viewBox="0 0 100 100" fill="currentColor" className="chevron-icon" id="lang-chevron-svg">
                <polygon points="50,20 90,80 10,80" />
              </svg>
            </div>

            <div className="menu-footer-motion" id="menu-footer-motion">
              <span className="motion-text">Motion</span>
              <svg viewBox="0 0 100 100" fill="currentColor" className="chevron-icon" id="motion-chevron-svg">
                <polygon points="50,20 90,80 10,80" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
