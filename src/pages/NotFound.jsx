import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="page not-found">
      <p className="eyebrow">ERROR 404</p>

      <h1>Page Not Found</h1>

      <p>
        The page you are looking for does not exist or may have been moved.
      </p>

      <Link to="/" className="button primary">
        ← Back to Home
      </Link>
    </section>
  );
}