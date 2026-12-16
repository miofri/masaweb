import PageIntro from '../components/PageIntro.jsx';
import DataState from '../components/DataState.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import useApiList from '../hooks/useApiList.js';
import { fetchProjects } from '../lib/api.js';

export default function Projects() {
  const { data: projects, status, retry } = useApiList(fetchProjects);

  return (
    <div className="container inner-page">
      <PageIntro
        number="02"
        title="Our projects"
        description="We are a new association. This is where our project archive will grow."
        note="Demo content / Possible project areas"
      />

      <DataState status={status} isEmpty={projects.length === 0} onRetry={retry}>
        <div className="catalog-grid">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </DataState>
    </div>
  );
}
