import { Container, Row, Col } from 'react-bootstrap';
import { FaBriefcase, FaGraduationCap, FaMapMarkerAlt, FaEnvelope, FaPhone } from 'react-icons/fa';
import { HiCode, HiLightningBolt } from 'react-icons/hi';

const About = () => {
  return (
    <section className="about-section section-padding" id="about">
      <Container>
        <div className="section-title-wrapper animate-fade-up">
          <h2 className="section-title">
            About <span className="title-accent">Me</span>
          </h2>
          <div className="section-divider"></div>
          <p className="section-subtitle">Get to know me better</p>
        </div>
        <Row className="align-items-center">
          <Col lg={5} className="mb-4 mb-lg-0">
            <div className="about-image-wrapper animate-fade-left">
              <img
                src="/images/mithilesh.jpg"
                alt="About Mithilesh"
                className="about-image"
              />
              <div className="about-floating-card card-1">
                <div className="icon-circle">
                  <HiCode />
                </div>
                <div>
                  <h5>Problem Solver</h5>
                  <p>Clean & Efficient Code</p>
                </div>
              </div>
              <div className="about-floating-card card-2">
                <div className="icon-circle">
                  <HiLightningBolt />
                </div>
                <div>
                  <h5>Fast Learner</h5>
                  <p>Always Growing</p>
                </div>
              </div>
            </div>
          </Col>
          <Col lg={7}>
            <div className="animate-fade-right">
              <p className="about-text">
                Hi, I'm Mithilesh Singh — a Junior Software Developer with 1+ year 
                of hands-on experience building modern, responsive web applications. 
                I hold an MCA degree and I'm passionate about crafting clean, 
                efficient, and user-friendly digital solutions.
              </p>
              <p className="about-text">
                I specialize in React, JavaScript, HTML5, CSS3, and Bootstrap. 
                I'm always eager to learn new technologies and constantly push myself 
                to grow as a developer. Currently expanding my skills in Node.js 
                and backend development to become a well-rounded full-stack developer.
              </p>
              <div className="about-info-grid">
                <div className="about-info-item">
                  <FaBriefcase className="info-icon" />
                  <div>
                    <span className="info-label">Experience</span>
                    <div className="info-value">1+ Year</div>
                  </div>
                </div>
                <div className="about-info-item">
                  <FaGraduationCap className="info-icon" />
                  <div>
                    <span className="info-label">Degree</span>
                    <div className="info-value">MCA</div>
                  </div>
                </div>
                <div className="about-info-item">
                  <FaMapMarkerAlt className="info-icon" />
                  <div>
                    <span className="info-label">Location</span>
                    <div className="info-value">Varanasi, India</div>
                  </div>
                </div>
                <div className="about-info-item">
                  <FaEnvelope className="info-icon" />
                  <div>
                    <span className="info-label">Email</span>
                    <div className="info-value">mithiileshsingh1404@gmail.com</div>
                  </div>
                </div>
                <div className="about-info-item">
                  <FaPhone className="info-icon" />
                  <div>
                    <span className="info-label">Phone</span>
                    <div className="info-value">+91 9260949059</div>
                  </div>
                </div>
              </div>
              <a href="/resume.html" target="_blank" rel="noopener noreferrer" className="btn-primary-custom">
                Download CV
              </a>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default About;
