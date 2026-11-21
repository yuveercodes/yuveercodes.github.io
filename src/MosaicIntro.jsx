import copy from './content.json'
import { useEffect, useRef } from 'react'

const blue = [27, 9, 183]
const pale = [244, 243, 255]
const ease = (value) => 1 - (1 - value) ** 3

// Each tile shares a timeline, with a curved delay that travels left to right.
// Canvas keeps the numeric flicker off React's render loop.
export default function MosaicIntro({ onComplete }) {
  const canvasRef = useRef(null)
  const overlayRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onComplete()
      return
    }

    const canvas = canvasRef.current
    const context = canvas.getContext('2d')
    if (!context) {
      onComplete()
      return
    }

    let width = 0
    let height = 0
    let columns = 0
    let rows = 0
    let tileSize = 0
    let frame = 0
    let finished = false
    const startedAt = performance.now()

    const finish = () => {
      if (finished) return
      finished = true
      onComplete()
    }

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      tileSize = width < 600 ? 40 : 64
      columns = Math.ceil(width / tileSize)
      rows = Math.ceil(height / tileSize)
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = width * ratio
      canvas.height = height * ratio
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
    }

    const draw = (now) => {
      const elapsed = now - startedAt
      context.clearRect(0, 0, width, height)
      let remaining = false

      for (let row = 0; row < rows; row += 1) {
        for (let column = 0; column < columns; column += 1) {
          const seed = (column * 31 + row * 17) % 29
          const ripple = Math.sin(row / rows * Math.PI * 2 + column * 0.16) * 105
          const delay = 420 + column / Math.max(columns - 1, 1) * 1120 + ripple + seed * 2
          const age = elapsed - delay
          if (age > 900) continue
          remaining = true

          const left = column * tileSize
          const top = row * tileSize
          if (age < 0) {
            context.fillStyle = '#1b09b7'
            context.fillRect(left, top, tileSize + 0.5, tileSize + 0.5)
            continue
          }

          const light = ease(Math.min(age / 270, 1))
          const color = blue.map((channel, index) => Math.round(channel + (pale[index] - channel) * light))
          const exit = Math.max(0, Math.min((age - 470) / 430, 1))
          const scale = 1 - ease(exit)
          const size = Math.max(tileSize * scale - 1, 0)
          const inset = (tileSize - size) / 2

          context.globalAlpha = 1 - exit
          context.fillStyle = `rgb(${color.join(',')})`
          context.fillRect(left + inset, top + inset, size, size)

          const numeral = (Math.floor(elapsed / 58) + seed + column + row) % 10
          context.globalAlpha = light * Math.max(0, 1 - exit * 2.5)
          context.fillStyle = '#1b09b7'
          context.font = `500 ${tileSize * 0.32}px 'Courier New', monospace`
          context.textAlign = 'center'
          context.textBaseline = 'middle'
          context.fillText(String(numeral), left + tileSize / 2, top + tileSize / 2)
          context.globalAlpha = 1
        }
      }

      overlayRef.current?.setAttribute('data-ready', 'true')
      if (remaining && !finished) frame = requestAnimationFrame(draw)
      else finish()
    }

    const escape = (event) => { if (event.key === 'Escape') finish() }
    resize()
    frame = requestAnimationFrame(draw)
    const fallback = window.setTimeout(finish, 4200)
    window.addEventListener('resize', resize)
    window.addEventListener('keydown', escape)

    return () => {
      finished = true
      cancelAnimationFrame(frame)
      clearTimeout(fallback)
      window.removeEventListener('resize', resize)
      window.removeEventListener('keydown', escape)
    }
  }, [onComplete])

  return (
    <div ref={overlayRef} className="mosaic-intro" role="status" aria-label="Revealing Yuveer's portfolio">
      <canvas ref={canvasRef} aria-hidden="true" />
      <button className="intro-skip" onClick={onComplete}>{copy.home.skip_intro}<span aria-hidden="true">↗</span></button>
    </div>
  )
}
