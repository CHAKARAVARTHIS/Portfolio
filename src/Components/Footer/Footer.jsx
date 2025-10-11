import React from "react";
import "./Footer.css";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { FaLinkedin } from "react-icons/fa";
import { FaGithubSquare } from "react-icons/fa";
import { IoMdMail } from "react-icons/io";
import { IoCall } from "react-icons/io5";

const Footer = () => {
  const currentYear = new Date().getFullYear(); // dynamic yearzz

  return (
    <footer className="footer">
      <div className="footer-inner">
        <Row xs={12} className="text-center">
          <Col>
            <div className="footer-links">
              <a
                href="https://www.linkedin.com/in/chakaravarthi/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaLinkedin />
              </a>
              <a
                href="https://github.com/CHAKARAVARTHIS"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaGithubSquare />
              </a>
              <a href="mailto:chakaravarthikumar@gmail.com">
                <IoMdMail />
              </a>
              <a href="tel:+916374113386">
                <IoCall />
              </a>
            </div>
            <p className="footer-copyright">
              © {currentYear} All Rights Reserved | Designed by{" "}
              <span className="footer-name">CHAKARAVARTHI S</span>
            </p>
          </Col>
        </Row>
      </div>
    </footer>
  );
};

export default Footer;
