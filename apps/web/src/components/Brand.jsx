import { Link } from 'react-router-dom';

/**
 * Temporary MSA mark, drawn for this prototype. Replace the SVG and
 * the wordmark here if the association adopts an official logo.
 */
export default function Brand() {
  return (
    <Link to="/" className="brand" aria-label="Metropolia Space Association home">
      <img className="brand-mark" src="/mark.svg" alt="" width="42" height="42" />

      <span className="brand-text">
        <span className="brand-name">METROPOLIA SPACE</span>
        <small>ASSOCIATION / MSA</small>
      </span>
    </Link>
  );
}
