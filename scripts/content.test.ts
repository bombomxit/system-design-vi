import { describe, expect, test } from 'bun:test'
import { failures } from '../src/system-map'
import { cleanLink, findLinks, linkKey, loadContent, parseLesson, parseQuiz, renderFlow } from './content'

const lesson = (body: string, extra = '') => `---
title: Tiêu đề: có dấu hai chấm
track: data
pattern: Saga
level: Cơ bản
scenario: Tình huống
symptom: Triệu chứng
decision: Chốt
${extra}---
${body}`

describe('lọc link trùng', () => {
  test.each([
    ['https://a.com/sach/#/doc/chuong-01', 'https://a.com/sach'],
    ['http://www.a.com/bai/', 'https://a.com/bai'],
    ['https://a.com/bai?utm_source=fb&fbclid=1', 'https://a.com/bai'],
    ['https://a.com/tim?b=2&a=1', 'https://a.com/tim?a=1&b=2'],
    ['https://youtu.be/abc?si=xyz', 'https://www.youtube.com/watch?v=abc'],
    ['https://github.com/Ai/Repo.git', 'https://github.com/ai/repo'],
  ])('%s trùng với %s', (first, second) => expect(linkKey(first)).toBe(linkKey(second)))

  test('trang khác nhau thì không trùng', () => {
    expect(linkKey('https://a.com/bai?id=1')).not.toBe(linkKey('https://a.com/bai?id=2'))
    expect(linkKey('https://youtu.be/abc')).not.toBe(linkKey('https://youtu.be/abd'))
  })

  test('lấy link từ đoạn chat lộn xộn', () => {
    expect(findLinks('xem https://a.com/x, rồi (https://b.com/y) và [z](https://c.com/z).\nhttps://vi.wikipedia.org/wiki/A_(B)')).toEqual([
      'https://a.com/x', 'https://b.com/y', 'https://c.com/z', 'https://vi.wikipedia.org/wiki/A_(B)',
    ])
  })

  test('lưu link sạch', () => expect(cleanLink('https://a.com/x?utm_source=fb&id=3#phan-2')).toBe('https://a.com/x?id=3'))
})

describe('đọc bài viết', () => {
  test('tách câu hỏi khỏi thân bài, giữ phần sau nó', () => {
    const result = parseLesson('thu', lesson('## Mở\nChữ\n\n## Tự kiểm tra\n\nHỏi?\n- [ ] Sai\n- [x] Đúng\n> Vì vậy.\n\n## Đọc thêm\nCuối\n'))
    expect(result.title).toBe('Tiêu đề: có dấu hai chấm')
    expect(result.quiz).toEqual([{ question: 'Hỏi?', choices: ['Sai', 'Đúng'], answer: 1, explanation: 'Vì vậy.' }])
    expect(result.html).toContain('Đọc thêm')
    expect(result.html).not.toContain('Hỏi?')
  })

  test('HTML thô và link lạ không lọt vào trang', () => {
    const { html } = parseLesson('thu', lesson('Chữ <img src=x onerror=alert(1)>\n\n<script>alert(1)</script>\n'))
    expect(html).not.toContain('<img')
    expect(html).not.toContain('<script')
    expect(() => parseLesson('thu', lesson('[x](javascript:alert(1))'))).toThrow('Link không hợp lệ')
  })

  test('báo rõ chỗ thiếu', () => {
    expect(() => parseLesson('thu', lesson('Chữ').replace('pattern: Saga\n', ''))).toThrow('Thiếu "pattern"')
    expect(() => parseLesson('thu', lesson('Chữ').replace('Cơ bản', 'Dễ'))).toThrow('"level"')
    expect(() => parseQuiz('Hỏi?\n- [ ] A\n- [ ] B\n> Vì')).toThrow('đáp án')
  })

  test('sơ đồ phân biệt gọi chờ và chạy nền, chữ được thoát', () => {
    const html = renderFlow('A <b> -> *B ~> C | Ghi chú')
    expect(html).toContain('A &lt;b&gt;')
    expect(html).toContain('class="flow-node focus">B<')
    expect(html.match(/flow-link later/g)).toHaveLength(1)
    expect(() => renderFlow('Một khối')).toThrow('ít nhất hai khối')
  })
})

test('nội dung trong repo hợp lệ, sơ đồ trang chủ dẫn tới bài có thật', () => {
  const content = loadContent({ drafts: false })
  const ids = content.lessons.map(item => item.id)
  for (const track of content.tracks) expect(content.lessons.some(item => item.track === track.id)).toBe(true)
  for (const book of content.books) expect(book.topics.some(topic => topic.lessons.length)).toBe(true)
  for (const failure of Object.values(failures)) expect(ids).toContain(failure.lesson)
})
