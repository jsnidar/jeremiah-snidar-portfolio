import { Alert, Row, Spinner } from 'react-bootstrap';
import { useEffect, useState } from 'react';
import BlogCard from './BlogCard';

const mediumURL = 'https://api.rss2json.com/v1/api.json?rss_url=https://medium.com/feed/@jsnidar';

const BlogsContainer = () => {
  const [blog, setBlog] = useState({
    items: [],
    isLoading: true,
    error: null,
  });

  useEffect(() => {
    const controller = new AbortController();

    const loadBlogs = async () => {
      try {
        const response = await fetch(mediumURL, { signal: controller.signal });
        if (!response.ok) {
          throw new Error(`Blog feed request failed with status ${response.status}`);
        }

        const info = await response.json();
        const items = Array.isArray(info.items) ? info.items : [];
        setBlog({
          items: items.filter((post) => Array.isArray(post.categories) && post.categories.length > 0),
          isLoading: false,
          error: null,
        });
      } catch (error) {
        if (error.name !== 'AbortError') {
          setBlog({
            items: [],
            isLoading: false,
            error: error.message || 'Unable to load blog posts.',
          });
        }
      }
    };

    loadBlogs();
    return () => controller.abort();
  }, []);

  return (
    <>
      <Row className="pb-4">
        <h2>Blog Posts</h2>
      </Row>
      <Row>
        {blog.isLoading && <Spinner animation="grow" variant="dark" aria-label="Loading blog posts" />}
        {blog.error && <Alert variant="danger">Unable to load blog posts: {blog.error}</Alert>}
        {!blog.isLoading && !blog.error && blog.items.map((post) => (
          <BlogCard post={post} key={post.guid || post.link} />
        ))}
      </Row>
    </>
  );
};

export default BlogsContainer;