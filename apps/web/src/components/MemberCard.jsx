export default function MemberCard({ member }) {
  return (
    <article className="catalog-card member-card">
      {/* Replace this placeholder with a consented photo when available. */}
      <div className="member-portrait">
        <span className="member-initials" aria-hidden="true">
          {member.initials}
        </span>
        <span className="portrait-caption">Photo placeholder</span>
      </div>

      <div className="card-content">
        <p className="card-meta">{member.role}</p>
        <h2>{member.name}</h2>
        <p>{member.bio}</p>
      </div>
    </article>
  );
}
