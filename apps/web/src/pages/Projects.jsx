import PageIntro from '../components/PageIntro.jsx';
import DataState from '../components/DataState.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import useApiList from '../hooks/useApiList.js';
import { fetchProjects } from '../lib/api.js';

//static project until we add api integration
export const projects = [
  {
    id: 'p-001',
    slug: 'signal-acquisition',
    name: 'Signal acquisition',
    category: 'Hardware / RF',
    status: 'Concept',
    summary:
      'Explore how signals are captured, conditioned and interpreted. From the first waveform to a repeatable measurement.',
    graphic: 'wave',
  },
  {
    id: 'p-002',
    slug: 'orbital-systems',
    name: 'Orbital systems',
    category: 'Systems / Space',
    status: 'Concept',
    summary:
      'Investigate the engineering behind spacecraft, ground stations and the exchange of information across distance.',
    graphic: 'orbit',
  },
  {
    id: 'p-003',
    slug: 'embedded-intelligence',
    name: 'Embedded intelligence',
    category: 'Firmware / Control',
    status: 'Concept',
    summary:
      'Build small, reliable systems that sense their environment, make decisions and communicate with the outside world.',
    graphic: 'chip',
  },
];

export default function Projects() {
  //const { data: projects, status, retry } = useApiList(fetchProjects); scaffolding for future api integration

  return (
    <div className="container inner-page">
      <PageIntro
        number="02"
        title="Our projects"
        description="We are a new association. This is where our project archive will grow."
        note="Demo content / Possible project areas"
      />

      {/*<DataState status={status} isEmpty={projects.length === 0} onRetry={retry}>*/}
      <div className="catalog-grid">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
      {/*</DataState>*/}
    </div>
  );
}
