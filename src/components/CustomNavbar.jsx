import { Navbar, Nav, Container, NavDropdown } from "react-bootstrap";
import { NavLink } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../redux/slice/authSlice.js";
import { login } from "../redux/slice/authSlice.js";

function CustomNavbar() {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();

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
                <Nav.Link
                  as={NavLink}
                  to="/login"
                  onClick={() =>
                    dispatch(login({ name: "John Doe", role: "Player" }))
                  }
                >
                  Login
                </Nav.Link>
              </>
            ) : (
              <NavDropdown title={user.name} id="basic-nav-dropdown">
                <NavDropdown.Item
                  onClick={() => {
                    dispatch(logout());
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
