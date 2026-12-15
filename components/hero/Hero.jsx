import './hero.css'

function Hero() {
  return (
    <>
    <section className="hero-section">
        <div className="container">
            <h1 data-aos="zoom-in"
                data-aos-duration="1300"
                data-aos-delay="200">
                CLEAN LIVING
            </h1>
        </div>
    </section>
    <section className='bottom-hero'>
    <div className="container"  data-aos="fade-up" data-aos-duration="1300" data-aos-delay="200">
            <h2>A Fresh Start For Every Room</h2>
            <div className="box">
                <div className="item">
                    <span>Wipe Down</span>
                    <p>Surface Cleaners</p>
                </div>
                <div className="item">
                    <span>Wipe Down</span>
                    <p>Surface Cleaners</p>
                </div>
                <div className="item">
                    <span>Wipe Down</span>
                    <p>Surface Cleaners</p>
                </div>
                <button className='btn'>Shop Now</button>
            </div>
        </div>
    </section>
    </>
  )
}

export default Hero
