import React from 'react';
import './Navbar.css';
import logo from '../../creative-agency-main/images/logos/logo.png';
import { Link } from 'react-router-dom';
import { Container, Nav, Navbar } from 'react-bootstrap';

const NavBar = ({ loginUser }) => {
  return (
    <Container>
      <Navbar expand="lg" className="py-3 px-0" aria-label="Primary">
        <Navbar.Brand as={Link} to="/">
          <img src={logo} alt="Creative Agency" height="48" />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" className="border-0" />
        <Navbar.Collapse id="basic-navbar-nav" className="navbar-collapse-panel">
          <Nav className="ml-auto font-weight-bold align-items-lg-center">
            <Nav.Link className="mr-lg-3 active" href="#home">Home</Nav.Link>
            <Nav.Link className="mr-lg-3" href="#services">Services</Nav.Link>
            <Nav.Link className="mr-lg-3" href="#ourPortfolio">Portfolio</Nav.Link>
            <Nav.Link className="mr-lg-3" href="#packages">Packages</Nav.Link>
            <Nav.Link className="mr-lg-3" href="#ourTeam">Reviews</Nav.Link>
            <Nav.Link className="mr-lg-3" href="#contactUs">Contact Us</Nav.Link>
            {loginUser.name ? (
              <Link to="/order" className="nav-link font-weight-bold text-dark">
                {loginUser.name}
              </Link>
            ) : (
              <Link
                to="/login"
                className="btn-brand nav-login-btn d-inline-flex align-items-center justify-content-center mt-2 mt-lg-0"
                style={{ textDecoration: 'none' }}
              >
                Login
              </Link>
            )}
          </Nav>
        </Navbar.Collapse>
      </Navbar>
    </Container>
  );
};

export default NavBar;
