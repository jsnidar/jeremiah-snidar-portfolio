import './App.css';
import { Container, Row, Col, Image } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Routes, Route } from 'react-router-dom';
import { Linkedin, Medium, Github } from 'react-bootstrap-icons';
import AboutMe from './about/AboutMe';
import Education from './about/Education';
import ProjectsContainer from './projects/ProjectsContainer';
import BlogsContainer from './blogs/BlogsContainer';
import NavBar from './navigation/NavBar';
import Experience from './experience/Experience';

function App() {
  return (
    <>
      <NavBar />
      <Container>
        <Row className="pb-4">
          <Col lg={9} md={8} sm={7}>
            <h1 className="pt-4 mt-4 fs-1">Jeremiah Snidar</h1>
            <h2 className="pt-2 fw-normal">Full Stack Software Engineer</h2>
            <h3 className="pt-2 fw-light">Angular | React | Java | Spring | Ruby | Rails</h3>
            <h3 className="pt-2">
              <a
                aria-label="Jeremiah Snidar on LinkedIn"
                href="https://www.linkedin.com/in/jeremiah-snidar"
                target="_blank"
                rel="noopener noreferrer"
                className="me-4"
              >
                <Linkedin aria-hidden="true" />
              </a>
              <a
                aria-label="Jeremiah Snidar on GitHub"
                href="https://github.com/jsnidar"
                target="_blank"
                rel="noopener noreferrer"
                className="me-4"
              >
                <Github aria-hidden="true" />
              </a>
              <a
                aria-label="Jeremiah Snidar on Medium"
                href="https://medium.com/@jsnidar"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Medium aria-hidden="true" />
              </a>
            </h3>
          </Col>
          <Col className="text-center pt-4 pe-2" lg={3} md={4} sm={5}>
            <Image
              alt="headshot"
              src="/profile.JPG"
              roundedCircle={true}
              className="img-fluid mt-4"
            />
          </Col>
        </Row>
        <Routes>
          <Route path="/" element={<AboutMe />} />
          <Route path="/about-me" element={<AboutMe />} />
          <Route path="/portfolio" element={<ProjectsContainer />} />
          <Route path="/blog-posts" element={<BlogsContainer />} />
          <Route path="/education" element={<Education />} />
          <Route path="/experience" element={<Experience />} />
        </Routes>
      </Container>
    </>
  );
}

export default App;
