import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { parseArgs } from 'node:util'
import { failures } from '../src/system-map'
import type { Resource, Track } from '../src/types'
import { cleanLink, contentDir, findLinks, linkKey, loadContent } from './content'

const { values, positionals } = parseArgs({ args: process.argv.slice(2), options: { track: { type: 'string' } }, allowPositionals: true })
const [command, ...rest] = positionals
const tracks = JSON.parse(readFileSync(join(contentDir, 'tracks.json'), 'utf8')) as Track[]

function fail(message: string): never {
  console.error(message)
  process.exit(1)
}

if (values.track && !tracks.some(track => track.id === values.track)) {
  fail(`Không có tuyến "${values.track}". Đang có: ${tracks.map(track => track.id).join(', ')}`)
}

const decode = (text: string) => text
  .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
  .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16)))
  .replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
  .replace(/\s+/g, ' ').trim()

type Page = { title?: string; lang?: 'vi' | 'en'; locked?: boolean; gone?: boolean }

async function readPage(url: string): Promise<Page> {
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(15_000), headers: { 'user-agent': 'Mozilla/5.0', accept: 'text/html' } })
    if (response.status === 401) return { locked: true }
    if (response.status === 404 || response.status === 410) return { gone: true }
    if (!response.ok) return {}
    const html = await response.text()
    const title = html.match(/<title[^>]*>([^<]+)<\/title>/i)?.[1]
    const lang = html.match(/<html[^>]*\slang="(vi|en)/i)?.[1] as Page['lang']
    return { title: title && decode(title), lang }
  } catch {
    return {}
  }
}

async function add() {
  const text = rest.length
    ? rest.map(item => (existsSync(item) ? readFileSync(item, 'utf8') : item)).join('\n')
    : process.stdin.isTTY ? '' : await Bun.stdin.text()
  const links = findLinks(text)
  if (!links.length) fail('Chưa có link nào. Ví dụ: bun run add https://... hoặc bun run add danh-sach.txt')

  const file = join(contentDir, 'resources.json')
  const resources = JSON.parse(readFileSync(file, 'utf8')) as Resource[]
  const seen = new Set(resources.map(item => linkKey(item.url)))
  const fresh: string[] = []
  for (const link of links) {
    const key = linkKey(link)
    if (seen.has(key)) console.log(`Trùng, bỏ qua    ${link}`)
    else fresh.push(cleanLink(link))
    seen.add(key)
  }

  let added = 0
  for (let start = 0; start < fresh.length; start += 5) {
    const batch = fresh.slice(start, start + 5)
    const pages = await Promise.all(batch.map(readPage))
    batch.forEach((url, index) => {
      const page = pages[index]
      if (page.locked) return console.log(`Cần đăng nhập    ${url} (không thêm vào trang công khai)`)
      if (page.gone) return console.log(`Link chết        ${url}`)
      const title = page.title ?? linkKey(url)
      resources.push({ url, title, ...(values.track && { track: values.track }), ...(page.lang && { lang: page.lang }) })
      added++
      console.log(`Đã thêm          ${title}${page.title ? '' : ' (chưa đọc được tiêu đề, sửa tay trong content/resources.json)'}`)
    })
  }
  if (added) writeFileSync(file, `${JSON.stringify(resources, null, 2)}\n`)
  console.log(`\nThêm ${added}, bỏ ${links.length - added}. Kho đang có ${resources.length} link.`)
}

function create() {
  const title = rest.join(' ').trim()
  if (!title || !values.track) fail('Ví dụ: bun run new "Hàng đợi bị dồn" --track scale')
  const id = title.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
  const file = join(contentDir, 'lessons', `${id}.md`)
  if (existsSync(file)) fail(`Đã có bài content/lessons/${id}.md`)
  writeFileSync(file, `---
title: ${title}
track: ${values.track}
order: 99
pattern: Tên pattern
level: Trung cấp
scenario: Một câu kể tình huống.
symptom: Dấu hiệu người đọc gặp ngoài đời
decision: Một câu chốt cách làm.
draft: true
---

## Chuyện gì xảy ra

## Cách làm

\`\`\`flow
Trình duyệt -> API -> *Postgres | Ghi chú cho sơ đồ
API ~> Worker | Dùng ~> cho việc chạy nền
\`\`\`

## Được và mất

| Được | Mất |
| --- | --- |
|  |  |

## Tự kiểm tra

Câu hỏi?
- [ ] Lựa chọn sai
- [x] Lựa chọn đúng
> Vì sao đúng.

## Đọc thêm

`)
  console.log(`Đã tạo content/lessons/${id}.md\nBài đang là nháp: chạy "bun run dev" để xem, xóa dòng "draft: true" khi viết xong.`)
}

function check() {
  const content = loadContent({ drafts: true })
  const published = content.lessons.filter(lesson => !lesson.draft)
  const missing = Object.values(failures).filter(item => !published.some(lesson => lesson.id === item.lesson))
  if (missing.length) fail(`Sơ đồ trang chủ dẫn tới bài không có: ${missing.map(item => item.lesson).join(', ')}`)

  const list = content.tracks.map(track => {
    const items = published.filter(lesson => lesson.track === track.id)
    return `**${track.title}**\n\n${items.map(item => `- [${item.title}](content/lessons/${item.id}.md) (${item.pattern})`).join('\n')}`
  }).join('\n\n')
  const readme = readFileSync('README.md', 'utf8')
  const next = readme.replace(/(<!-- bai-hoc -->\n)[\s\S]*?(\n<!-- \/bai-hoc -->)/, (_, open, close) => open + list + close)
  if (next !== readme) {
    if (process.env.CI) fail('Danh sách bài trong README.md đã cũ. Chạy "bun run check" rồi commit lại.')
    writeFileSync('README.md', next)
    console.log('Đã cập nhật danh sách bài trong README.md')
  }
  const drafts = content.lessons.length - published.length
  console.log(`Ổn: ${published.length} bài${drafts ? ` và ${drafts} bài nháp` : ''}, ${content.glossary.length} thuật ngữ, ${content.resources.length} link, không trùng.`)
}

try {
  if (command === 'add') await add()
  else if (command === 'new') create()
  else if (command === 'check') check()
  else fail('Lệnh có sẵn: add, new, check')
} catch (error) {
  fail((error as Error).message)
}
