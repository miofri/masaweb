import { Link } from 'react-router-dom';

import PageIntro from '../components/PageIntro.jsx';
import DataState from '../components/DataState.jsx';
import MemberCard from '../components/MemberCard.jsx';
import useApiList from '../hooks/useApiList.js';
import { fetchTeam } from '../lib/api.js';

//we use a placeholder list of members for now, until we have a backend api to fetch from
export const members = [
  {
    id: 'm-001',
    name: 'Member name',
    role: 'Chair',
    bio: 'Example profile for the association chair.',
    initials: 'CH',
  },
  {
    id: 'm-002',
    name: 'Member name',
    role: 'Secretary',
    bio: 'Example profile for the association secretary.',
    initials: 'SE',
  },
  {
    id: 'm-003',
    name: 'Member name',
    role: 'Project coordinator',
    bio: 'Example profile for a student coordinating projects.',
    initials: 'PC',
  },
];

export default function Team() {
  //const { data: members, status, retry } = useApiList(fetchTeam); //future scaffolding for api integration

  return (
    <div className="container inner-page">
      <PageIntro
        number="01"
        title="Our team"
        description="Meet the students who keep the association running."
        note="Demo content / Team details to be added"
      />

      {/*<DataState status={status} isEmpty={members.length === 0} onRetry={retry}>*/}
      <div className="catalog-grid">
        {members.map((member) => (
          <MemberCard key={member.id} member={member} />
        ))}
      </div>
      {/*</DataState>*/}

      <div className="section-end">
        <Link className="text-link" to="/projects">
          See our projects ↗
        </Link>
      </div>
    </div>
  );
}
