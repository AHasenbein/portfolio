import { useEffect, useRef } from 'react'

const LINK = 120
const LIGHT_R = 220
const TAU = Math.PI * 2
const WHITE = '#fff'
const SPECTRUM = Array.from({ length: 360 }, (_, hue) => `hsl(${hue}, 100%, 65%)`)
// Light mode: dark particles and a deeper spectrum so both read on a pale page.
const INK = '#1d1d1f'
const SPECTRUM_LIGHT = Array.from({ length: 360 }, (_, hue) => `hsl(${hue}, 100%, 45%)`)

export default function Particles({ className = '' }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const parent = canvas.parentElement
    const ctx = canvas.getContext('2d')
    if (!parent || !ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const noHover = window.matchMedia('(hover: none)')
    let particles = []
    let width = 0
    let height = 0
    let lightX = 0
    let lightY = 0
    let pointerX = 0
    let pointerY = 0
    let lastMove = -Infinity
    let elapsed = 0
    let previousTime
    let frameId = null
    let resizeTimer
    let onScreen = false
    let needsDraw = true
    let base = WHITE
    let spectrum = SPECTRUM

    function draw(now, step, isStatic) {
      if (isStatic) {
        lightX = width * 0.65
        lightY = height * 0.4
      } else {
        const followingPointer = !noHover.matches && now - lastMove < 4000
        const targetX = followingPointer ? pointerX : width * (0.5 + 0.38 * Math.sin(elapsed * 0.31))
        const targetY = followingPointer ? pointerY : height * (0.5 + 0.34 * Math.sin(elapsed * 0.47 + 0.8))
        const smoothing = 1 - 0.88 ** step
        lightX += (targetX - lightX) * smoothing
        lightY += (targetY - lightY) * smoothing
      }

      for (const particle of particles) {
        if (step > 0) {
          const dx = particle.x - lightX
          const dy = particle.y - lightY
          const distanceSquared = dx * dx + dy * dy
          const push = Math.max(0, 1 - distanceSquared / LIGHT_R ** 2)
          const damping = 1 - 0.95 ** step
          const force = push * 0.65 / Math.max(25, Math.sqrt(distanceSquared))
          particle.pushX += (dx * force - particle.pushX) * damping
          particle.pushY += (dy * force - particle.pushY) * damping
          particle.x += (particle.vx + particle.pushX) * step
          particle.y += (particle.vy + particle.pushY) * step
          particle.x -= Math.floor(particle.x / width) * width
          particle.y -= Math.floor(particle.y / height) * height
        }

        const dx = particle.x - lightX
        const dy = particle.y - lightY
        particle.light = Math.max(0, 1 - (dx * dx + dy * dy) / LIGHT_R ** 2)
        particle.hue = particle.x / width * 300 + elapsed * 7
      }

      ctx.clearRect(0, 0, width, height)
      ctx.lineWidth = 1
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i]
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const distanceSquared = dx * dx + dy * dy
          if (distanceSquared >= LINK ** 2) continue

          // Both endpoints must be lit to keep spectral lines inside the light.
          const light = a.light > 0 && b.light > 0 ? (a.light + b.light) / 2 : 0
          ctx.strokeStyle = light > 0 ? spectrum[Math.round((a.hue + b.hue) / 2) % 360] : base
          ctx.globalAlpha = (1 - Math.sqrt(distanceSquared) / LINK) * (0.10 + 0.45 * light)
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(b.x, b.y)
          ctx.stroke()
        }
      }

      for (const particle of particles) {
        const { x, y, radius, light, hue } = particle
        ctx.fillStyle = light > 0 ? spectrum[Math.round(hue) % 360] : base
        if (light > 0) {
          ctx.globalAlpha = 0.13 * light
          ctx.beginPath()
          ctx.arc(x, y, radius * (1.6 + light), 0, TAU)
          ctx.fill()
        }
        ctx.globalAlpha = 0.28 + 0.57 * light
        ctx.beginPath()
        ctx.arc(x, y, radius * (1 + 0.55 * light), 0, TAU)
        ctx.fill()
      }
    }

    function stop() {
      if (frameId !== null) window.cancelAnimationFrame(frameId)
      frameId = null
      previousTime = undefined
    }

    function animate(now) {
      frameId = null
      const delta = previousTime === undefined ? 0 : Math.min(now - previousTime, 40)
      previousTime = now
      elapsed += delta / 1000
      draw(now, delta / (1000 / 60), false)
      syncDrawing()
    }

    function syncDrawing() {
      if (!onScreen || document.hidden || !width || !height) {
        stop()
      } else if (reducedMotion.matches) {
        stop()
        if (needsDraw) {
          draw(0, 0, true)
          needsDraw = false
        }
      } else if (frameId === null) {
        frameId = window.requestAnimationFrame(animate)
      }
    }

    function resize() {
      width = parent.clientWidth
      height = parent.clientHeight
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      lightX = width * 0.65
      lightY = height * 0.4
      if (width && height) {
        ctx.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0)
        const count = Math.max(60, Math.min(Math.round(width * height / 7500), 230))
        particles = Array.from({ length: count }, () => ({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: 0.6 + Math.random() * 1.2,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          pushX: 0,
          pushY: 0,
          light: 0,
          hue: 0,
        }))
      }
      needsDraw = true
      syncDrawing()
    }

    function scheduleResize() {
      window.clearTimeout(resizeTimer)
      resizeTimer = window.setTimeout(resize, 150)
    }

    function movePointer(event) {
      if (noHover.matches || event.pointerType === 'touch') return
      const rect = canvas.getBoundingClientRect()
      pointerX = event.clientX - rect.left
      pointerY = event.clientY - rect.top
      lastMove = performance.now()
    }

    function clearPointer() {
      lastMove = -Infinity
    }

    function leaveWindow(event) {
      if (!event.relatedTarget) clearPointer()
    }

    function changeMotion() {
      needsDraw = true
      syncDrawing()
    }

    function readTheme() {
      const light = document.documentElement.dataset.theme === 'light'
      base = light ? INK : WHITE
      spectrum = light ? SPECTRUM_LIGHT : SPECTRUM
    }

    function changeTheme() {
      readTheme()
      changeMotion()
    }

    const resizeObserver = new ResizeObserver(scheduleResize)
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting
      syncDrawing()
    })

    const themeObserver = new MutationObserver(changeTheme)

    readTheme()
    resize()
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    resizeObserver.observe(parent)
    intersectionObserver.observe(canvas)
    window.addEventListener('resize', scheduleResize)
    window.addEventListener('pointermove', movePointer, { passive: true })
    window.addEventListener('pointerout', leaveWindow)
    window.addEventListener('blur', clearPointer)
    document.addEventListener('visibilitychange', syncDrawing)
    reducedMotion.addEventListener('change', changeMotion)
    noHover.addEventListener('change', clearPointer)

    return () => {
      window.clearTimeout(resizeTimer)
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      themeObserver.disconnect()
      window.removeEventListener('resize', scheduleResize)
      window.removeEventListener('pointermove', movePointer)
      window.removeEventListener('pointerout', leaveWindow)
      window.removeEventListener('blur', clearPointer)
      document.removeEventListener('visibilitychange', syncDrawing)
      reducedMotion.removeEventListener('change', changeMotion)
      noHover.removeEventListener('change', clearPointer)
      stop()
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`absolute inset-0 h-full w-full${className ? ` ${className}` : ''}`}
    />
  )
}
