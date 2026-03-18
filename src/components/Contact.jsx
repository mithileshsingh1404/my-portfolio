import { useState } from 'react';
import { Container, Row, Col, Form } from 'react-bootstrap';
import { FiSend, FiMapPin, FiPhone, FiMail, FiClock } from 'react-icons/fi';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! I will get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const contactInfo = [
    {
      icon: <FiMapPin />,
      title: 'Location',
      detail: 'Varanasi, India',
    },
    {
      icon: <FiPhone />,
      title: 'Phone',
      detail: '+91 9260949059',
    },
    {
      icon: <FiMail />,
      title: 'Email',
      detail: 'mithiileshsingh1404@gmail.com',
    },
    {
      icon: <FiClock />,
      title: 'Working Hours',
      detail: 'Mon - Fri, 9AM - 6PM',
    },
  ];

  return (
    <section className="contact-section section-padding" id="contact">
      <Container>
        <div className="section-title-wrapper animate-fade-up">
          <h2 className="section-title">
            Get In <span className="title-accent">Touch</span>
          </h2>
          <div className="section-divider"></div>
          <p className="section-subtitle">
            Let's discuss your next project
          </p>
        </div>
        <Row className="g-4">
          <Col lg={5}>
            <div className="contact-info-card animate-fade-left">
              <h4 style={{ marginBottom: '1.5rem', fontWeight: 700 }}>
                Let's talk about everything!
              </h4>
              <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', lineHeight: 1.8 }}>
                Don't like forms? Send me an email directly or reach out through 
                any of the channels below. I'd love to hear from you!
              </p>
              {contactInfo.map((info, index) => (
                <div className="contact-info-item" key={index}>
                  <div className="contact-icon-circle">{info.icon}</div>
                  <div>
                    <h5>{info.title}</h5>
                    <p>{info.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </Col>
          <Col lg={7}>
            <div className="contact-form-card animate-fade-right">
              <Form onSubmit={handleSubmit}>
                <Row className="g-3">
                  <Col md={6}>
                    <Form.Control
                      type="text"
                      name="name"
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={handleChange}
                      className="form-control-custom"
                      required
                    />
                  </Col>
                  <Col md={6}>
                    <Form.Control
                      type="email"
                      name="email"
                      placeholder="Your Email"
                      value={formData.email}
                      onChange={handleChange}
                      className="form-control-custom"
                      required
                    />
                  </Col>
                  <Col xs={12}>
                    <Form.Control
                      type="text"
                      name="subject"
                      placeholder="Subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="form-control-custom"
                      required
                    />
                  </Col>
                  <Col xs={12}>
                    <Form.Control
                      as="textarea"
                      rows={6}
                      name="message"
                      placeholder="Your Message"
                      value={formData.message}
                      onChange={handleChange}
                      className="form-control-custom"
                      required
                    />
                  </Col>
                  <Col xs={12}>
                    <button type="submit" className="btn-submit">
                      Send Message <FiSend />
                    </button>
                  </Col>
                </Row>
              </Form>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Contact;
