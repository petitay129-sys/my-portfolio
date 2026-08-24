import { Link, useParams } from 'react-router-dom';
import { projects } from '../data/projects';

export default function ProjectDetail() {
  const { id } = useParams();

  const project = projects.find(
    (project) => project.id === Number(id)
  );

  if (!project) {
    return (
      <section className="page not-found">
        <p className="eyebrow">PROJECT ERROR</p>
        <h1>Project Not Found</h1>
        <p>
          Sorry, we could not find a project with the ID "{id}".
        </p>

        <Link to="/projects" className="button primary">
          Back to Projects
        </Link>
      </section>
    );
  }

  return (
    <section className="page">
      <Link to="/projects" className="back-link">
        ← Back to Projects
      </Link>

      <div className="detail-card">
        <p className="project-number">
          PROJECT {String(project.id).padStart(2, '0')}
        </p>

        <h1>{project.title}</h1>

        <p className="detail-description">
          {project.description}
        </p>

        <div className="detail-section">
          <h2>Technologies Used</h2>

          <div className="technology-list">
            {project.technologies.map((technology) => (
              <span key={technology}>{technology}</span>
            ))}
          </div>
        </div>

        <div className="detail-section">
          <h2>Project Details</h2>
          <p>{project.details}</p>
          {project.link && (
            <a href={project.link} target="_blank" rel="nonreferrer" className="cta-button">
                View Project
            </a>
          )}
        </div>
      </div>
    </section>
  );
}