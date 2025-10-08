import { Navbar, Nav, Container } from "react-bootstrap";
import "bootstrap-icons/font/bootstrap-icons.css";
import { Link } from "react-router";
const MyNav = (props) => {
  return (
    <Navbar expand="lg" variant="dark" className="my-bg sticky-top">
      <Container fluid>
        <Navbar.Brand href="#">
          <img src={props.ImgSrc} alt="Logo" style={{ width: "100px", height: "55px" }} />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto mb-2 mb-lg-0">
            <Nav.Link as={Link} to="/" className="fw-bold active">
              Home
            </Nav.Link>
            <Nav.Link as={Link} to="/tv-shows" className="fw-bold">
              TV Shows
            </Nav.Link>
            <Nav.Link href="#" className="fw-bold">
              Movies
            </Nav.Link>
            <Nav.Link href="#" className="fw-bold">
              Recently Added
            </Nav.Link>
            <Nav.Link href="#" className="fw-bold">
              My List
            </Nav.Link>
          </Nav>

          <div className="d-flex align-items-center text-white ms-auto">
            <i className="bi bi-search icons ms-2 me-2"></i>
            <div id="kids" className="fw-bold ms-2 me-2">
              KIDS
            </div>
            <i className="bi bi-bell icons ms-2 me-2"></i>
            <i className="bi bi-person-circle icons ms-2 me-2"></i>
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default MyNav;
