import SectionLabel from './SectionLabel.jsx';

export default function PageIntro({ number, title, description, note }) {
  return (
    <div className="page-intro">
      <SectionLabel number={number}>Association</SectionLabel>

      <h1>
        {title}
        <span className="text-accent">.</span>
      </h1>

      <p className="page-description">{description}</p>
      {note && <p className="page-note">{note}</p>}
    </div>
  );
}
