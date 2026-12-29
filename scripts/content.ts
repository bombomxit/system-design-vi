import { readdirSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { Marked } from 'marked'
import type { Book, Content, Lesson, Level, Question, Resource, Term, Track } from '../src/types'

export const contentDir = resolve('content')
const lessonsDir = join(contentDir, 'lessons')
const levels: Level[] = ['Cơ bản', 'Trung cấp', 'Nâng cao']
const quizHeading = '## Tự kiểm tra'

const escapeHtml = (text: string) =>
  text.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]!)

/** Vẽ sơ đồ từ khối ```flow. `->` là gọi và chờ, `~>` là chạy nền, `*` là chỗ cần chú ý. */
export function renderFlow(source: string): string {
  const rows = source.trim().split('\n').map(line => {
    const [path, note] = line.split(' | ')
    const parts = path.trim().split(/\s+(->|~>)\s+/)
    if (parts.length < 3) throw new Error(`Sơ đồ cần ít nhất hai khối nối bằng -> hoặc ~>: "${line}"`)
    const cells = parts.map((part, index) => {
      if (index % 2) {
        const later = part === '~>'
        // Mũi tên đi cùng khối phía sau, để khi xuống hàng nó không bị bỏ lại.
        return `<span class="flow-step"><span class="flow-link${later ? ' later' : ''}" role="img" aria-label="${later ? 'chạy nền tới' : 'gọi tới'}"></span>`
      }
      const focus = part.startsWith('*')
      return `<span class="flow-node${focus ? ' focus' : ''}">${escapeHtml(focus ? part.slice(1) : part)}</span>${index ? '</span>' : ''}`
    })
    return `<div class="flow-row"><div class="flow-path">${cells.join('')}</div>${note ? `<p>${escapeHtml(note.trim())}</p>` : ''}</div>`
  })
  return `<div class="flow">${rows.join('')}</div>`
}

