
import './contact.css';

function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you! Your message is ready.');
  };

  return (
    <section className="contact" id='contact'>

      {/* Contact Header */}
      <div className="contact-header">
        <div className="container">
          <div className="contact-header-content">

            <div className="contact-intro" data-aos="fade-down" data-aos-duration="1000" data-aos-delay="100">
              <span className="contact-label">
                CONTACT NADIF
              </span>

              <h1>How can we help?</h1>

              <p>
                Ask about a product, choosing a cleaner for a
                surface, or caring for the tools you use every day.
              </p>
            </div>

            <div className="contact-info" data-aos="fade-down" data-aos-duration="1000" data-aos-delay="100">

              <div className="contact-info-item">
                <h3>Email</h3>
                <a href="mailto:hello@nadif.example">
                  hello@nadif.example
                </a>
              </div>

              <div className="contact-info-item">
                <h3>Phone</h3>
                <a href="tel:+12025550147">
                  +1 (202) 555-0147
                </a>
              </div>

            </div>

          </div>
        </div>
      </div>

      {/* Contact Form and Map */}
      <div className="container">
        <div className="contact-main " data-aos="fade-up" data-aos-duration="1000" data-aos-delay="100">

          {/* Form */}
          <div className="contact-form-box">

            <h2>Send a message</h2>

            <p className="contact-form-description">
              Share a few details and a way for us to reach you.
            </p>

            <form onSubmit={handleSubmit}>

              <div className="form-row">

                <div className="form-group">
                  <label htmlFor="contact-name">
                    Full Name <span>*</span>
                  </label>

                  <input
                    type="text"
                    id="contact-name"
                    name="name"
                    placeholder="Your name"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="contact-email">
                    Email Address <span>*</span>
                  </label>

                  <input
                    type="email"
                    id="contact-email"
                    name="email"
                    placeholder="Your email"
                    required
                  />
                </div>

              </div>

              <div className="form-group">
                <label htmlFor="contact-subject">
                  Subject
                </label>

                <input
                  type="text"
                  id="contact-subject"
                  name="subject"
                  placeholder="How can we help?"
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-message">
                  Message <span>*</span>
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Tell us a little more."
                  required
                ></textarea>
              </div>

              <button type="submit" className="contact-submit">
                SEND MESSAGE
              </button>

            </form>
          </div>

          {/* Find Us */}
          <div className="contact-map-box">

            <h2>Find us</h2>

            <div className="contact-map">
              <iframe
                title="Nadif location map"
                src="https://maps.google.com/maps?q=New%20York&t=&z=13&ie=UTF8&iwloc=&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>

              <a
                href="https://www.google.com/maps/search/?api=1&query=New+York"
                target="_blank"
                rel="noreferrer"
                className="map-link"
              >
                Open in Maps <span>↗</span>
              </a>
            </div>

            <div className="contact-address">
              <h3>Address</h3>

              <p>
                123 Example Street, Sample City, CA 90000,
                United States
              </p>
            </div>

          </div>

        </div>

        {/* Additional Details */}
        <div className="contact-details">

          <h2>A little detail helps</h2>

          <p>
            Tell us what you're cleaning and the material
            you're working with. That helps us point you
            toward the right option.
          </p>

        </div>
      </div>

    </section>
  );
}

export default Contact;
