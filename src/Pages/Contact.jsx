import React from "react";
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import "../Components/CSS/Contact.css";

const Contact = () => {
  return (
    <>
    <Header/>
    <div className="contact-container">
      <h1>Contact Us</h1>

      <form className="contact-form">
        <input type="text" placeholder="Enter your name" />
        <input type="email" placeholder="Enter your email" />
        <textarea placeholder="Enter your message"></textarea>

        <button type="submit">Send Message</button>
      </form>
    </div>

    <Footer/>
    </>
  );
};

export default Contact;