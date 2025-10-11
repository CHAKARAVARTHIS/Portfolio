import React from 'react';
import './Home.css';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import images from '../../Asserts/CHAKARAVARTHI S_Photo.jpg';
import Button from 'react-bootstrap/Button';
import { FaGithub, FaLinkedin, FaTwitter, FaYoutube } from "react-icons/fa";
import resume from '../../Asserts/ChakaravarthiS_Resume.pdf';
import About from '../About/About';
import Scroll from '../Scrollsection/Scroll';
import Project from '../Myprojects/Myprojects';
import Contact from '../Contact/Contact';

export default function Home() {
  return (
   <>
    <div className="home-main-bg">
      <Container fluid="md">
        <Row className="align-items-center justify-content-between home-row">
          <Col md={6} className="home-left">
            <div className="home-textbox">
              <h4 className="home-hi">Hi</h4>
              <h1 className="home-title">
                I'M 
                <span className="home-highlight">
                  CHAKARAVARTHI S<br/>
                 
                </span>
                <span className="home-role">Front End Developer</span>
              </h1>
              <p className="home-intro">
                I am a hardworking and dedicated individual willing to go the extra mile to ensure the job is done right. I am also a team player who works well with others. Eager to learn and grow in my career, I am confident that I can be an asset to your organization and contribute to its success.
              </p>
              <div className="home-actions">
                <a href={resume} target="_blank" rel="noopener noreferrer">
                  <Button variant="outline-light" size="lg" className="home-cv-btn rounded-pill">
                    Download CV
                  </Button>
                </a>
                <div className="home-social-icons">
                  <a href="https://github.com/" target="_blank" rel="noopener noreferrer"><FaGithub /></a>
                  <a href="https://linkedin.com/" target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
                  <a href="https://twitter.com/" target="_blank" rel="noopener noreferrer"><FaTwitter /></a>
                  <a href="https://youtube.com/" target="_blank" rel="noopener noreferrer"><FaYoutube /></a>
                </div>
              </div>
            </div>
          </Col>
          <Col md={6} className="home-right d-flex justify-content-center">
            <div className="home-img-wrapper">
              <img src={images} alt="Chakaravarthi S" className="home-profile-img"/>
            </div>
          </Col>
        </Row>
      </Container>
    </div>

    <About/>
    <Scroll/>-
    <Project/>
    <Contact/>
    
    
   
   </>
  );
}
