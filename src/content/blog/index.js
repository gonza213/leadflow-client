// Contenido del blog: un .md por artículo y por idioma (posts/<locale>/<slug>.md)
// y los datos comunes (categoría, ícono, fechas) en meta.json.
// vite.config.js lee meta.json para pre-renderizar cada /blog/<slug>.
import meta from './meta.json'
import ui from './ui.js'

const files = import.meta.glob('./posts/*/*.md', { query: '?raw', import: 'default', eager: true })

export const BLOG_LOCALES = ['en', 'es', 'pt-BR']
export const blogLocale = (l) => (BLOG_LOCALES.includes(l) ? l : 'en')

// Frontmatter simple: líneas "clave: valor" entre dos ---
function parse(raw) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/)
  if (!m) return { content: raw.trim() }
  const data = {}
  for (const line of m[1].split(/\r?\n/)) {
    const i = line.indexOf(':')
    if (i > 0) data[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^"(.*)"$/, '$1')
  }
  return { ...data, content: m[2].trim() }
}

const cache = {}

export function getPosts(locale) {
  const l = blogLocale(locale)
  if (cache[l]) return cache[l]
  cache[l] = meta.posts
    .map((p) => {
      // Si falta la traducción, se muestra la versión en inglés
      const raw = files[`./posts/${l}/${p.slug}.md`] ?? files[`./posts/en/${p.slug}.md`]
      if (!raw) return null
      const post = parse(raw)
      const words = post.content.split(/\s+/).filter(Boolean).length
      return { ...p, ...post, minutes: Math.max(2, Math.ceil(words / 180)) }
    })
    .filter(Boolean)
  return cache[l]
}

export const getPost = (locale, slug) => getPosts(locale).find((p) => p.slug === slug) || null
export const getUi = (locale) => ui[blogLocale(locale)]

// UTC fijo: así el HTML pre-renderizado y el del navegador muestran la misma fecha
export const formatDate = (iso, locale) =>
  new Intl.DateTimeFormat(blogLocale(locale), { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' })
    .format(new Date(`${iso}T00:00:00Z`))

export const SITE = 'https://www.leaddistro.site'
export const OG_IMAGE = 'https://res.cloudinary.com/dazfmv5ls/image/upload/b_rgb:0f172a,c_pad,w_1200,h_630/v1775877205/Gemini_Generated_Image_66tv5366tv5366tv-removebg-preview_cdwhmv.png'
