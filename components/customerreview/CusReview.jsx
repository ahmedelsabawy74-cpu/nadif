
import './cusreview.css';


function CusReview() {
  return (
    <section className="customer">
      <div className="container">

        <div className="title" data-aos="fade-up" data-aos-duration="1500" data-aos-delay="600">
            <p>Customer Stories</p>
            <h2>How Nadif Fits</h2>
            <h3>Into Real Routines</h3>
        </div>

        <div className="reviews" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="100">

            <div className="review">
                <p>"I keep the citrus spray by the sink. 
                It makes it easy to wipe up the coffee drips before they dry."
                </p>

                <div className="info">
                    <div className="text">
                        <span>JM</span>
                        <h3>Julia Moreno</h3>
                        <p>Surface Cleaners</p>
                    </div>
                    <i></i>
                </div>
            </div>

            

            <div className="review">
                <p>“I switched to the unscented detergent for our towels.
                     I like that they come out of the wash without a perfume smell.
                </p>

                <div className="info">
                    <div className="text">
                        <span>DP</span>
                        <h3>Daniel Park</h3>
                        <p>Laundry Care</p>
                    </div>
                    <i></i>
                </div>
            </div>


            <div className="review">
                <p>“I use one microfiber cloth on the bathroom mirror and keep another in the kitchen. 
                    They’re easy to tell apart in the laundry.”
                </p>

                <div className="info">
                    <div className="text">
                        <span>AF</span>
                        <h3>Avery Foster</h3>
                        <p>Cleaning Tools</p>
                    </div>
                    <i></i>
                </div>
            </div>


        </div>

      </div>

    </section>
  )
}

export default CusReview
