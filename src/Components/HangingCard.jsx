import { useEffect, useId, useRef, useState } from 'react'
import profileImage from '../assets/jarif2.png'
import './HangingCard.css'

const profile = {
  name: 'Hasan Jarif',
  role: 'Cybersecurity | SOC | Network Security',
  photo: profileImage,
  bio: 'I focus on protecting digital assets, analyzing threats, and monitoring security logs.',
  stats: [['11+', 'projects'], ['20+', 'skills'], ['6+', 'languages']],
  skills: ['SIEM', 'Log Analysis', 'Threat Intelligence', 'Network Security'],
  links: [
    ['GitHub', 'https://github.com/jarif12538'],
    ['LinkedIn', 'https://www.linkedin.com/in/hasan-jarif-934543345'],
    ['Contact', '#contact'],
  ],
}

const SEGMENTS = 30
const SEGMENT_LENGTH = 13
const ROPE_LENGTH = SEGMENTS * SEGMENT_LENGTH
const CARD_WIDTH = 300

const getAnchor = (width, height, cardHeight) => ({
  x: width > 1100 ? width * 0.76 : width / 2,
  y: width > 1100
    ? -30
    : Math.max(-30, height - cardHeight - ROPE_LENGTH - 80),
})

function HangingCard() {
  const [flipped, setFlipped] = useState(false)
  const [imageFailed, setImageFailed] = useState(false)
  const stage = useRef(null)
  const card = useRef(null)
  const band = useRef(null)
  const tilt = useRef(null)
  const drag = useRef(null)
  const pathId = useId()

  useEffect(() => {
    if (!stage.current || !card.current || !band.current) return undefined

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
    let width = stage.current.clientWidth
    let height = stage.current.clientHeight
    let cardWidth = card.current.offsetWidth || CARD_WIDTH
    let cardHeight = card.current.offsetHeight || 440
    let anchor = getAnchor(width, height, cardHeight)
    const points = Array.from({ length: SEGMENTS + 1 }, (_, index) => {
      const progress = index / SEGMENTS
      const swingAmplitude = width <= 600
        ? Math.min(20, width * 0.05)
        : Math.min(42, width * 0.1)
      const sway = reducedMotion
        ? 0
        : Math.sin(progress * Math.PI / 2) * swingAmplitude
      const x = anchor.x + sway
      const y = anchor.y + index * SEGMENT_LENGTH
      return { x, y, px: x + sway * 0.1, py: y }
    })
    const center = {
      x: points[SEGMENTS].x,
      y: points[SEGMENTS].y + cardHeight / 2,
    }
    points.push({ ...center, px: center.x, py: center.y })
    stage.current.getCenter = () => points[SEGMENTS + 1]

    const step = () => {
      const activeDrag = drag.current
      points.forEach((point, index) => {
        if (index === 0) {
          point.x = anchor.x
          point.y = anchor.y
          return
        }
        const vx = (point.x - point.px) * 0.985
        const vy = (point.y - point.py) * 0.985
        point.px = point.x
        point.py = point.y
        point.x += vx
        point.y += vy + 0.55
      })

      const end = points[points.length - 1]
      if (activeDrag) {
        end.x = activeDrag.tx
        end.y = activeDrag.ty
      }

      for (let iteration = 0; iteration < 30; iteration += 1) {
        for (let index = 0; index < points.length - 1; index += 1) {
          const first = points[index]
          const second = points[index + 1]
          const length = index === SEGMENTS ? cardHeight / 2 : SEGMENT_LENGTH
          const dx = second.x - first.x
          const dy = second.y - first.y
          const distance = Math.hypot(dx, dy) || 1
          const firstWeight = index === 0 ? 0 : 1
          const secondWeight = activeDrag && second === end ? 0 : index === SEGMENTS - 1 ? 0.4 : 1
          if (firstWeight + secondWeight === 0) continue
          const force = (distance - length) / distance / (firstWeight + secondWeight)
          first.x += dx * force * firstWeight
          first.y += dy * force * firstWeight
          second.x -= dx * force * secondWeight
          second.y -= dy * force * secondWeight
        }
      }
    }

    const draw = () => {
      if (!card.current || !band.current) return
      const attachment = points[SEGMENTS]
      const end = points[SEGMENTS + 1]
      const angle = Math.atan2(attachment.x - end.x, end.y - attachment.y)
      card.current.style.transform =
        `translate(${attachment.x - cardWidth / 2}px, ${attachment.y}px) rotate(${angle}rad)`
      let path = `M ${points[0].x} ${points[0].y}`
      for (let index = 1; index < SEGMENTS; index += 1) {
        const point = points[index]
        const next = points[index + 1]
        path += ` Q ${point.x} ${point.y} ${(point.x + next.x) / 2} ${(point.y + next.y) / 2}`
      }
      band.current.setAttribute('d', `${path} L ${attachment.x} ${attachment.y}`)
    }

    let frame
    let last = performance.now()
    let accumulator = 0
    const animate = (now) => {
      accumulator += Math.min(now - last, 100)
      last = now
      while (accumulator >= 16.6) {
        step()
        accumulator -= 16.6
      }
      draw()
      frame = window.requestAnimationFrame(animate)
    }

    const resizeObserver = new ResizeObserver(() => {
      if (!stage.current || !card.current) return
      const nextWidth = stage.current.clientWidth
      const nextHeight = stage.current.clientHeight
      const nextCardWidth = card.current.offsetWidth || CARD_WIDTH
      const nextCardHeight = card.current.offsetHeight || 440
      if (
        nextWidth === width &&
        nextHeight === height &&
        nextCardWidth === cardWidth &&
        nextCardHeight === cardHeight
      ) return
      width = nextWidth
      height = nextHeight
      cardWidth = nextCardWidth
      cardHeight = nextCardHeight
      anchor = getAnchor(width, height, cardHeight)
      points.forEach((point, index) => {
        point.x = anchor.x
        point.y = anchor.y + index * SEGMENT_LENGTH
        point.px = point.x
        point.py = point.y
      })
      const end = points[SEGMENTS + 1]
      end.x = anchor.x
      end.y = points[SEGMENTS].y + cardHeight / 2
      end.px = end.x
      end.py = end.y
      drag.current = null
      draw()
    })

    draw()
    if (!reducedMotion) frame = window.requestAnimationFrame(animate)
    resizeObserver.observe(stage.current)
    return () => {
      if (frame !== undefined) window.cancelAnimationFrame(frame)
      resizeObserver.disconnect()
    }
  }, [])

  const getLocalPosition = (event) => {
    if (!stage.current) return null
    const rect = stage.current.getBoundingClientRect()
    return { x: event.clientX - rect.left, y: event.clientY - rect.top }
  }

  const handlePointerDown = (event) => {
    if (event.target.closest('a, button') || !stage.current) return
    event.currentTarget.setPointerCapture(event.pointerId)
    const position = getLocalPosition(event)
    if (!position || typeof stage.current.getCenter !== 'function') return
    const hangingPoint = stage.current.getCenter()
    drag.current = {
      ox: hangingPoint.x - position.x,
      oy: hangingPoint.y - position.y,
      tx: hangingPoint.x,
      ty: hangingPoint.y,
      sx: position.x,
      sy: position.y,
      moved: false,
    }
  }

  const handlePointerMove = (event) => {
    if (!tilt.current) return
    const rect = event.currentTarget.getBoundingClientRect()
    if (!rect.width || !rect.height) return
    const x = (event.clientX - rect.left) / rect.width
    const y = (event.clientY - rect.top) / rect.height
    tilt.current.style.setProperty('--card-rx', `${(0.5 - y) * 14}deg`)
    tilt.current.style.setProperty('--card-ry', `${(x - 0.5) * 18}deg`)

    const activeDrag = drag.current
    const position = getLocalPosition(event)
    if (!activeDrag || !position || !stage.current) return
    if (Math.hypot(position.x - activeDrag.sx, position.y - activeDrag.sy) > 6) {
      activeDrag.moved = true
    }
    const anchor = getAnchor(
      stage.current.clientWidth,
      stage.current.clientHeight,
      card.current?.offsetHeight ?? 440,
    )
    const anchorX = anchor.x
    const anchorY = anchor.y
    const dx = position.x + activeDrag.ox - anchorX
    const dy = position.y + activeDrag.oy - anchorY
    const distance = Math.hypot(dx, dy) || 1
    const scale = Math.min(1, (ROPE_LENGTH + (card.current?.offsetHeight ?? 440) / 2) / distance)
    activeDrag.tx = anchorX + dx * scale
    activeDrag.ty = anchorY + dy * scale
  }

  const resetTilt = () => {
    if (!tilt.current) return
    tilt.current.style.setProperty('--card-rx', '0deg')
    tilt.current.style.setProperty('--card-ry', '0deg')
  }

  const handlePointerUp = () => {
    if (drag.current && !drag.current.moved) setFlipped((current) => !current)
    drag.current = null
  }

  return (
    <div className="hanging-card-stage" ref={stage} aria-label="Interactive profile card">
      <div className="hanging-card-wordmark" aria-hidden="true">H.J</div>
      <svg className="hanging-card-rope" aria-hidden="true">
        <path id={pathId} ref={band} className="hanging-card-band" fill="none" strokeLinejoin="round" />
        <text className="hanging-card-rope-text" dy="4">
          <textPath href={`#${pathId}`}>{`${profile.name}   ✦   `.repeat(4)}</textPath>
        </text>
      </svg>

      <div
        className="hanging-card"
        ref={card}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => { drag.current = null }}
        onPointerLeave={resetTilt}
      >
        <div className="hanging-card-clip" />
        <div className="hanging-card-tilt" ref={tilt}>
          <div className={`hanging-card-inner${flipped ? ' is-flipped' : ''}`}>
            <div className={`hanging-card-face hanging-card-front${flipped ? ' is-hidden' : ''}`}>
              {profile.photo && !imageFailed ? (
                <img
                  src={profile.photo}
                  alt={profile.name}
                  draggable="false"
                  className="hanging-card-photo"
                  onError={() => setImageFailed(true)}
                />
              ) : (
                <span className="hanging-card-initials" aria-hidden="true">HJ</span>
              )}
              <div className="hanging-card-front-details">
                <h2>{profile.name}</h2>
                <p>{profile.role}</p>
                <button type="button" onClick={() => setFlipped(true)}>View profile</button>
              </div>
            </div>
            <div className={`hanging-card-face hanging-card-back${flipped ? '' : ' is-hidden'}`}>
              <h3>{profile.bio}</h3>
              <dl className="hanging-card-stats">
                {profile.stats.map(([value, label]) => (
                  <div key={label}>
                    <dt>{value}</dt>
                    <dd>{label}</dd>
                  </div>
                ))}
              </dl>
              <ul className="hanging-card-skills">
                {profile.skills.map((skill) => <li key={skill}>{skill}</li>)}
              </ul>
              <nav className="hanging-card-links" aria-label="Profile links">
                {profile.links.map(([label, url]) => (
                  <a
                    key={label}
                    href={url}
                    target={url.startsWith('http') ? '_blank' : undefined}
                    rel={url.startsWith('http') ? 'noreferrer' : undefined}
                  >
                    {label}
                  </a>
                ))}
              </nav>
              <button type="button" className="hanging-card-back-button" onClick={() => setFlipped(false)}>
                Flip back
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HangingCard
