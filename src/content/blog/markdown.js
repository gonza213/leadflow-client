// Markdown mínimo para los artículos: ## / ###, listas, tablas, > nota, **negrita**, `código` y [enlaces](/ruta)
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const inline = (s) =>
  esc(s)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\[([^\]]+)\]\((\/[^)\s]*|https:\/\/[^)\s]+)\)/g, (_, text, href) =>
      href.startsWith('/') ? `<a href="${href}">${text}</a>` : `<a href="${href}" target="_blank" rel="noopener">${text}</a>`)

export const slugify = (s) =>
  s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'section'

export function renderMarkdown(md) {
  const out = []
  const toc = []
  const used = new Set()
  let list = null
  let table = null
  let quote = null

  const uniqueId = (text) => {
    let id = slugify(text)
    let n = 2
    while (used.has(id)) id = `${slugify(text)}-${n++}`
    used.add(id)
    return id
  }
  const closeList = () => { if (list) { out.push(`</${list}>`); list = null } }
  const closeQuote = () => {
    if (quote) { out.push(`<aside class="lb-callout">${quote.map((l) => `<p>${inline(l)}</p>`).join('')}</aside>`); quote = null }
  }
  const closeTable = () => {
    if (!table) return
    const [head, ...rows] = table
    out.push('<div class="lb-table"><table><thead><tr>' + head.map((c) => `<th>${inline(c)}</th>`).join('') +
      '</tr></thead><tbody>' + rows.map((r) => '<tr>' + r.map((c) => `<td>${inline(c)}</td>`).join('') + '</tr>').join('') +
      '</tbody></table></div>')
    table = null
  }
  const closeAll = () => { closeList(); closeQuote(); closeTable() }

  for (const raw of md.split('\n')) {
    const line = raw.trim()

    if (line.startsWith('|')) {
      closeList(); closeQuote()
      const cells = line.replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim())
      if (cells.every((c) => /^:?-{2,}:?$/.test(c))) continue
      if (!table) table = []
      table.push(cells)
      continue
    }
    closeTable()

    if (line.startsWith('> ')) { closeList(); if (!quote) quote = []; quote.push(line.slice(2)); continue }
    closeQuote()

    if (line.startsWith('## ')) {
      closeList()
      const text = line.slice(3)
      const id = uniqueId(text)
      toc.push({ id, text: text.replace(/\*\*/g, '') })
      out.push(`<h2 id="${id}">${inline(text)}</h2>`)
    } else if (line.startsWith('### ')) {
      closeList()
      out.push(`<h3>${inline(line.slice(4))}</h3>`)
    } else if (/^[-*]\s/.test(line) || /^\d+\.\s/.test(line)) {
      const type = /^\d+\./.test(line) ? 'ol' : 'ul'
      if (list !== type) { closeList(); out.push(`<${type}>`); list = type }
      out.push(`<li>${inline(line.replace(/^([-*]|\d+\.)\s/, ''))}</li>`)
    } else if (line) {
      closeList()
      out.push(`<p>${inline(line)}</p>`)
    } else {
      closeList()
    }
  }
  closeAll()
  return { html: out.join(''), toc }
}
