import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { plants } from '../src/data/plants.js'
import { categories } from '../src/data/categories.js'
import { services } from '../src/data/services.js'
import { posts } from '../src/data/blog.js'
import { getWhatsAppUrl, whatsappMessages } from '../src/utils/whatsapp.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const checks = []
const check = (condition, message) => {
  if (!condition) throw new Error(message)
  checks.push(message)
}
const walk = (directory) => fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
  const full = path.join(directory, entry.name)
  return entry.isDirectory() ? walk(full) : [full]
})

check(plants.length >= 8, 'At least eight sample plants are available')
check(new Set(plants.map((item) => item.id)).size === plants.length, 'Plant IDs are unique')
check(new Set(plants.map((item) => item.slug)).size === plants.length, 'Plant slugs are unique')
check(plants.every((item) => item.images.length >= 2), 'Every plant includes multiple photographs')
check(plants.every((item) => categories.some((category) => category.id === item.category)), 'Every plant belongs to a configured category')
check(services.every((item) => item.images.length >= 2), 'Every service includes multiple photographs')
check(posts.every((item) => item.images.length >= 1 && item.content.length >= 2), 'Every article includes images and detailed content')

const filter = ({ search = '', category = 'all', sunlight = 'all', maintenance = 'all', type = 'all' }) => plants.filter((plant) => {
  const term = search.toLowerCase()
  const searchable = [plant.name, plant.shortDescription, ...plant.tags].join(' ').toLowerCase()
  return (!term || searchable.includes(term)) &&
    (category === 'all' || plant.category === category) &&
    (sunlight === 'all' || plant.sunlight === sunlight) &&
    (maintenance === 'all' || plant.maintenance === maintenance) &&
    (type === 'all' || plant.type === type)
})
check(filter({ search: 'monstera' }).some((item) => item.slug === 'monstera-deliciosa'), 'Name search returns Monstera')
check(filter({ category: 'indoor' }).every((item) => item.category === 'indoor'), 'Category filtering returns only matching plants')
check(filter({ sunlight: 'Full Sun' }).every((item) => item.sunlight === 'Full Sun'), 'Sunlight filtering returns only matching plants')
check(filter({ maintenance: 'Easy' }).every((item) => item.maintenance === 'Easy'), 'Maintenance filtering returns only matching plants')
check(filter({ type: 'Fruit' }).length === 1, 'Plant-type filtering returns the expected fruit plant')
check(filter({ category: 'indoor', maintenance: 'Easy' }).length > 0, 'Combined catalogue filters return valid results')

const sourceFiles = walk(path.join(root, 'src')).filter((file) => /\.(js|jsx)$/.test(file))
const sourceText = sourceFiles.map((file) => fs.readFileSync(file, 'utf8')).join('\n')
const imageRefs = [...sourceText.matchAll(/["'](\/images\/[^"']+\.webp)["']/g)].map((match) => match[1])
check(imageRefs.length > 0, 'Source contains local image references')
for (const reference of new Set(imageRefs)) {
  const original = path.join(root, 'public', reference)
  const base = original.slice(0, -5)
  check(fs.existsSync(original), `Image exists: ${reference}`)
  check(fs.existsSync(`${base}-sm.webp`) && fs.existsSync(`${base}-md.webp`), `Responsive variants exist: ${reference}`)
  const signature = fs.readFileSync(original).subarray(0, 4).toString('ascii')
  check(signature === 'RIFF', `Image is a valid WebP container: ${reference}`)
}

const appSource = fs.readFileSync(path.join(root, 'src', 'App.jsx'), 'utf8')
for (const route of ['/', '/plants', '/plants/:slug', '/services', '/plant-care', '/plant-care/:slug', '/about', '/contact', '/privacy', '/delivery', '*']) {
  check(appSource.includes(`path="${route}"`), `Route is registered: ${route}`)
}
const redirects = fs.readFileSync(path.join(root, 'public', '_redirects'), 'utf8')
check(redirects.includes('/* /index.html 200'), 'Netlify SPA route fallback is configured')

const productMessage = whatsappMessages.product('Monstera Deliciosa')
const serviceMessage = whatsappMessages.service('Balcony Garden Design')
check(getWhatsAppUrl(productMessage).includes(encodeURIComponent(productMessage)), 'Product WhatsApp message is URL encoded')
check(getWhatsAppUrl(serviceMessage).includes(encodeURIComponent(serviceMessage)), 'Service WhatsApp message is URL encoded')
check(sourceFiles.filter((file) => fs.readFileSync(file, 'utf8').includes('wa.me/')).length === 1, 'WhatsApp URL construction is centralized')
check(!/[₹$€£]\s*\d/.test(sourceText) && !/\bprice\s*:/i.test(sourceText), 'No commercial amounts or price fields are present in rendered source')

console.log(`Verified ${checks.length} project requirements.`)
console.log('Catalogue filters, content relationships, local images, responsive variants, routes, WhatsApp URLs, and Netlify fallback passed.')
