import { Card, Col } from 'react-bootstrap';

const BlogCard = ({ post }) => {
  const htmlDocument = new DOMParser().parseFromString(post.description ?? '', 'text/html');
  const description = htmlDocument.body.textContent ?? '';

  return (
    <Col sm={12} lg={6} className="g-4">
      <Card className="bg-light border-3 d-flex blog-card">
        <Card.Img variant="top" src={post.thumbnail} />
        <Card.Body className="card-body">
          <Card.Title className="fs-4">
            <Card.Link
              href={post.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              {post.title}
            </Card.Link>
          </Card.Title>
          <Card.Text className="fs-5 description">
            {description.length > 600 ? `${description.substring(0, 600)}...` : description}
          </Card.Text>
        </Card.Body>
      </Card>
    </Col>
  );
};

export default BlogCard;