const marked = new Marked({
  renderer: {
    code({ text, lang }) {
      return lang === 'flow' ? renderFlow(text) : `<pre><code>${escapeHtml(text)}</code></pre>`
    },
    // Bài viết chỉ dùng Markdown, HTML thô được in ra thành chữ.
    html({ text }) {
      return escapeHtml(text)
    },
    link({ href, tokens }) {
      const text = this.parser.parseInline(tokens)
      const lesson = href.match(/^([a-z0-9-]+)\.md$/)
      if (lesson) return `<a href="#/bai/${lesson[1]}">${text}</a>`
      if (!/^https?:\/\//.test(href)) throw new Error(`Link không hợp lệ: ${href}`)
      return `<a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">${text}</a>`
    },
  },
})

export function parseQuiz(section: string): Question[] {
  const questions: Question[] = []
  let current: Question | undefined
  for (const line of section.split('\n').map(item => item.trim()).filter(Boolean)) {
    const choice = line.match(/^- \[( |x)\] (.+)$/)
    if (choice && current) {
      if (choice[1] === 'x') current.answer = current.choices.length
      current.choices.push(choice[2])
    } else if (line.startsWith('> ') && current) {
      current.explanation = line.slice(2)
    } else {
      current = { question: line, choices: [], answer: -1, explanation: '' }
      questions.push(current)
    }
  }
  for (const item of questions) {
    if (item.choices.length < 2 || item.answer < 0 || !item.explanation) {
      throw new Error(`Câu hỏi thiếu lựa chọn, đáp án [x] hoặc dòng giải thích ">": "${item.question}"`)
    }
  }
  return questions
}

export function parseLesson(id: string, raw: string): Lesson {
  const match = raw.replace(/\r\n/g, '\n').match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
  if (!match) throw new Error('Thiếu phần thông tin giữa hai dòng ---')
  const meta = Object.fromEntries(match[1].split('\n').filter(Boolean).map(line => {
    const at = line.indexOf(':')
    if (at < 1) throw new Error(`Dòng thông tin sai: "${line}"`)
    return [line.slice(0, at).trim(), line.slice(at + 1).trim()]
  })) as Record<string, string | undefined>

  const need = (key: string) => {
    const value = meta[key]
    if (!value) throw new Error(`Thiếu "${key}"`)
    return value
  }
  const level = need('level') as Level
  if (!levels.includes(level)) throw new Error(`"level" phải là một trong: ${levels.join(', ')}`)

  const [before, after = ''] = match[2].split(`${quizHeading}\n`)
  const next = after.search(/^## /m)
  const quiz = parseQuiz(next < 0 ? after : after.slice(0, next))
  const body = before + (next < 0 ? '' : after.slice(next))

  return {
    id,
    track: need('track'),
    order: Number(meta.order ?? 99),
    pattern: need('pattern'),
    title: need('title'),
    level,
    scenario: need('scenario'),
    symptom: need('symptom'),
    decision: need('decision'),
    draft: meta.draft === 'true',
    minutes: Math.max(1, Math.round(match[2].split(/\s+/).length / 200)),
    html: (marked.parse(body, { async: false }) as string)
      .replaceAll('<table>', '<div class="table"><table>')
      .replaceAll('</table>', '</table></div>'),
    quiz,
  }
}

export function parseGlossary(raw: string): Term[] {
  return [...raw.matchAll(/^- \*\*(.+?)\*\*: (.+)$/gm)].map(([, term, meaning]) => ({ term, meaning }))
}

const trackingParam = /^(utm_|fbclid$|gclid$|igsh$|si$|mc_|ref$|ref_src$)/

/** Hai link cùng dẫn tới một trang phải cho ra cùng một chuỗi. */
export function linkKey(input: string): string {
  const url = new URL(input)
  let host = url.hostname.toLowerCase().replace(/^(www|m)\./, '')
  let path = url.pathname.replace(/\/index\.html?$/, '').replace(/\/+$/, '')
  if (host === 'youtu.be') {
    url.searchParams.set('v', path.slice(1))
    host = 'youtube.com'
    path = '/watch'
  }
  if (host === 'github.com') path = path.replace(/\.git$/, '').toLowerCase()
  const query = [...url.searchParams].filter(([key]) => !trackingParam.test(key)).sort()
  return host + path + (query.length ? `?${new URLSearchParams(query)}` : '')
}

/** Bỏ phần theo dõi và phần sau dấu # trước khi lưu. */
export function cleanLink(input: string): string {
  const url = new URL(input)
  url.hash = ''
  for (const key of [...url.searchParams.keys()]) if (trackingParam.test(key)) url.searchParams.delete(key)
  return url.href
}

export function findLinks(text: string): string[] {
  return (text.match(/https?:\/\/[^\s<>"'`\]]+/g) ?? [])
    .map(link => link.replace(/[.,;:!?]+$/, ''))
    .map(link => (link.endsWith(')') && !link.includes('(') ? link.slice(0, -1) : link))
    .filter(link => URL.canParse(link))
}

const readJson = <T>(name: string) => JSON.parse(readFileSync(join(contentDir, name), 'utf8')) as T

export function contentFiles(): string[] {
  return [
    ...['tracks.json', 'resources.json', 'books.json', 'glossary.md'].map(name => join(contentDir, name)),
    ...readdirSync(lessonsDir).filter(name => name.endsWith('.md')).map(name => join(lessonsDir, name)),
  ]
}

/** Đọc toàn bộ nội dung. Gom mọi lỗi rồi mới báo, để sửa một lượt. */
export function loadContent({ drafts }: { drafts: boolean }): Content {
  const errors: string[] = []
  const tracks = readJson<Track[]>('tracks.json')
  const trackIds = tracks.map(track => track.id)
  const lessons: Lesson[] = []

  for (const file of readdirSync(lessonsDir).filter(name => name.endsWith('.md'))) {
    try {
      const lesson = parseLesson(file.slice(0, -3), readFileSync(join(lessonsDir, file), 'utf8'))
      if (!trackIds.includes(lesson.track)) throw new Error(`Không có môn "${lesson.track}". Đang có: ${trackIds.join(', ')}`)
      if (drafts || !lesson.draft) lessons.push(lesson)
    } catch (error) {
      errors.push(`content/lessons/${file}: ${(error as Error).message}`)
    }
  }
  const lessonIds = new Set(lessons.map(lesson => lesson.id))
  for (const lesson of lessons) {
    for (const [, id] of lesson.html.matchAll(/href="#\/bai\/([^"]+)"/g)) {
      if (!lessonIds.has(id)) errors.push(`content/lessons/${lesson.id}.md: dẫn tới bài "${id}" không có`)
    }
  }

  const resources = readJson<Resource[]>('resources.json')
  const seen = new Map<string, string>()
  for (const { url, title, track } of resources) {
    if (!URL.canParse(url)) {
      errors.push(`content/resources.json: link sai "${url}"`)
      continue
    }
    if (!title) errors.push(`content/resources.json: thiếu tiêu đề cho ${url}`)
    if (track && !trackIds.includes(track)) errors.push(`content/resources.json: không có môn "${track}" (${url})`)
    const key = linkKey(url)
    if (seen.has(key)) errors.push(`content/resources.json: trùng link ${url} với ${seen.get(key)}`)
    seen.set(key, url)
  }

  const books = readJson<Book[]>('books.json')
  for (const [index, book] of books.entries()) {
    if (!/^[a-z0-9-]+$/.test(book.id ?? '') || books.findIndex(item => item.id === book.id) !== index) errors.push(`content/books.json: "id" của "${book.title}" thiếu, sai hoặc trùng`)
    for (const id of book.topics.flatMap(topic => topic.lessons)) {
      if (!lessonIds.has(id)) errors.push(`content/books.json: "${book.title}" dẫn tới bài "${id}" không có`)
    }
  }

  if (errors.length) throw new Error(`Nội dung có ${errors.length} lỗi:\n- ${errors.join('\n- ')}`)
  lessons.sort((a, b) => trackIds.indexOf(a.track) - trackIds.indexOf(b.track) || a.order - b.order)
  return { tracks, lessons, glossary: parseGlossary(readFileSync(join(contentDir, 'glossary.md'), 'utf8')), resources, books }
}
