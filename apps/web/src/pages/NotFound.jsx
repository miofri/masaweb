import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="container inner-page">
      <p className="section-label">404 / Page not found</p>
      <h1>Page not found.</h1>
      <p>This page may have moved or been removed.</p>
      <Link className="button button-primary" to="/">
        Return home ↗
      </Link>
    </div>
  );
}
