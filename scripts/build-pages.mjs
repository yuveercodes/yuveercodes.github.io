import fs from 'node:fs/promises'
import path from 'node:path'

// Emit real directories so direct links and reloads work on static file hosts.
const root = path.resolve('dist')
const shell = await fs.readFile(path.join(root, 'index.html'), 'utf8')
const content = JSON.parse(await fs.readFile('src/content.json', 'utf8'))
const escape = text => text.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
const pages = [{ route: 'about', title: content.book.chapters[0].title, description: content.book.chapters[0].preview }]
for (const project of content.projects) {
  if (!/^[a-z0-9-]+$/.test(project.id)) throw new Error(`Invalid project id: ${project.id}`)
  pages.push({ route: `projects/${project.id}`, title: project.title, description: project.description })
}
for (const page of pages) {
  const folder = path.join(root, page.route)
  await fs.mkdir(folder, { recursive: true })
  const html = shell.replace(/<title>[^<]*<\/title>/, () => `<title>${escape(page.title)} — Yuveer Mulchandani</title>`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, (_, prefix, suffix) => `${prefix}${escape(page.description)}${suffix}`)
  await fs.writeFile(path.join(folder, 'index.html'), html)
}
console.log(`Created ${pages.length} standalone page entry points.`)
