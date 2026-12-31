import {
  SiCss,
  SiDocker,
  SiFigma,
  SiFirebase,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiLinux,
  SiMongodb,
  SiNodedotjs,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from 'react-icons/si'
import './OrbitLogos.css'

const rings = [
  {
    radius: 220,
    duration: 42,
    tools: [
      { name: 'JavaScript', icon: SiJavascript, color: '#f0db4f' },
      { name: 'TypeScript', icon: SiTypescript, color: '#3178c6' },
      { name: 'HTML5', icon: SiHtml5, color: '#e34f26' },
      { name: 'CSS3', icon: SiCss, color: '#1572b6' },
      { name: 'Git', icon: SiGit, color: '#f05032' },
    ],
  },
  {
    radius: 325,
    duration: 58,
    tools: [
      { name: 'React', icon: SiReact, color: '#61dafb' },
      { name: 'Node.js', icon: SiNodedotjs, color: '#8cc84b' },
      { name: 'MongoDB', icon: SiMongodb, color: '#47a248' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#38bdf8' },
      { name: 'Firebase', icon: SiFirebase, color: '#ffca28' },
      { name: 'Figma', icon: SiFigma, color: '#f24e1e' },
    ],
  },
  {
    radius: 430,
    duration: 76,
    tools: [
      { name: 'Python', icon: SiPython, color: '#ffd343' },
      { name: 'Docker', icon: SiDocker, color: '#2496ed' },
      { name: 'Linux', icon: SiLinux, color: '#e8f2f0' },
      { name: 'JavaScript', icon: SiJavascript, color: '#f0db4f' },
      { name: 'React', icon: SiReact, color: '#61dafb' },
      { name: 'Git', icon: SiGit, color: '#f05032' },
    ],
  },
]

function OrbitLogos() {
  return (
    <div className="orbit-logos" aria-hidden="true">
      {rings.map(({ radius, duration, tools }, ringIndex) => (
        <div
          className={`orbit-ring orbit-ring--${ringIndex + 1}`}
          key={ringIndex}
          style={{ '--orbit-diameter': `${radius * 2}px` }}
        >
          <div className="orbit-ring-line" />
          <div
            className="orbit-ring-motion"
            style={{ '--orbit-duration': `${duration}s` }}
          >
            {tools.map(({ name, icon: Icon, color }, index) => {
              const angle = (index / tools.length) * Math.PI * 2 - Math.PI / 2
              const x = Math.cos(angle) * radius
              const y = Math.sin(angle) * radius

              return (
                <span
                  className="orbit-logo"
                  key={`${name}-${index}`}
                  title={name}
                  style={{
                    left: `calc(50% + ${x}px)`,
                    top: `calc(50% + ${y}px)`,
                    '--orbit-color': color,
                  }}
                >
                  <span className="orbit-logo-upright">
                    <Icon />
                  </span>
                </span>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}

export default OrbitLogos
