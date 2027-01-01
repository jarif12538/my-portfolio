import { Link } from 'react-router-dom'
import { FaExternalLinkAlt } from 'react-icons/fa'
import './ProjectCard.css'

function ProjectCard({ id, image, imageAlt, title, description, tech, liveLink }) {
  return (
    <div className="project-card">
      <div className="project-card-preview">
        <img src={image} alt={imageAlt} />
      </div>
      <div className="project-card-copy">
        <h1>{title}</h1>
        <p>{description}</p>
        <div className="tech-list">
          {tech.map((item) => (
            <span key={item} className="tech-item">
              {item}
            </span>
          ))}
        </div>
        <div className="project-card-actions">
          <Link to={`/project/${id}`} className="project-link">
            View Project
          </Link>
          {liveLink && (
            <a
              href={liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link project-link--live"
            >
              Live Demo <FaExternalLinkAlt aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProjectCard