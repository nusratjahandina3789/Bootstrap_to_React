import './Banner.css'
import React from 'react'

const Banner = () => {
  return (
    <>
     <section id="banner">
    <div className="container">
      <div className="row">
        <div className="col-lg-5">
          <div className="banner-left-wrapper">
            <h1>Building stellar websites for early startups</h1>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.</p>
            <div className="banner-buttons d-flex">
              <button className="button-one">
                View our work
              </button>
              <button className="button-two">
                <h5>View Pricing<span><i className="fa-solid fa-arrow-right"></i></span></h5>
              </button>
            </div>
          </div>
        </div>
        <div className="col-lg-7">
          <div className="banner-img">
            <img src="images/banner.png" alt="#banner" />
          </div>

        </div>
      </div>
    </div>
  </section>
    </>
  )
}

export default Banner