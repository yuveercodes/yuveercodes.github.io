import copy from './content.json'

export const bookChapters = copy.book.chapters
export const linkedInUrl = copy.links.linkedIn
export const instagramUrl = copy.links.instagram

export const FLIP_START = 0.27
export const FLIP_INTERVAL = 0.4
export const FLIP_DURATION = 0.4
export const LEAF_COUNT = bookChapters.length - 1
export const chapterProgress = index => index === 0 ? 0 : FLIP_START + (index - 1) * FLIP_INTERVAL + FLIP_DURATION + 0.018
export const chapterAtProgress = progress => Math.min(LEAF_COUNT, Math.max(0, Math.floor((progress - FLIP_START - FLIP_DURATION * 0.6) / FLIP_INTERVAL) + 1))
