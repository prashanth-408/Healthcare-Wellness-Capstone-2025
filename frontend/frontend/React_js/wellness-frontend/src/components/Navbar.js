import React from "react";
import { NavLink } from "react-router-dom";
import { Navbar, Nav, Container, NavDropdown } from "react-bootstrap";

const NavigationBar = () => {
  const linkStyle = {
    color: "#343a40",
    fontWeight: "500",
    letterSpacing: "0.05em",
    padding: "10px 15px",
    transition: "color 0.3s ease",
  };

  const activeLinkStyle = {
    color: "#0d6efd",
    borderBottom: "2px solid #0d6efd",
  };

  return (
    <Navbar bg="light" variant="light" expand="lg" sticky="top" className="shadow-sm">
      <Container className="justify-content-center">
        <Navbar.Brand
          as={NavLink}
          to="/"
          exact="true"
          className="me-5"
          style={{ fontWeight: "bold", fontSize: "1.4rem", color: "#0d6efd" }}
        >
          HealthHub
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="main-navbar-nav" />
        <Navbar.Collapse id="main-navbar-nav" className="justify-content-center">
          <Nav>
            <Nav.Link as={NavLink} to="/patients" style={linkStyle} activeStyle={activeLinkStyle} exact="true">
              Patients
            </Nav.Link>
            <Nav.Link as={NavLink} to="/appointments" style={linkStyle} activeStyle={activeLinkStyle}>
              Appointments
            </Nav.Link>

            <NavDropdown title="Services & Payments" id="services-payments-dropdown" className="mx-2">
              <NavDropdown.Item as={NavLink} to="/wellness" activeClassName="active">
                Wellness Services
              </NavDropdown.Item>
              <NavDropdown.Item as={NavLink} to="/payments" activeClassName="active">
                Payments
              </NavDropdown.Item>
            </NavDropdown>

            <NavDropdown title="Providers & Enrollments" id="providers-enrollments-dropdown" className="mx-2">
              <NavDropdown.Item as={NavLink} to="/providers" activeClassName="active">
                Providers
              </NavDropdown.Item>
              <NavDropdown.Item as={NavLink} to="/enrollments" activeClassName="active">
                Enrollments
              </NavDropdown.Item>
            </NavDropdown>

            {/* Added Login and Register links */}
            <Nav.Link as={NavLink} to="/login" style={linkStyle} activeStyle={activeLinkStyle}>
              Login
            </Nav.Link>
            <Nav.Link as={NavLink} to="/register" style={linkStyle} activeStyle={activeLinkStyle}>
              Register
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavigationBar;
