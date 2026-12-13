import { Container, Navbar, Nav, Image } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { Linkedin, Medium, Github } from 'react-bootstrap-icons';

const NavBar = () => {

  const links = <>
    <Nav.Link as={Link} to="/about-me">About</Nav.Link>
    <Nav.Link as={Link} to="/experience">Experience</Nav.Link>
    <Nav.Link as={Link} to="/portfolio">Portfolio</Nav.Link>
    <Nav.Link as={Link} to="/blog-posts">Blog</Nav.Link>
    <Nav.Link as={Link} to="/education">Education</Nav.Link>
  </>
  
  return (
      <Navbar className='navigation' bg='dark' variant="dark" expand="lg" sticky="top">
        <Container>
          <Navbar.Brand as={Link} to="/">
            <Image
              alt=""
              src="/profile.JPG"
              width="30"
              height="30"
              roundedCircle={true}
              className="d-inline-block align-top"
            />{' '}
              Jeremiah Snidar {' '}
          </Navbar.Brand>
          <Navbar.Brand
            as="a"
            href="https://www.linkedin.com/in/jeremiah-snidar"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Jeremiah Snidar on LinkedIn"
          >
            <Linkedin aria-hidden="true" />
          </Navbar.Brand>
          <Navbar.Brand
            as="a"
            href="https://github.com/jsnidar"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Jeremiah Snidar on GitHub"
          >
            <Github aria-hidden="true" />
          </Navbar.Brand>
          <Navbar.Brand
            as="a"
            href="https://medium.com/@jsnidar"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Jeremiah Snidar on Medium"
          >
            <Medium aria-hidden="true" />
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav >
              {links}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
  )
}

export default NavBar;