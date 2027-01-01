import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { FaArrowLeft, FaArrowRight, FaExternalLinkAlt } from 'react-icons/fa'
import projects from '../data/Project.js'
import ReflectiveCard from '../components/ReflectiveCard.jsx'
import './AllProjectsPage.css'

function AllProjectsPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="all-projects-page">
      <Link to="/" className="all-projects-back">
        <FaArrowLeft aria-hidden="true" /> Back to Home
      </Link>

      <header className="all-projects-header">
        <span className="all-projects-kicker">Project Archive</span>
        <h1>All Projects</h1>
        <p>
          Browse all {projects.length} projects at a glance, including summaries and the
          technologies used. Open any project for full highlights and details.
        </p>
      </header>

      <div className="all-projects-list">
        {projects.map((project, index) => (
          <ReflectiveCard
            key={project.id}
            className="all-project-card"
            width="100%"
            height="100%"
            radius={20}
            theme="dark"
            tint="#6ba3be"
            metalness={0.85}
            roughness={0.38}
            grayscale={0.35}
            shine={0.9}
            glare={0.45}
            bevel={3}
            tiltStrength={6}
          >
            <article className="all-project-article">
              <div className="all-project-top">
                <div className="all-project-media">
                  <img src={project.image} alt={project.imageAlt} />
                </div>

                <div className="all-project-summary">
                  <span className="all-project-number">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h2>{project.title}</h2>
                  <p>{project.description}</p>
                  <div className="all-project-tech">
                    <span className="all-project-tech-label">Tech Stack</span>
                    <div className="tech-list">
                      {project.tech.map((item) => (
                        <span key={item} className="tech-item">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="all-project-actions">
                <Link to={`/project/${project.id}`} className="all-project-link">
                  Open Project Page <FaArrowRight aria-hidden="true" />
                </Link>
                {project.liveLink && (
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="all-project-link all-project-link--live"
                  >
                    Live Link <FaExternalLinkAlt aria-hidden="true" />
                  </a>
                )}
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="all-project-link all-project-link--source"
                  >
                    View Source Code <FaExternalLinkAlt aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          </ReflectiveCard>
        ))}
      </div>
    </div>
  )
}

export default AllProjectsPage

