import { Navbar, Nav, Container, NavDropdown } from "react-bootstrap";
import { NavLink } from "react-router-dom";

function CustomNavbar() {
  const user = { name: "John Doe", role: "Player" }; // Replace with actual user authentication logic

  return (
    <Navbar expand="lg" collapseOnSelect>
      <Container>
        <Navbar.Brand as={NavLink} to="/">
          Dnd Campaign Manager
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={NavLink} to="/">
              Home
            </Nav.Link>
            <Nav.Link as={NavLink} to="/compendium">
              Compendium
            </Nav.Link>
            {user && (
              <Nav.Link as={NavLink} to="/characters">
                Characters
              </Nav.Link>
            )}
            {user && user.role === "DM" && (
              <Nav.Link as={NavLink} to="/dm-dashboard">
                DM Dashboard
              </Nav.Link>
            )}
          </Nav>
          <Nav className="ms-auto">
            {!user ? (
              <>
                <Nav.Link as={NavLink} to="/register">
                  Register
                </Nav.Link>
                <Nav.Link as={NavLink} to="/login">
                  Login
                </Nav.Link>
              </>
            ) : (
              <NavDropdown title={user.name} id="basic-nav-dropdown">
                <NavDropdown.Item
                  onClick={() => {
                    // Handle logout logic
                  }}
                >
                  Logout
                </NavDropdown.Item>
              </NavDropdown>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default CustomNavbar;
