import wave from '../assets/project-wave.svg';
import orbit from '../assets/project-orbit.svg';
import chip from '../assets/project-chip.svg';

// API records refer to one of these illustration keys. Unknown keys get a
// safe default image instead of crashing the entire project listing.
const projectImages = {
  wave,
  orbit,
  chip,
};

export default function ProjectCard({ project }) {
  const illustration = Object.hasOwn(projectImages, project.graphic)
    ? projectImages[project.graphic]
    : chip;

  return (
    <article className="catalog-card project-card">
      <img
        className="project-image"
        src={illustration}
        alt=""
        width="320"
        height="132"
        loading="lazy"
      />

      <div className="card-content">
        <div className="card-meta">
          <span>{project.category}</span>
          <span className="card-status">{project.status}</span>
        </div>

        <h2>{project.name}</h2>
        <p>{project.summary}</p>
      </div>
    </article>
  );
}
