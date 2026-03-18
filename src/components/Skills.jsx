import { Container, Row, Col } from 'react-bootstrap';
import {
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
  FaGithub,
  FaBootstrap,
} from 'react-icons/fa';
import { SiJavascript } from 'react-icons/si';

const skillsData = [
  { icon: <FaReact />, name: 'React', level: 'Intermediate' },
  { icon: <SiJavascript />, name: 'JavaScript', level: 'Intermediate' },
  { icon: <FaHtml5 />, name: 'HTML5', level: 'Advanced' },
  { icon: <FaCss3Alt />, name: 'CSS3', level: 'Advanced' },
  { icon: <FaGitAlt />, name: 'Git', level: 'Intermediate' },
  { icon: <FaGithub />, name: 'GitHub', level: 'Intermediate' },
  { icon: <FaBootstrap />, name: 'Bootstrap', level: 'Advanced' },
  { icon: <FaNodeJs />, name: 'Node.js', level: 'Basic' },
];

const Skills = () => {
  return (
    <section className="skills-section section-padding" id="skills">
      <Container>
        <div className="section-title-wrapper animate-fade-up">
          <h2 className="section-title">
            My <span className="title-accent">Skills</span>
          </h2>
          <div className="section-divider"></div>
          <p className="section-subtitle">Technologies I work with</p>
        </div>
        <Row className="g-4 justify-content-center">
          {skillsData.map((skill, index) => (
            <Col key={index} xs={6} sm={4} md={3}>
              <div
                className={`skill-card animate-fade-up delay-${(index % 6) + 1}`}
              >
                <div className="skill-icon-wrapper">
                  <span className="skill-icon">{skill.icon}</span>
                </div>
                <h5 className="skill-name">{skill.name}</h5>
                <p className="skill-level">{skill.level}</p>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default Skills;
