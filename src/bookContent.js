import copy from './content.json'

export const bookChapters = copy.book.chapters
export const linkedInUrl = copy.links.linkedIn
export const instagramUrl = copy.links.instagram

export const FLIP_START = 0.12
export const FLIP_INTERVAL = 0.4
export const FLIP_DURATION = 0.24
export const LEAF_COUNT = bookChapters.length - 1
export const PAGE_ONE_STOP = 0.54
export const PAGE_TWO_STOP = 0.9
export const chapterProgress = index => index === 0 ? 0 : PAGE_ONE_STOP
export const chapterAtProgress = progress => Math.min(LEAF_COUNT, Math.max(0, Math.floor((progress - FLIP_START - FLIP_DURATION * 0.6) / FLIP_INTERVAL) + 1))
