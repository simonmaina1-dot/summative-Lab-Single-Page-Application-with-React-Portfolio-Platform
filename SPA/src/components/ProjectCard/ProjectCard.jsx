import './ProjectCard.css';

function ProjectCard({ project, onDelete }) {
  const { id, title, category, description, image, client, year } = project;

  return (
    <article className="project-card">
      <div className="project-image">
        <img src={image} alt={title} loading="lazy" />
        <div className="project-overlay">
          <span className="project-category">{category}</span>
        </div>
      </div>
      <div className="project-content">
        <div className="project-meta">
          <span className="project-client">{client}</span>
          <span className="project-year">{year}</span>
        </div>
        <h3 className="project-title">{title}</h3>
        <p className="project-description">{description}</p>
        <button 
          className="delete-btn"
          onClick={() => onDelete(id)}
          aria-label={`Delete ${title}`}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
          </svg>
          Delete
        </button>
      </div>
    </article>
  );
}

export default ProjectCard;

