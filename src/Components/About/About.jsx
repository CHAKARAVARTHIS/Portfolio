import React from 'react'
import './About.css';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import image from '../../Asserts/Sitting.png';
import Button from 'react-bootstrap/Button';
import { FaGithub } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import resume from '../../Asserts/ChakaravarthiS_Resume.pdf';
import image0 from '../../Asserts/standing.png';
import {  FaYoutube } from "react-icons/fa";
export default function About() {
  return (
    
    <div >
     <Container className='cont'>
      <Row>
    
        <Col><img src={image0} className='imagez'></img></Col>
            <Col >
        <div className="text">
          <h3>Who am I?</h3>

            <p className="about-intro">
             I am a dedicated front-end developer with a solid foundation in HTML, CSS, and JavaScript,
 complemented by experience in React and Bootstrap. I am passionate about creating user-friendly
 web applications that enhance user interaction and satisfaction. My education in Computer Science
 Engineering equips me with the skills necessary to contribute effectively to development projects
 and collaborate within a team
            </p>

           <ul className="list-unstyled quick-info">
              <li>
                <strong>Name:</strong> Chakaravartthhi S
              </li>
              <li>
                <strong>Role:</strong> Frontend Developer
              </li>
              <li>
                <strong>Email:</strong>
                <a href="mailto:chakaravarthikumar@gmail.com">
                  Chakaravarthikumar@gmail.com
                </a>
              </li>
              <li>
                <strong>Phone:</strong>
                <a href="tel:+916374113386">+91 6374113386</a>
              </li>
              <li>
                <strong>Address:</strong> Thandukkaranpalayam, Avinashi,
                Tiruppur, Tamil Nadu, India – 641655
              </li>
              <li>
                <strong>Date of Birth:</strong> May 22, 2004
              </li>
            </ul>

      <Row>
        <Col>
       <div className="home-actions">
  <a href={resume} target="_blank" rel="noopener noreferrer">
  <Button variant="outline-light" size="lg" className="home-cv-btn rounded-pill">
    Download CV
  </Button>
</a>


  <div className="home-social-icons">
    <a href="https://github.com/" target="_blank" rel="noopener noreferrer" className="custom-button" aria-label="GitHub">
      <FaGithub />
    </a>
    <a href="https://linkedin.com/" target="_blank" rel="noopener noreferrer" className="custom-button" aria-label="LinkedIn">
      <FaLinkedin />
    </a>
    
    <a href="https://youtube.com/" target="_blank" rel="noopener noreferrer" className="custom-button" aria-label="YouTube">
      <FaYoutube />
    </a>
  </div>
</div>

        </Col>
      </Row>

    </div>
      </Col>
      </Row>
    </Container>
    </div>
  )
}
