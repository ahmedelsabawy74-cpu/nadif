
import { ArrowUpRight } from 'lucide-react';
import './collection.css';

function Collections() {
  return (
    <section className="collection" id="shop">
      <div className="container" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="100">
        <h2>
          Shop by <span>Collection</span>
        </h2>

        <div className="items">
          <div className="box">
            <img
              src="/images/collection-surface-cleaners.jpg"
              alt="Surface cleaners"
            />

            <div className="info">
              <div className="text">
                <p>Surface Cleaners</p>
                <span>Sprays and wipes</span>
              </div>

              <span className="arrow-icon one">
                <ArrowUpRight size={22} strokeWidth={1.8} />
              </span>
            </div>
          </div>

          <div className="three-cards">
            <div className="card">
              <img
                src="/images/collection-laundry-care.jpg"
                alt="Laundry care"
              />

              <div className="info">
                <div className="text">
                  <p>Laundry Care</p>
                  <span>Detergents and boosters</span>
                </div>

                <span className="arrow-icon">
                  <ArrowUpRight size={22} strokeWidth={1.8} />
                </span>
              </div>
            </div>

            <div className="card-two">
              <img
                src="/images/collection-cleaning-tools.jpg"
                alt="Cleaning tools"
              />

              <div className="info">
                <div className="text">
                  <p>Cleaning Tools</p>
                  <span>Brushes and cloths</span>
                </div>

                <span className="arrow-icon">
                  <ArrowUpRight size={22} strokeWidth={1.8} />
                </span>
              </div>
            </div>

            <div className="card-two three">
              <img
                src="/images/collection-kitchen-bathroom.jpg"
                alt="Kitchen and bathroom cleaning"
              />

              <div className="info">
                <div className="text">
                  <p>Kitchen &amp; Bathroom</p>
                  <span>Sink, tile, and stovetop care</span>
                </div>

                <span className="arrow-icon">
                  <ArrowUpRight size={22} strokeWidth={1.8} />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Collections;
