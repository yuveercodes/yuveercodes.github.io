import * as THREE from 'three'
import { FLIP_DURATION, FLIP_INTERVAL, FLIP_START } from './bookContent.js'

export const PAGE_WIDTH = 3.6
export const PAGE_HEIGHT = 5
const SEGMENTS = 48

export function leafProgress(progress, index) {
  const value = THREE.MathUtils.clamp((progress - FLIP_START - index * FLIP_INTERVAL) / FLIP_DURATION, 0, 1)
  return value * value * (3 - 2 * value)
}

export function createLeafGeometry() {
  const geometry = new THREE.PlaneGeometry(PAGE_WIDTH, PAGE_HEIGHT, SEGMENTS, 12)
  geometry.translate(PAGE_WIDTH / 2, 0, 0)
  geometry.userData.original = Float32Array.from(geometry.attributes.position.array)
  return geometry
}

export function poseLeaf(geometry, turn, index, count) {
  const base = geometry.userData.original
  const position = geometry.attributes.position
  const angle = -Math.PI * turn
  const curl = Math.sin(Math.PI * turn) * (index === 0 ? 0.1 : 0.48)
  const x = new Float32Array(SEGMENTS + 1)
  const z = new Float32Array(SEGMENTS + 1)
  const baseHeight = 0.018 + ((1 - turn) * (count - index) + turn * index) * 0.012

  for (let segment = 1; segment <= SEGMENTS; segment += 1) {
    const u = (segment - 0.5) / SEGMENTS
    const theta = angle + curl * Math.sin(u * Math.PI)
    x[segment] = x[segment - 1] + Math.cos(theta) * PAGE_WIDTH / SEGMENTS
    z[segment] = z[segment - 1] - Math.sin(theta) * PAGE_WIDTH / SEGMENTS
  }

  for (let vertex = 0; vertex < position.count; vertex += 1) {
    const u = base[vertex * 3] / PAGE_WIDTH
    const segment = Math.round(u * SEGMENTS)
    const y = base[vertex * 3 + 1]
    const twist = Math.sin(Math.PI * turn) * Math.sin(Math.PI * u) * Math.sin(y / PAGE_HEIGHT * Math.PI) * 0.07
    position.setXYZ(vertex, x[segment], y, z[segment] + baseHeight + twist)
  }
  position.needsUpdate = true
  geometry.computeVertexNormals()
  geometry.computeBoundingSphere()
}
