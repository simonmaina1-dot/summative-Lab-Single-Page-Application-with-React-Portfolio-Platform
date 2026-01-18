import ProjectCard from '../ProjectCard/ProjectCard';
import './ProjectList.css';

function ProjectList({ projects, onDeleteProject }) {
  if (projects.length === 0) {
    return (
      <div className="no-projects">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
        </svg>
        <h3>No projects found</h3>
        <p>Try adjusting your search or filter criteria</p>
      </div>
    );
  }

  return (
    <section className="project-list" id="projects">
      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard 
            key={project.id} 
            project={project}
            onDelete={onDeleteProject}
          />
        ))}
      </div>
    </section>
  );
}

export default ProjectList;

