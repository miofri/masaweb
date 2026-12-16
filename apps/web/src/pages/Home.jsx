import { Link } from 'react-router-dom';

import OrbitalIllustration from '../components/OrbitalIllustration.jsx';
import SectionLabel from '../components/SectionLabel.jsx';

function Hero() {
  return (
    <section className="container hero">
      <div className="hero-copy">
        <SectionLabel number="01">The association</SectionLabel>

        <h1 className="hero-title">
          <span>Metropolia</span>
          <span className="hero-title-emphasis">Space</span>
          <span className="hero-title-last">
            Association<span className="text-accent">.</span>
          </span>
        </h1>

        <p className="hero-description">
          A new student-led community for people curious about space, science and technology.
        </p>

        <div className="hero-actions">
          <Link className="button button-primary" to="/projects">
            Explore projects <span aria-hidden="true">↗</span>
          </Link>

          <Link className="button button-secondary" to="/team">
            Meet the team <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>

      <OrbitalIllustration />
    </section>
  );
}

function About() {
  return (
    <section className="about-section" id="about">
      <div className="container about-inner">
        <div>
          <SectionLabel number="02">About us</SectionLabel>

          <h2>Every mission starts somewhere.</h2>
        </div>

        <p>
          Metropolia Space Association is a place for students to come together, learn about space
          and explore ideas beyond the classroom. We are just getting started.
        </p>
      </div>
    </section>
  );
}

const directoryItems = [
  {
    number: '01',
    path: '/projects',
    title: 'Projects',
    description: 'Experiments, concepts and things we hope to build.',
  },
  {
    number: '02',
    path: '/team',
    title: 'Team',
    description: 'Meet the people behind MSA.',
  },
];

function Directory() {
  return (
    <section className="container directory-section">
      <SectionLabel number="03">Directory</SectionLabel>
      <h2>Explore the association.</h2>

      <div className="directory-grid">
        {directoryItems.map(({ number, path, title, description }) => (
          <Link key={path} to={path} className="directory-link">
            <span className="directory-number" aria-hidden="true">
              {number} /
            </span>

            <div>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>

            <span className="directory-arrow" aria-hidden="true">
              ↗
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default function Home() {
  // The homepage is static and can render without the API.
  return (
    <>
      <Hero />
      {/*<About />
      <Directory />*/}
    </>
  );
}
