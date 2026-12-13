import { render, screen, waitFor } from '@testing-library/react';
import { afterEach, vi } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

const renderApp = (route = '/') => render(
  <MemoryRouter initialEntries={[route]}>
    <App />
  </MemoryRouter>
);

afterEach(() => {
  vi.restoreAllMocks();
});

test('renders the portfolio without a contact form', () => {
  renderApp();

  expect(screen.getByRole('heading', { name: 'Jeremiah Snidar' })).toBeInTheDocument();
  expect(screen.queryByRole('link', { name: 'Contact' })).not.toBeInTheDocument();
});

test('routes to projects with protected external links', () => {
  renderApp('/portfolio');

  expect(screen.getByRole('heading', { name: 'Portfolio' })).toBeInTheDocument();
  const projectLinks = screen.getAllByRole('button', { name: /GitHub Repo|Demo Video/ });
  expect(projectLinks).toHaveLength(6);
  projectLinks.forEach((link) => {
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    expect(link).toHaveAttribute('target', '_blank');
  });
});

test('shows an error when the blog feed is unavailable', async () => {
  vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('network unavailable'));
  renderApp('/blog-posts');

  expect(await screen.findByText(/Unable to load blog posts: network unavailable/)).toBeInTheDocument();
  await waitFor(() => expect(screen.queryByLabelText('Loading blog posts')).not.toBeInTheDocument());
});
