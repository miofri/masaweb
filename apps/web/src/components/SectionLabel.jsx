// The bracketed numbers reference sections in the retro editorial layout.
// The label is text, not an interactive control.
export default function SectionLabel({ number, children }) {
  return (
    <p className="section-label">
      <span className="text-accent">[{number}]</span> / {children}
    </p>
  );
}
