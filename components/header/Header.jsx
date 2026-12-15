
import { useState, useEffect, useRef } from 'react';
import './header.css';

function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  const lastScrollY = useRef(0);

  const handleToggle = () => {
    setIsOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const difference = currentScrollY - lastScrollY.current;

      // Keep navbar visible near the top
      if (currentScrollY < 100) {
        setIsVisible(true);
        lastScrollY.current = currentScrollY;
        return;
      }

      // Ignore tiny scroll movements
      if (Math.abs(difference) < 8) {
        return;
      }

      // Scrolling down
      if (difference > 0) {
        setIsVisible(false);
        setIsOpen(false);
      }

      // Scrolling up
      if (difference < 0) {
        setIsVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return ( 
    <header 
      className={`navbar ${
        isVisible ? 'navbar--visible' : 'navbar--hidden'
      }`}      
    >
      <div  data-aos="fade-down"
            data-aos-duration="1000"
            data-aos-delay="100"> 
        <div className="navbar-content">

          {/* Logo */}
          <a
            href="#home"
            className="logo"
            onClick={closeMenu}
          >
            <img
              src="/images/nadif-logo-white.png"
              style={{ width: 120 }}
              alt="Nadif"
            />
          </a>

          {/* Navigation Links */}
          <nav
            id="navigation-menu"
            className={`nav-menu ${isOpen ? 'show' : ''}`}
          >
            <ul className="nav-links">

              <li>
                <a
                  href="#home"
                  className="active"
                  onClick={closeMenu}
                >
                  Home
                </a>
              </li>

              <li>
                <a href="#blog" onClick={closeMenu}>
                  Blog
                </a>
              </li>

              <li>
                <a href="#shop" onClick={closeMenu}>
                  Shop
                </a>
              </li>

              <li>
                <a href="#about" onClick={closeMenu}>
                  About
                </a>
              </li>

              <li>
                <a href="#contact" onClick={closeMenu}>
                  Contact
                </a>
              </li>

            </ul>
          </nav>

          {/* Shop Button */}
          <a
            href="#get-started"
            className="nav-button"
            onClick={closeMenu}
          >
            Shop Supplies
          </a>

          {/* Burger Button */}
          <button
            className={`burger ${isOpen ? 'open' : ''}`}
            onClick={handleToggle}
            aria-label="Toggle navigation"
            aria-expanded={isOpen}
            aria-controls="navigation-menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

        </div>
      </div>
    </header>
  );
}

export default Header;
