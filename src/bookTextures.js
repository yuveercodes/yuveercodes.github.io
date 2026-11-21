import * as THREE from 'three'
import copy from './content.json'

const content = copy.book

const BLUE = '#1b09b7'
const WHITE = '#ffffff'
const WIDTH = 1200
const HEIGHT = 1667
const sans = (size, weight = 500) => `${weight} ${size}px 'Space Grotesk', Arial, sans-serif`
const serif = (size, italic = false) => `${italic ? 'italic ' : ''}${size}px 'Instrument Serif', Georgia, serif`

function text(context, value, x, y, font, color = BLUE) {
  context.font = font
  context.fillStyle = color
  context.textAlign = 'left'
  context.fillText(value, x, y)
}

function fittedText(context, value, x, y, width, fontForSize, size, color = BLUE) {
  context.font = fontForSize(size)
  while (context.measureText(value).width > width && size > 1) {
    size -= 1
    context.font = fontForSize(size)
  }
  text(context, value, x, y, fontForSize(size), color)
}

function paragraph(context, value, x, y, width = 1010, size = 39, color = BLUE, { lineHeight = 1.48, font = sans(size, 400) } = {}) {
  context.font = font
  context.fillStyle = color
  const words = value.split(' ')
  let line = ''
  for (const word of words) {
    const next = line ? `${line} ${word}` : word
    if (context.measureText(next).width > width && line) {
      context.fillText(line, x, y)
      y += size * lineHeight
      line = word
    } else line = next
  }
  context.fillText(line, x, y)
  return y + size * lineHeight
}

function star(context, x, y, radius = 60, color = BLUE, filled = false) {
  context.save()
  context.translate(x, y)
  context.beginPath()
  for (let i = 0; i < 8; i += 1) {
    const angle = i * Math.PI / 4 - Math.PI / 2
    const distance = i % 2 === 0 ? radius : radius * 0.26
    const point = [Math.cos(angle) * distance, Math.sin(angle) * distance]
    i === 0 ? context.moveTo(...point) : context.lineTo(...point)
  }
  context.closePath()
  context.lineWidth = 5
  context.strokeStyle = color
  context.fillStyle = color
  filled ? context.fill() : context.stroke()
  context.restore()
}

function photo(context, image, x, y, width, height, contain = false) {
  if (!image) return
  const ratio = contain ? Math.min(width / image.width, height / image.height) : Math.max(width / image.width, height / image.height)
  const drawnWidth = image.width * ratio
  const drawnHeight = image.height * ratio
  context.save()
  context.beginPath()
  context.rect(x, y, width, height)
  context.clip()
  context.drawImage(image, x + (width - drawnWidth) / 2, y + (height - drawnHeight) / 2, drawnWidth, drawnHeight)
  context.restore()
}

function label(context, value, y = 112, color = BLUE) {
  text(context, value, 88, y, sans(23, 700), color)
}

function footer(context, title, color = BLUE) {
  text(context, title, 88, 1584, sans(22, 600), color)
}

function canvasPage(draw, images, compact = false, pageName = 'cover') {
  const cover = pageName === 'cover'
  const canvas = document.createElement('canvas')
  canvas.width = cover ? (compact ? 1200 : 2048) : (compact ? 768 : WIDTH)
  canvas.height = Math.round(canvas.width * HEIGHT / WIDTH)
  const context = canvas.getContext('2d')
  context.scale(canvas.width / WIDTH, canvas.height / HEIGHT)
  context.fillStyle = cover ? WHITE : '#0f0085'
  context.fillRect(0, 0, WIDTH, HEIGHT)
  // Draw the supplied SVG as a page background, preserving its entire border.
  const background = cover ? null : images[pageName]
  if (background) context.drawImage(background, 0, 0, WIDTH, HEIGHT)
  if (cover) {
    context.fillStyle = 'rgba(27,9,183,.022)'
    for (let i = 0; i < 1800; i += 1) context.fillRect((i * 97.17) % WIDTH, (i * 61.33) % HEIGHT, 1.5, 1.5)
  }
  draw(context, images)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 8
  return texture
}

const painters = {
  cover(context, images) {
    label(context, content.coverLabel, 112)
    text(context, content.disciplines, 505, 560, sans(12, 600))
    text(context, content.hello, 250, 630, serif(60, true))
    const image = images.name
    if (image) context.drawImage(image, image.width * 0.024, image.height * 0.135, image.width * 0.952, image.height * 0.67, 42, 646, 1116, 393)
    else text(context, content.name, 80, 985, serif(280, true))
    text(context, content.surname, 445, 1119, sans(36, 700))
    star(context, 1092, 1102, 30)
    fittedText(context, content.title, 90, 1280, 1024, size => sans(size, 500), 54)
    paragraph(context, content.subtitle, 88, 1360, 940, 50, BLUE, { lineHeight: 1.18, font: serif(50, true) })
    footer(context, content.footer)
  },
  logicLeft(context) {
    fittedText(context, content.heading[0], 88, 205, 1024, size => sans(size, 500), 94, WHITE)
    fittedText(context, content.heading[1], 84, 350, 1024, size => serif(size, true), 138, WHITE)
    // The illustration begins around y=674; keep the longer byline above it.
    if (content.insideByline) paragraph(context, content.insideByline, 90, 435, 970, 42, WHITE, { lineHeight: 1.35 })
  },
  logicRight(context) {
    const headlineEnd = paragraph(context, content.introHeadline, 90, 235, 970, 78, WHITE, { lineHeight: 1.18, font: sans(78, 500) })
    let y = headlineEnd + 82
    for (const value of content.rightParagraphs) y = paragraph(context, value, 90, y, 970, 44, WHITE, { lineHeight: 1.5 }) + 58
  },

}

export async function createBookTextures(compact = false) {
  const sources = {
    name: '/assets/yuveer-name.png',
    logicLeft: content.artwork.insideLeft,
    logicRight: content.artwork.insideRight,
  }
  const images = {}
  await Promise.all(Object.entries(sources).map(async ([key, source]) => {
    const image = new Image()
    image.src = source
    try { await image.decode(); images[key] = image } catch (error) {
      if (key !== 'name') throw new Error(`Could not load book artwork: ${source}`, { cause: error })
      images[key] = null
    }
  }))
  await Promise.race([document.fonts.ready, new Promise((resolve) => setTimeout(resolve, 900))])
  const pages = Object.fromEntries(['cover', 'logicLeft', 'logicRight'].map(name => [name, canvasPage(painters[name], images, compact, name)]))
  return {
    leaves: [[pages.cover, pages.logicLeft]],
    finalPage: pages.logicRight,
    dispose: () => Object.values(pages).forEach((texture) => texture.dispose()),
  }
}
