import React from 'react'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import "../Components/CSS/About.css";

const About = () => {
  return (
    <>
    <Header/>

    <div className='about-container'>
      <h1>About Us</h1>

      <p>
          Welcome to our E-commerce website. We provide high quality products
        at affordable prices. Our goal is to deliver the best shopping
        experience to our customers.
      </p>

      <div className='about-box'>
        <div className='about-card'>
          <h2> our Mission</h2>
          <p>
             To provide the best products with fast delivery and excellent
            customer support.
          </p>
        </div>

        <div className='about-card'>
          <h2> our vission</h2>
          <p>
            To become one of the top online shopping platforms in India.
          </p>
        </div>
        <div className="about-card">
          <h2> Contact</h2>
          <p>Email: mrkhan79058@gmail.com</p>
        </div>
      </div>


    </div>
    <Footer/>
   
    </>
  )
}

export default About