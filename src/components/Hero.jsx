import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-scroll';
import { FiArrowDown, FiDownload } from 'react-icons/fi';

const Hero = () => {
  return (
    <section className="hero-section" id="hero">
      <div className="hero-bg-gradient"></div>
      <div className="hero-bg-gradient-2"></div>
      <Container>
        <Row className="align-items-center">
          <Col lg={7} className="text-center text-lg-start">
            <div className="animate-fade-up">
              <span className="hero-tag">👋 Welcome to my Portfolio</span>
            </div>
            <h1 className="hero-title animate-fade-up delay-1">
              Hi, I'm <span className="gradient-text">Mithilesh Singh</span>
            </h1>
            <p className="hero-description animate-fade-up delay-2">
              A passionate Junior Software Developer with 1+ year of experience 
              in building modern web applications. I specialize in React, JavaScript, 
              and creating responsive, user-friendly digital experiences.
            </p>
            <div className="hero-buttons animate-fade-up delay-3">
              <Link
                to="projects"
                spy={true}
                smooth={true}
                offset={-70}
                duration={800}
                className="btn-primary-custom"
              >
                View My Work <FiArrowDown />
              </Link>
              <a href="/resume.html" target="_blank" rel="noopener noreferrer" className="btn-outline-custom">
                <FiDownload /> Download CV
              </a>
            </div>
            <div className="hero-stats animate-fade-up delay-4">
              <div className="stat-item">
                <h3>1+</h3>
                <p>Years Experience</p>
              </div>
              <div className="stat-item">
                <h3>10+</h3>
                <p>Projects Done</p>
              </div>
              <div className="stat-item">
                <h3>MCA</h3>
                <p>Degree</p>
              </div>
            </div>
          </Col>
          <Col lg={5} className="text-center">
            <div className="hero-image-wrapper animate-fade-right delay-2">
              <img
                src="/images/mithilesh.jpg"
                alt="Mithilesh Singh"
                className="hero-avatar"
              />
              <div className="hero-shape hero-shape-1"></div>
              <div className="hero-shape hero-shape-2"></div>
              <div className="hero-shape hero-shape-3"></div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Hero;
