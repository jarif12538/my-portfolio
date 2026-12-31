import { Link } from 'react-router-dom'
import './ProjectCard.css'

function ProjectCard({ id, image, imageAlt, title, description, tech }) {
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
        <Link to={`/project/${id}`} className="project-link">
          View Project
        </Link>
      </div>
    </div>
  )
}

export default ProjectCard