import './Work.css'
import React from 'react'

const Work = () => {
  return (
   <>
   <section id="work">
    <div className="container">
      <div className="row">
        <div className="col-lg-4">
          <div className="work-left-wrapper">
            <h5>How we work</h5>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.</p>
            <h6>View Pricing<span><i className="fa-solid fa-arrow-right"></i></span></h6>

          </div>
        </div>
        <div className="col-lg-1">

        </div>
        <div className="col-lg-3">
          <div className="box">
            <img src="images/pointer_1.png" alt="#pointer1" />
            <h5>Strategy</h5>
            <p>Euismod faucibus turpis eu gravida mi. Pellentesque et velit aliquam .</p>
          </div>
          <div className="box">
            <img src="images/pointer_3.png" alt="#pointer3" />
            <h5>Design</h5>
            <p>Euismod faucibus turpis eu gravida mi. Pellentesque et velit aliquam .</p>
          </div>
        </div>
        <div className="col-lg-3">
          <div className="box">
            <img src="images/pointer_2.png" alt="#pointer2" />
            <h5>Wireframing</h5>
            <p>Euismod faucibus turpis eu gravida mi. Pellentesque et velit aliquam .</p>
          </div>
          <div className="box">
            <img src="images/pointer_4.png" alt="#pointer4" />
            <h5>Development</h5>
            <p>Euismod faucibus turpis eu gravida mi. Pellentesque et velit aliquam .</p>
          </div>
        </div>

      </div>
    </div>
  </section>
   </>
  )
}

export default Work