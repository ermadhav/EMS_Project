import { Link } from "react-router-dom";

import { NavDropdown } from "react-bootstrap";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import Container from "react-bootstrap/Container";

import MainHeader from "./MainHeader";
import getIcon from "../utils/getIcon";

const NavLinks = (item) => {
  return (
    <Nav.Link
      className="text-decoration-none text-white mt-1 ms-2 me-2"
      as={Link}
      to={item.link}
    >
      {getIcon(item.navIcon)}
      {item.navText}
    </Nav.Link>
  );
};

function MainNav() {
  return (
    <MainHeader>
      <Navbar expand="lg" bg="dark" data-bs-theme="dark" className="shadow-lg">
        <Container>
          <Navbar.Brand>
            <Link
              to="/"
              className="text-decoration-none fw-bold text-white"
            >
              Employee Management System
            </Link>
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <NavLinks
                link="/leave-page"
                navIcon="leave"
                navText="Leave Stats"
              />
              <NavLinks
                link="/profile/1" // hardcoded profile ID since auth is bypassed
                navIcon="profile"
                navText="Profile"
              />
              <NavLinks
                link="/"
                navIcon="dashboard"
                navText="Dashboard"
              />
            </Nav>
            <NavDropdown
              title="Guest User"
              className="text-white"
              id="collapsible-nav-dropdown"
            >
              <NavDropdown.Item>Log Out</NavDropdown.Item>
            </NavDropdown>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </MainHeader>
  );
}

export default MainNav;
