import React from 'react'
import './Header.css';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import Button from 'react-bootstrap/Button';
import logo from '../../Asserts/generated-image (4).png';
export default function Header() {
  return (
    <div>
<Navbar expand="lg" className='headcolor' fixed="top">

      <Container>
       <img src={logo} className='logo'></img>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
        <Nav.Link href="/" className='common px-5'>HOME</Nav.Link>
        <Nav.Link href="about" className='common px-5'>ABOUT</Nav.Link>
        <Nav.Link href="skills" className='common px-5'>SKILLS</Nav.Link>
        <Nav.Link href="projects" className='common px-5'>PROJECTS</Nav.Link>
        <Nav.Link href="https://github.com/CHAKARAVARTHIS" target='_blank' className='common px-5'>GITHUB</Nav.Link>
        <Nav.Link href="https://www.linkedin.com/in/chakaravarthi" target='_blank' className='common px-5'>LINKEDIN</Nav.Link>
        <Button className='contactbtn' href='contact'>CONTACT</Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    </div>
  )
}
