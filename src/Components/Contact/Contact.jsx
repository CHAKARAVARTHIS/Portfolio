import React from 'react';
import './Contact.css';

export default function Contact() {
  return (
    <div>
      <div className="contact-section">
        <div className="contact-info">
          <h1>
            <span className="pink">L</span>
            <span className="pink">et's talk</span>
          </h1>
          <p>
            I'm currently avaliable to take on new projects, so feel free to send me a message about anything that you want me to work on. You can contact anytime.
          </p>
          <div className="info-item">
            <span className="icon">&#9993;</span>
            chakaravarthikumar@gmail.com
          </div>
          <div className="info-item">
            <span className="icon">&#128222;</span>
            +91 6374113386
          </div>
          <div className="info-item">
            <span className="icon">&#128205;</span>
            Navalur, Chennai
          </div>
        </div>
        <form className="contact-form">
          <label>Your Name</label>
          <input type="text" placeholder="Enter your name" />
          <label>Your Email</label>
          <input type="email" placeholder="Enter your email" />
          <label>Write your message here</label>
          <textarea placeholder="Enter your message"></textarea>
          <button className="submit-btn" type="submit">Submit now</button>
        </form>
      </div>
    </div>
  );
}
