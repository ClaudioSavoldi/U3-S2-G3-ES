import { Container, Row, Col, Button } from "react-bootstrap";
import "bootstrap-icons/font/bootstrap-icons.css";

const Footer = () => {
  return (
    <footer className="mt-5 my-footer-text ">
      <Container>
        <Row className="justify-content-center mb-3">
          <Col className="d-flex justify-content-center">
            <i className="bi bi-facebook footer-icon me-3" style={{ fontSize: "1.5rem" }}></i>
            <i className="bi bi-instagram footer-icon me-3" style={{ fontSize: "1.5rem" }}></i>
            <i className="bi bi-twitter-x footer-icon me-3" style={{ fontSize: "1.5rem" }}></i>
            <i className="bi bi-youtube footer-icon" style={{ fontSize: "1.5rem" }}></i>
          </Col>
        </Row>

        <Row className="row-cols-1 row-cols-sm-2 row-cols-md-4 row-cols-lg-4 mb-3">
          <Col>
            <p className="footer-links mb-1">
              <a href="#" className="my-footer-text  text-decoration-none">
                Audio and Subtitles
              </a>
            </p>
            <p className="footer-links mb-1">
              <a href="#" className="my-footer-text  text-decoration-none">
                Media Center
              </a>
            </p>
            <p className="footer-links mb-1">
              <a href="#" className="my-footer-text  text-decoration-none">
                Privacy
              </a>
            </p>
            <p className="footer-links mb-1">
              <a href="#" className="my-footer-text  text-decoration-none">
                Contact us
              </a>
            </p>
          </Col>
          <Col>
            <p className="footer-links mb-1">
              <a href="#" className="my-footer-text  text-decoration-none">
                Audio Description
              </a>
            </p>
            <p className="footer-links mb-1">
              <a href="#" className="my-footer-text  text-decoration-none">
                Investor Relations
              </a>
            </p>
            <p className="footer-links mb-1">
              <a href="#" className="my-footer-text  text-decoration-none">
                Legal Notices
              </a>
            </p>
          </Col>
          <Col>
            <p className="footer-links mb-1">
              <a href="#" className="my-footer-text  text-decoration-none">
                Help Center
              </a>
            </p>
            <p className="footer-links mb-1">
              <a href="#" className="my-footer-text  text-decoration-none">
                Jobs
              </a>
            </p>
            <p className="footer-links mb-1">
              <a href="#" className="my-footer-text  text-decoration-none">
                Cookie Preferences
              </a>
            </p>
          </Col>
          <Col>
            <p className="footer-links mb-1">
              <a href="#" className="my-footer-text  text-decoration-none">
                Gift Cards
              </a>
            </p>
            <p className="footer-links mb-1">
              <a href="#" className="my-footer-text  text-decoration-none">
                Terms of Use
              </a>
            </p>
            <p className="footer-links mb-1">
              <a href="#" className="my-footer-text  text-decoration-none">
                Corporate Information
              </a>
            </p>
          </Col>
        </Row>

        <Row className="justify-content-center mb-2">
          <Col xs="auto">
            <Button variant="dark" size="sm" className="rounded-0 my-footer-text my-bg border-light footer-button">
              Service Code
            </Button>
          </Col>
        </Row>

        <Row className="justify-content-center">
          <Col xs="auto" className="copyright">
            © 1997-2023 Netflix, Inc.
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
