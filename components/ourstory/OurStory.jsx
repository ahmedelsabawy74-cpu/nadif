import './ourstory.css';

function OurStory() {
  return (
    <section className="story" id='about'>
      <div className="container" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="100">
        <div className="content">

          <div className="boxes">

            <div className="box">
              <img
                src="/images/solutions-under-sink.jpg"
                alt="Cleaning products under the sink"
              />

              <h5>Easy to Reach For</h5>

              <p>
                Comfortable grips and easy-to-use spray triggers make quick
                cleanups feel like less of a chore.
              </p>
            </div>

            <div className="box special">
              <img
                src="/images/collection-kitchen-bathroom (1).jpg"
                alt="Cleaning products for different surfaces"
              />

              <h5>A Fit for Each Surface</h5>

              <p>
                Clear labels help you choose the right cleaner for everything
                from sealed counters to shower tile.
              </p>
            </div>

            <div className="box">
              <img
                src="/images/collection-cleaning-tools (1).jpg"
                alt="Reusable cleaning tools"
              />

              <h5>Tools You Can Wash</h5>

              <p>
                Rinse out scrub brushes and wash microfiber cloths so they’re
                ready for the next mess.
              </p>
            </div>

          </div>


          <div className="picture">

            <div className="title">
              <span>OUR STORY</span>

              <h2>Made for the Way</h2>

              <h3>You Clean at Home</h3>
            </div>

            <img
              src="/images/story-laundry-shelf.jpg"
              alt="A clean laundry room with cleaning products"
            />

          </div>

        </div>
      </div>
    </section>
  );
}

export default OurStory;