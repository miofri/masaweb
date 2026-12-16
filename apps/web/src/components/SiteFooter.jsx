import { Link } from 'react-router-dom';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <Link to="/" className="footer-brand">
          <img src="/mark.svg" alt="" width="25" height="25" />
          Metropolia Space Association
        </Link>

        <nav aria-label="Footer navigation">
          <Link to="/team">Team</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/">Home</Link>
        </nav>
      </div>
    </footer>
  );
}
