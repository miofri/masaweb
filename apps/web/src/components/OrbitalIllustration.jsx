import satellite from '../assets/satellite.svg';

/**
 * The drawing is a static vector illustration, not a simulator or live feed.
 * See docs/artwork.md for its coordinate system, layers and editing workflow.
 */
export default function OrbitalIllustration() {
  return (
    <figure className="orbital-illustration">
      <div className="illustration-heading">
        <span>Orbital study</span>
        <span>Illustration</span>
      </div>

      <img
        src={satellite}
        alt="A technical illustration of a satellite above a wireframe planet"
        width="600"
        height="460"
      />

      <figcaption className="illustration-caption">
        <span>MSA — 001</span>
        <span>Concept drawing</span>
      </figcaption>
    </figure>
  );
}
