
import './footer.css';


function Footer() {
  return (
    <>
    <section className='footer-img'>

      <div className='box' data-aos="fade-up" data-aos-duration="1000" data-aos-delay="500">
        <h1>A CLEAN SWEEP</h1>
      </div>

    </section>

      <footer className="site-footer">
      <div className="container">

        {/* Footer Main Content */}
        <div className="footer-content">

          {/* Brand */}
          <div className="footer-brand">
            <img
              src="/images/nadif-logo-white.png"
              alt="Nadif Logo"
              className="footer-logo"
            />

            <h2>Household Care</h2>

            <a href="#shop" className="footer-btn">
              Shop Cleaning Supplies
            </a>
          </div>

          {/* Shop Links */}
          <div className="footer-links">
            <h3>Shop</h3>

            <a href="#home">Home</a>
            <a href="#collections">Collections</a>
            <a href="#shop">Shop All</a>
            <a href="#new-arrivals">New Arrivals</a>
          </div>

          {/* About Links */}
          <div className="footer-links">
            <h3>About Nadif</h3>

            <a href="#story">Our Story</a>
            <a href="#support">Support</a>
            <a href="#contact">Contact</a>
            <a href="#faq">FAQ</a>
          </div>

          {/* Contact */}
          <div className="footer-contact">
            <h3>Get in Touch</h3>

            <p>
              Cleaning supplies for kitchens, bathrooms,
              laundry rooms, and the spaces in between.
            </p>

            <address>
              123 Example Street
              <br />
              Sample City, CA 90000
              <br />
              United States
            </address>

            <div className="contact-details">
              <a href="tel:+12025550147">
                +1 (202) 555-0147
              </a>

              <span>·</span>

              <a href="mailto:hello@nadif.example">
                hello@nadif.example
              </a>
            </div>

          </div>

        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">

          <p>
            Copyright © All Right Reserved
          </p>

          <div className="footer-bottom-links">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms & Conditions</a>
          </div>

        </div>

      </div>
    </footer>

    </>

  )
}

export default Footer
