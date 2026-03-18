import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-scroll';
import {
  FaGithub,
  FaLinkedinIn,
  FaTwitter,
  FaInstagram,
  FaDribbble,
} from 'react-icons/fa';

const Footer = () => {
  const quickLinks = [
    { name: 'Home', to: 'hero' },
    { name: 'About', to: 'about' },
    { name: 'Skills', to: 'skills' },
    { name: 'Projects', to: 'projects' },
    { name: 'Contact', to: 'contact' },
  ];

  const socialLinks = [
    { icon: <FaGithub />, url: 'https://github.com' },
    { icon: <FaLinkedinIn />, url: 'https://linkedin.com' },
    { icon: <FaTwitter />, url: 'https://twitter.com' },
    { icon: <FaInstagram />, url: 'https://instagram.com' },
    { icon: <FaDribbble />, url: 'https://dribbble.com' },
  ];

  return (
    <footer className="footer">
      <Container>
        <Row className="g-4">
          <Col lg={4}>
            <h2 className="footer-brand">Portfolio.</h2>
            <p className="footer-text">
              Building digital experiences that make a difference. Let's create
              something amazing together.
            </p>
          </Col>
          <Col lg={4}>
            <h5 className="footer-title">Quick Links</h5>
            <ul className="footer-links">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.to}
                    spy={true}
                    smooth={true}
                    offset={-70}
                    duration={800}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </Col>
          <Col lg={4}>
            <h5 className="footer-title">Follow Me</h5>
            <div className="social-icons">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon-link"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </Col>
        </Row>
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Portfolio. All rights reserved. Made
            with ❤️
          </p>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
