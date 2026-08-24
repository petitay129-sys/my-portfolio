import { Link } from 'react-router-dom';
import { projects } from '../data/projects';

export default function Projects() {
  return (
    <section className="page">
      <div className="page-header">
        <p className="eyebrow">MY WORK</p>
        <h1>Projects</h1>
        <p>
          Here are some of the projects I have created while learning
          application development.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.id}>
            <div className="project-number">
              {String(project.id).padStart(2, '0')}
            </div>

            <h2>{project.title}</h2>

            <p>{project.description}</p>

            <div className="technology-list">
              {project.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>

            <Link
              to={`/projects/${project.id}`} key={project.id}
              className="project-link"
            >
              View Project →
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}