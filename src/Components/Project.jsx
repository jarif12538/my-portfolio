import { Link } from 'react-router-dom'
import { FaArrowRight } from 'react-icons/fa'
import './Project.css'
import ProjectCard from './ProjectCard.jsx'
import projects from '../data/Project.js'
import useOnScreen from '../Hooks/scroll_effect.js'
import ScrollStack, { ScrollStackItem } from '../components/ScrollStack.jsx'

const FEATURED_COUNT = 4

function Projects() {
  const [ref, isVisible] = useOnScreen()
  const featuredProjects = projects.slice(0, FEATURED_COUNT)

  return (
    <section
      id="projects"
      className={`projects ${isVisible ? 'is-visible' : ''}`}
      ref={ref}
    >
      <h2>My Projects</h2>
      <ScrollStack
        className="projects-stack"
        itemDistance={180}
        itemStackDistance={36}
        stackPosition="18%"
        itemScale={0.035}
        baseScale={0.96}
        dimAmount={0.12}
        holdDistance={180}
        smoothScroll={false}
        useWindowScroll
      >
        {featuredProjects.map((project) => (
          <ScrollStackItem key={project.id} itemClassName="projects-stack-card">
            <ProjectCard
              id={project.id}
              image={project.image}
              imageAlt={project.imageAlt}
              title={project.title}
              description={project.description}
              tech={project.tech}
              liveLink={project.liveLink}
            />
          </ScrollStackItem>
        ))}
      </ScrollStack>
      <div className="projects-view-all">
        <Link to="/projects" className="projects-view-all-btn">
          View All Projects <FaArrowRight aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}

export default Projects