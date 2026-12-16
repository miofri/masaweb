import { Link } from 'react-router-dom';

import PageIntro from '../components/PageIntro.jsx';
import DataState from '../components/DataState.jsx';
import MemberCard from '../components/MemberCard.jsx';
import useApiList from '../hooks/useApiList.js';
import { fetchTeam } from '../lib/api.js';

export default function Team() {
  const { data: members, status, retry } = useApiList(fetchTeam);

  return (
    <div className="container inner-page">
      <PageIntro
        number="01"
        title="Our team"
        description="Meet the students who keep the association running."
        note="Demo content / Team details to be added"
      />

      <DataState status={status} isEmpty={members.length === 0} onRetry={retry}>
        <div className="catalog-grid">
          {members.map((member) => (
            <MemberCard key={member.id} member={member} />
          ))}
        </div>
      </DataState>

      <div className="section-end">
        <Link className="text-link" to="/projects">
          See our projects ↗
        </Link>
      </div>
    </div>
  );
}
