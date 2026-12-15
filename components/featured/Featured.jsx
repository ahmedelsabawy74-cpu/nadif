import './featured.css'

function Featured() {
  return (
    <section className='features'>
      <div className="container" >
        <div className="title" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="100">

          <div className="text">
            <span>Featured Deals</span>
            <h2>Stock Up on</h2>
            <h2>Everyday Favorites</h2>
          </div>
          <a href="#">See What’s New</a>
        </div>

        <div className="cards">

          <div className="card" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="250">
            <div className="image">
              <img 
                src="/public/images/citrus-counter-spray.png" 
                alt="" 
              />
              </div>
              <div className="info">

                <p>Surface Cleaners <span>/ Sale</span></p>
                <h3>Citrus Counter Spray</h3>

                <div class="price">
                  <div>
                    <del>$9.99</del>
                    <span>$7.99</span>
                  </div> 
                  <button className='btn'>View Product</button>
                </div>

              </div>
          </div>


          <div className="card" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="400">
            <div className="image">
              <img 
                src="/public/images/unscented-laundry-detergent.png" 
                alt="" 
              />
              </div>
              <div className="info">

                <p>Laundry Care <span>/ Sale</span></p>
                <h3>Unscented Laundry Detergent</h3>

                <div class="price">
                  <div>
                    <del>$16.99</del>
                    <span>$13.99</span>
                  </div> 
                  <button className='btn'>View Product</button>
                </div>

              </div>
          </div>


          <div className="card" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="600">
            <div className="image">
              <img 
                src="/public/images/everyday-microfiber-cloths-1024x683.png" 
                alt="" 
              />
              </div>
              <div className="info">

                <p>Cleaning Tools <span>/ Sale</span></p>
                <h3>Everyday Microfiber Cloths</h3>

                <div className="price">
                  <div>
                    <del>$11.99</del>
                    <span>$8.99</span>
                  </div> 
                  <button className='btn'>View Product</button>
                </div>

              </div>
          </div>


          <div className="card"data-aos="fade-up" data-aos-duration="1000" data-aos-delay="800">
            <div className="image">
              <img 
                src="/public/images/daily-shower-cleaner.png" 
                alt="" 
              />
              </div>
              <div className="info">

                <p>Kitchen & Bathroom <span>/ Sale</span></p>
                <h3>Daily Shower Cleaner</h3>

                <div className="price">
                  <div>
                    <del>$8.99</del>
                    <span>$6.99</span>
                  </div> 
                  <button className='btn'>View Product</button>
                </div>

              </div>
          </div>



        </div>

      </div>
    </section>
  )
}

export default Featured;
