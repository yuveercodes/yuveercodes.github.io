import * as THREE from 'three'
import { createBookTextures } from './bookTextures.js'
import { createLeafGeometry, leafProgress, PAGE_HEIGHT, PAGE_WIDTH, poseLeaf } from './bookGeometry.js'
import { chapterAtProgress } from './bookContent.js'

export function createBookScene(host, { getProgress, onChapter, onReadingPage, onReady, onError }) {
  let renderer
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' })
  } catch {
    onError()
    return () => {}
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75))
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.NoToneMapping
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap
  renderer.domElement.setAttribute('aria-hidden', 'true')
  host.appendChild(renderer.domElement)

  const scene = new THREE.Scene()
  scene.background = new THREE.Color('#ffffff')
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100)
  const book = new THREE.Group()
  scene.add(book)
  scene.add(new THREE.AmbientLight(0xffffff, 1.5))
  const light = new THREE.DirectionalLight(0xffffff, 2)
  light.position.set(-3, 6, 9)
  light.castShadow = true
  light.shadow.mapSize.set(2048, 2048)
  light.shadow.camera.left = -9
  light.shadow.camera.right = 9
  light.shadow.camera.top = 9
  light.shadow.camera.bottom = -9
  light.shadow.normalBias = 0.035
  light.shadow.bias = -0.0002
  light.shadow.radius = 4
  scene.add(light)

  const paperMaterial = new THREE.MeshStandardMaterial({ color: '#fffefa', roughness: 1 })
  const clothMaterial = new THREE.MeshStandardMaterial({ color: '#1b09b7', roughness: 0.9 })
  const tableMaterial = new THREE.MeshBasicMaterial({ color: '#ffffff' })
  const table = new THREE.Mesh(new THREE.PlaneGeometry(150, 150), tableMaterial)
  table.position.z = -0.24
  scene.add(table)
  const shadowMaterial = new THREE.ShadowMaterial({ opacity: 0 })
  const shadowPlane = new THREE.Mesh(new THREE.PlaneGeometry(150, 150), shadowMaterial)
  shadowPlane.position.z = -0.238
  shadowPlane.receiveShadow = true
  scene.add(shadowPlane)

  function block(width, height, depth, material, x, z) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), material)
    mesh.position.set(x, 0, z)
    mesh.castShadow = true
    mesh.receiveShadow = true
    book.add(mesh)
    return mesh
  }

  const rightCover = block(PAGE_WIDTH + 0.1, PAGE_HEIGHT + 0.12, 0.1, clothMaterial, PAGE_WIDTH / 2, -0.12)
  const rightStack = block(PAGE_WIDTH - 0.015, PAGE_HEIGHT - 0.035, 0.09, paperMaterial, PAGE_WIDTH / 2, -0.055)
  const leftCover = block(PAGE_WIDTH + 0.1, PAGE_HEIGHT + 0.12, 0.1, clothMaterial, -PAGE_WIDTH / 2, -0.12)
  const leftStack = block(PAGE_WIDTH - 0.015, PAGE_HEIGHT - 0.035, 0.05, paperMaterial, -PAGE_WIDTH / 2, -0.025)
  const spine = new THREE.Mesh(new THREE.CylinderGeometry(0.067, 0.067, PAGE_HEIGHT + 0.1, 16), clothMaterial)
  spine.position.set(0, 0, -0.07)
  spine.castShadow = true
  book.add(spine)

  let textures
  let stopped = false
  let frame = 0
  let previousTime = performance.now()
  let displayedProgress = getProgress()
  let previousChapter = -1
  let previousReadingPage = -1
  let dirty = true
  let visible = true
  const leaves = []
  const white = new THREE.Color('#ffffff')
  const tabletop = new THREE.Color('#ebeaff')

  const resize = () => {
    const width = Math.max(host.clientWidth, 1)
    const height = Math.max(host.clientHeight, 1)
    renderer.setSize(width, height)
    camera.aspect = width / height
    camera.updateProjectionMatrix()
    dirty = true
  }
  const observe = new ResizeObserver(resize)
  observe.observe(host)
  const visibility = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    dirty = true
  })
  visibility.observe(host)
  resize()

  const contextLost = (event) => { event.preventDefault(); onError() }
  renderer.domElement.addEventListener('webglcontextlost', contextLost)

  const update = (now) => {
    if (stopped) return
    const delta = Math.min((now - previousTime) / 1000, 0.06)
    previousTime = now
    const target = getProgress()
    const moving = Math.abs(target - displayedProgress) > 0.00002
    displayedProgress = moving ? THREE.MathUtils.damp(displayedProgress, target, 9, delta) : target
    if (visible && (dirty || moving)) {
      const zoom = THREE.MathUtils.smoothstep(displayedProgress, 0, 0.12)
      const opening = leafProgress(displayedProgress, 0)
      const portrait = window.innerWidth < window.innerHeight
      const reading = THREE.MathUtils.smoothstep(displayedProgress, 0.36, 0.48)
      const pagePan = THREE.MathUtils.smoothstep(displayedProgress, 0.65, 0.79)
      const spreadFocus = PAGE_WIDTH / 2 * (1 - opening)
      const focusX = THREE.MathUtils.lerp(spreadFocus, THREE.MathUtils.lerp(-PAGE_WIDTH / 2, PAGE_WIDTH / 2, pagePan), portrait ? reading : 0)
      const nearHeight = Math.max(2.1, PAGE_WIDTH / camera.aspect * 0.98)
      // Keep the turn close on phones, then frame one complete page at a time.
      const farHeight = portrait
        ? Math.max(PAGE_HEIGHT * 1.1, PAGE_WIDTH * 1.4 / camera.aspect)
        : Math.max(PAGE_HEIGHT * 1.15, (PAGE_WIDTH * 2 + 0.4) / camera.aspect)
      const pageHeight = Math.max(PAGE_HEIGHT * 1.08, PAGE_WIDTH * 1.08 / camera.aspect)
      const visibleHeight = THREE.MathUtils.lerp(THREE.MathUtils.lerp(nearHeight, farHeight, zoom), pageHeight, portrait ? reading : 0)
      const turnLift = Math.max(0, ...leaves.map((leaf, index) => Math.sin(Math.PI * leafProgress(displayedProgress, index))))
      const distance = visibleHeight / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))) * (1 + turnLift * 0.1)
      // Dolly straight back from the cover's center before introducing the turn.
      // Transform the target with the book so rotation never shifts the framing.
      const tilt = 0.18 * opening * (1 - (portrait ? reading : 0))
      book.rotation.z = -0.025 * opening * (1 - (portrait ? reading : 0))
      const targetX = focusX * Math.cos(book.rotation.z)
      const targetY = focusX * Math.sin(book.rotation.z) + turnLift * 0.55
      camera.position.set(targetX, targetY - distance * tilt, distance * Math.sqrt(1 - tilt * tilt))
      camera.lookAt(targetX, targetY, 0)
      tableMaterial.color.copy(white).lerp(tabletop, zoom)
      scene.background.copy(white).lerp(tabletop, zoom)
      host.parentElement.style.backgroundColor = `#${tableMaterial.color.getHexString()}`
      shadowMaterial.opacity = 0.22 * zoom
      rightCover.visible = zoom > 0.001
      rightStack.visible = zoom > 0.001
      spine.visible = zoom > 0.001
      leftCover.visible = opening > 0.002
      leftStack.visible = opening > 0.002
      leftCover.scale.x = Math.max(opening, 0.001)
      leftCover.position.x = -PAGE_WIDTH / 2 * opening
      leftStack.scale.x = Math.max(opening, 0.001)
      leftStack.position.x = -PAGE_WIDTH / 2 * opening

      leaves.forEach((leaf, index) => {
        const turn = leafProgress(displayedProgress, index)
        if (leaf.turn !== turn) {
          poseLeaf(leaf.geometry, turn, index, leaves.length)
          leaf.turn = turn
        }
      })

      const chapter = chapterAtProgress(displayedProgress)
      if (chapter !== previousChapter) {
        previousChapter = chapter
        onChapter(chapter)
      }
      host.parentElement.dataset.progress = displayedProgress.toFixed(4)
      const readingPage = displayedProgress < 0.36 ? 0 : pagePan < 0.5 ? 1 : 2
      if (readingPage !== previousReadingPage) {
        previousReadingPage = readingPage
        onReadingPage(readingPage)
      }
      host.parentElement.dataset.readingPage = String(readingPage)
      host.parentElement.dataset.chapter = String(chapter)
      host.parentElement.style.setProperty('--book-progress', displayedProgress)
      renderer.render(scene, camera)
      dirty = false
    }
    frame = requestAnimationFrame(update)
  }

  createBookTextures(window.innerWidth < 600).then((loaded) => {
    if (stopped) { loaded.dispose(); return }
    textures = loaded
    loaded.leaves.forEach(([frontTexture, backTexture], index) => {
      const geometry = createLeafGeometry()
      const backGeometry = geometry.clone()
      const uv = backGeometry.attributes.uv
      for (let vertex = 0; vertex < uv.count; vertex += 1) uv.setX(vertex, 1 - uv.getX(vertex))
      backGeometry.setAttribute('position', geometry.attributes.position)
      backGeometry.setAttribute('normal', geometry.attributes.normal)
      const frontMaterial = index === 0
        ? new THREE.MeshBasicMaterial({ map: frontTexture, side: THREE.FrontSide })
        : new THREE.MeshStandardMaterial({ map: frontTexture, roughness: 1, side: THREE.FrontSide })
      frontMaterial.shadowSide = THREE.DoubleSide
      const backMaterial = new THREE.MeshStandardMaterial({ map: backTexture, roughness: 1, side: THREE.BackSide })
      const front = new THREE.Mesh(geometry, frontMaterial)
      const back = new THREE.Mesh(backGeometry, backMaterial)
      front.castShadow = true
      front.receiveShadow = true
      back.receiveShadow = true
      front.frustumCulled = false
      back.frustumCulled = false
      front.name = `leaf-${index}-front`
      back.name = `leaf-${index}-back`
      book.add(front, back)
      leaves.push({ geometry, turn: -1 })
    })
    const finalPage = new THREE.Mesh(createLeafGeometry(), new THREE.MeshStandardMaterial({ map: loaded.finalPage, roughness: 1 }))
    finalPage.position.z = 0.01
    book.add(finalPage)
    frame = requestAnimationFrame(update)
    onReady()
  }).catch(() => { if (!stopped) onError() })

  return () => {
    stopped = true
    cancelAnimationFrame(frame)
    observe.disconnect()
    visibility.disconnect()
    renderer.domElement.removeEventListener('webglcontextlost', contextLost)
    scene.traverse((object) => {
      object.geometry?.dispose()
      if (object.material) {
        const materials = Array.isArray(object.material) ? object.material : [object.material]
        materials.forEach((material) => material.dispose())
      }
    })
    textures?.dispose()
    light.shadow.dispose()
    renderer.dispose()
    renderer.forceContextLoss()
    renderer.domElement.remove()
  }
}
