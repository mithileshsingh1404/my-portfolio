import { Container, Row, Col } from 'react-bootstrap';
import { FiExternalLink, FiGithub } from 'react-icons/fi';

const projectsData = [
  {
    title: 'E-Commerce Platform',
    category: 'Full Stack',
    description:
      'A complete e-commerce solution with payment integration, inventory management, and a responsive storefront.',
    image:
      'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop',
    tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'Social Media Dashboard',
    category: 'Frontend',
    description:
      'An analytics dashboard for social media management with real-time data visualization and reporting.',
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop',
    tech: ['React', 'Chart.js', 'Tailwind CSS'],
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'Task Management App',
    category: 'Full Stack',
    description:
      'A collaborative project management tool with real-time updates, kanban boards, and team chat features.',
    image:
      'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop',
    tech: ['Next.js', 'PostgreSQL', 'Socket.io'],
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'AI Content Generator',
    category: 'AI / ML',
    description:
      'An AI-powered content creation tool that generates blog posts, social media captions, and marketing copy.',
    image:
      'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop',
    tech: ['Python', 'OpenAI', 'React', 'FastAPI'],
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'Fitness Tracker',
    category: 'Mobile App',
    description:
      'A health and fitness tracking application with workout plans, progress charts, and nutrition logging.',
    image:
      'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=600&h=400&fit=crop',
    tech: ['React Native', 'Firebase', 'Redux'],
    liveUrl: 'https://fitness-website-chi-eight.vercel.app',
    githubUrl: 'https://github.com/mithileshsingh1404',
  },
  {
    title: 'Portfolio Website',
    category: 'Frontend',
    description:
      'A modern, animated portfolio website built with React and Bootstrap featuring smooth scroll and stunning UI.',
    image:
      'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&h=400&fit=crop',
    tech: ['React', 'Bootstrap', 'CSS3'],
    liveUrl: 'https://my-portfolio-tawny-one-px9jhb6jei.vercel.app/',
    githubUrl: 'https://github.com/mithileshsingh1404',
  },
];

const Projects = () => {
  return (
    <section className="projects-section section-padding" id="projects">
      <Container>
        <div className="section-title-wrapper animate-fade-up">
          <h2 className="section-title">
            My <span className="title-accent">Projects</span>
          </h2>
          <div className="section-divider"></div>
          <p className="section-subtitle">Some things I've built</p>
        </div>
        <Row className="g-4">
          {projectsData.map((project, index) => (
            <Col key={index} md={6} lg={4}>
              <div
                className={`project-card animate-fade-up delay-${(index % 3) + 1}`}
              >
                <div className="project-img-wrapper">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="project-img"
                  />
                  <div className="project-overlay">
                    <a
                      href={project.liveUrl}
                      className="project-overlay-btn"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FiExternalLink />
                    </a>
                    <a
                      href={project.githubUrl}
                      className="project-overlay-btn"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FiGithub />
                    </a>
                  </div>
                </div>
                <div className="project-body">
                  <p className="project-category">{project.category}</p>
                  <h4 className="project-title">{project.title}</h4>
                  <p className="project-description">{project.description}</p>
                  <div className="project-tech">
                    {project.tech.map((t, i) => (
                      <span key={i} className="tech-badge">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default Projects;
