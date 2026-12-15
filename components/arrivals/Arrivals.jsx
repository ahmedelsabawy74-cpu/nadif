
import './arrivals.css';

const imagePath = (name) =>
  `${import.meta.env.BASE_URL}images/${name}`;

function Arrivals() {
  return (
    <section className="arrivals" id="blog">
      <div className="container">

        <div
          className="top"
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-delay="100"
        >
          <div className="text">
            <h2>New Arrivals</h2>
            <h3>For the Cleaning Cupboard</h3>
          </div>

          <button className="btn">Browse New Arrivals</button>
        </div>

        <div className="cards">

          <div
            className="card"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay="100"
          >
            <div className="image">
              <img
                src={imagePath('mesh-laundry-bag-set.png')}
                alt="Mesh Laundry Bag Set"
              />
            </div>

            <div className="info">
              <span>Laundry Care</span>
              <p>Mesh Laundry Bag Set</p>
              <p>$10.99</p>
            </div>
          </div>

          <div
            className="card"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay="200"
          >
            <div className="image">
              <img
                src={imagePath('glass-shower-squeegee.png')}
                alt="Glass Shower Squeegee"
              />
            </div>

            <div className="info">
              <span>Kitchen & Bathroom</span>
              <p>Glass Shower Squeegee</p>
              <p>$12.99</p>
            </div>
          </div>

          <div
            className="card"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay="400"
          >
            <div className="image">
              <img
                src={imagePath('angled-grout-brush-1024x683 (1).png')}
                alt="Angled Grout Brush"
              />
            </div>

            <div className="info">
              <span>Cleaning Tools</span>
              <p>Angled Grout Brush</p>
              <p>$5.99</p>
            </div>
          </div>

          <div
            className="card"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay="600"
          >
            <div className="image">
              <img
                src={imagePath('streak-free-glass-cleaner.png')}
                alt="Streak-Free Glass Cleaner"
              />
            </div>

            <div className="info">
              <span>Surface Cleaners</span>
              <p>Streak-Free Glass Cleaner</p>
              <p>$6.99</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Arrivals;
