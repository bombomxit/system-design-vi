import { useEffect, useMemo, useRef, useState } from 'react'
import content from 'virtual:content'
import { SystemMap } from './SystemMap'
import type { Lesson, Question, Track } from './types'

const { tracks, lessons, glossary, resources, books } = content
const repo = 'https://github.com/bombomxit/system-design-vi'

const pages = [
  ['', 'Trang chủ'],
  ['bai', 'Bài học'],
  ['theo-sach', 'Theo sách'],
  ['chon-pattern', 'Đang gặp gì?'],
  ['thuat-ngu', 'Thuật ngữ'],
  ['kiem-tra', 'Tự kiểm tra'],
  ['kho-link', 'Kho link'],
] as const

const trackOf = (id: string) => tracks.find(track => track.id === id)!
const trackStyle = (track: Track) => ({ '--line-light': track.light, '--line-dark': track.dark }) as React.CSSProperties
const lessonOf = (id: string) => lessons.find(lesson => lesson.id === id)!
const lessonTitle = (id: string) => lessonOf(id)?.title ?? ''

/** Gõ "thanh toan" vẫn tìm ra "Thanh toán". */
const plain = (text: string) => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd')
const matches = (query: string, ...texts: (string | undefined)[]) => {
  const haystack = plain(texts.filter(Boolean).join(' '))
  return plain(query).split(/\s+/).every(word => haystack.includes(word))
}

const readRoute = () => {
  const [page = '', id = ''] = location.hash.replace(/^#\/?/, '').split('/')
  return { page, id }
}

function load<T>(key: string, fallback: T): T {
  try {
    return JSON.parse(localStorage.getItem(key) ?? '') as T
  } catch {
    return fallback
  }
}

function save(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Trình duyệt chặn lưu trữ thì vẫn học được, chỉ không nhớ tiến độ.
  }
}

type Progress = { done: Set<string>; toggle: (id: string) => void }

export default function App() {
  const [route, setRoute] = useState(readRoute)
  const [dark, setDark] = useState(() => load<boolean | null>('sd-dark', null) ?? matchMedia('(prefers-color-scheme: dark)').matches)
  const [done, setDone] = useState(() => {
    const stored = load<unknown>('sd-done', [])
    return new Set(Array.isArray(stored) ? stored.filter(id => lessons.some(lesson => lesson.id === id)) : [])
  })

  useEffect(() => {
    const onChange = () => {
      setRoute(readRoute())
      scrollTo(0, 0)
      document.getElementById('noi-dung')?.focus({ preventScroll: true })
    }
    addEventListener('hashchange', onChange)
    return () => removeEventListener('hashchange', onChange)
  }, [])
  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light' }, [dark])
  useEffect(() => save('sd-done', [...done]), [done])

  const lesson = route.page === 'bai' ? lessons.find(item => item.id === route.id) : undefined
  const pageName = pages.find(([path]) => path === route.page)?.[1]
  useEffect(() => {
    document.title = `${lesson?.title ?? (route.page ? pageName ?? 'Không có trang này' : 'Học từ sự cố thật')} | System Design tiếng Việt`
  }, [lesson, pageName, route.page])

  const progress: Progress = {
    done,
    toggle: id => setDone(current => {
      const next = new Set(current)
      if (!next.delete(id)) next.add(id)
      return next
    }),
  }

  return <>
    <a className="skip" href="#noi-dung" onClick={event => { event.preventDefault(); document.getElementById('noi-dung')?.focus() }}>Tới nội dung</a>
    <header className="top">
      <a className="brand" href="#/">System Design <span>tiếng Việt</span></a>
      <nav aria-label="Các trang">
        {pages.slice(1).map(([path, label]) => <a key={path} href={`#/${path}`} aria-current={route.page === path ? 'page' : undefined}>{label}</a>)}
      </nav>
      <div className="top-tools">
        <button type="button" onClick={() => { setDark(!dark); save('sd-dark', !dark) }}>{dark ? 'Nền sáng' : 'Nền tối'}</button>
        <a href={repo} target="_blank" rel="noopener noreferrer">GitHub</a>
      </div>
    </header>
    <main id="noi-dung" tabIndex={-1}>
      {lesson ? <LessonPage key={lesson.id} lesson={lesson} progress={progress} />
        : route.page === '' ? <Home progress={progress} />
        : route.page === 'bai' && !route.id ? <LessonList progress={progress} />
        : route.page === 'theo-sach' ? <Books progress={progress} />
        : route.page === 'chon-pattern' ? <Symptoms />
        : route.page === 'thuat-ngu' ? <Glossary />
        : route.page === 'kiem-tra' ? <QuizPage />
        : route.page === 'kho-link' ? <Resources />
        : <div className="page"><h1>Không có trang này</h1><p className="lead">Link có thể đã đổi.</p><a className="button" href="#/bai">Xem các bài học</a></div>}
    </main>
    <footer className="bottom">
      <p>Tiến độ chỉ lưu trên trình duyệt này.</p>
      <p>Thấy chỗ sai hoặc muốn thêm bài? <a href={`${repo}/issues`} target="_blank" rel="noopener noreferrer">Mở issue trên GitHub</a></p>
    </footer>
  </>
}

function Home({ progress }: { progress: Progress }) {
  const next = lessons.find(lesson => !progress.done.has(lesson.id))
  return <div className="page home">
    <header className="hero">
      <h1>Tắt thử một khối, xem hệ thống hỏng ở đâu</h1>
      <p className="lead">{lessons.length} bài về system design, kiến trúc phần mềm và microservices. Mỗi bài bắt đầu từ một sự cố, rồi mới nói tới pattern.</p>
    </header>
    <SystemMap lessonTitle={lessonTitle} />
    <section className="routes" aria-labelledby="tuyen-hoc">
      <div className="routes-head">
        <h2 id="tuyen-hoc">{tracks.length} tuyến học</h2>
        {next && <a className="button" href={`#/bai/${next.id}`}>{progress.done.size ? 'Học tiếp' : 'Bắt đầu bài đầu tiên'}</a>}
      </div>
      {tracks.map(track => <TrackLine key={track.id} track={track} progress={progress} />)}
    </section>
  </div>
}

function TrackLine({ track, progress }: { track: Track; progress: Progress }) {
  const items = lessons.filter(lesson => lesson.track === track.id)
  return <article className="route" style={trackStyle(track)}>
    <header>
      <h3>{track.title}</h3>
      <p>{track.description}</p>
      <small>{items.filter(item => progress.done.has(item.id)).length}/{items.length} bài đã học</small>
    </header>
    <ol>{items.map(item => <li key={item.id} className={progress.done.has(item.id) ? 'done' : ''}>
      <a href={`#/bai/${item.id}`}>{item.title}{progress.done.has(item.id) && <span className="sr">, đã học</span>}</a>
    </li>)}</ol>
  </article>
}

function Search({ value, onChange, label }: { value: string; onChange: (value: string) => void; label: string }) {
  return <input className="search" type="search" value={value} onChange={event => onChange(event.target.value)} placeholder={label} aria-label={label} />
}

function TrackFilter({ value, onChange, extra }: { value: string; onChange: (value: string) => void; extra?: string }) {
  return <div className="filter" role="group" aria-label="Lọc theo tuyến">
    <button type="button" aria-pressed={!value} onClick={() => onChange('')}>Tất cả</button>
    {tracks.map(track => <button key={track.id} type="button" style={trackStyle(track)} className="tinted" aria-pressed={value === track.id} onClick={() => onChange(track.id)}>{track.title}</button>)}
    {extra && <button type="button" aria-pressed={value === 'moi'} onClick={() => onChange('moi')}>{extra}</button>}
  </div>
}

function LessonList({ progress }: { progress: Progress }) {
  const [query, setQuery] = useState('')
  const [track, setTrack] = useState('')
  const visible = useMemo(() => lessons.filter(item => (!track || item.track === track) && matches(query, item.title, item.pattern, item.scenario, item.symptom)), [query, track])
  return <div className="page">
    <h1>Bài học</h1>
    <p className="lead">Đọc theo tuyến, hoặc nhảy thẳng tới chuyện bạn đang gặp.</p>
    <div className="tools"><Search value={query} onChange={setQuery} label="Tìm bài, gõ không dấu cũng được" /><TrackFilter value={track} onChange={setTrack} /></div>
    {visible.length ? <ul className="cards">{visible.map(item => <li key={item.id} style={trackStyle(trackOf(item.track))}>
      <a href={`#/bai/${item.id}`}>
        <span className="card-top"><b>{item.pattern}</b>{progress.done.has(item.id) ? <i>Đã học</i> : <span>{item.minutes} phút đọc</span>}</span>
        <h2>{item.title}</h2>
        <p>{item.scenario}</p>
        <small>{trackOf(item.track).title}, {item.level.toLowerCase()}</small>
      </a>
    </li>)}</ul> : <p className="empty">Chưa có bài nào khớp. Thử từ ngắn hơn, như “cache” hoặc “thanh toan”.</p>}
  </div>
}

function LessonPage({ lesson, progress }: { lesson: Lesson; progress: Progress }) {
  const track = trackOf(lesson.track)
  const siblings = lessons.filter(item => item.track === lesson.track)
  const next = lessons[lessons.indexOf(lesson) + 1]
  const done = progress.done.has(lesson.id)
  const line = useRef<HTMLElement>(null)
  // Tuyến dài thì cuộn sẵn tới bài đang đọc.
  useEffect(() => {
    const current = line.current?.querySelector<HTMLElement>('[aria-current]')?.closest('li')
    if (line.current && current) line.current.scrollTop = current.offsetTop - line.current.clientHeight / 2
  }, [])
  return <div className="reader" style={trackStyle(track)}>
    <nav ref={line} className="reader-line" aria-label={`Các bài trong tuyến ${track.title}`}>
      <h2>{track.title}</h2>
      <ol>{siblings.map(item => <li key={item.id} className={progress.done.has(item.id) ? 'done' : ''}><a href={`#/bai/${item.id}`} aria-current={item.id === lesson.id ? 'page' : undefined}>{item.title}</a></li>)}</ol>
    </nav>
    <article className="lesson">
      <header>
        <p className="lesson-meta"><b>{lesson.pattern}</b><span>{lesson.level}</span><span>{lesson.minutes} phút đọc</span>{lesson.draft && <span>Bản nháp</span>}</p>
        <h1>{lesson.title}</h1>
        <p className="lead">{lesson.scenario}</p>
        <p className="verdict"><b>Chốt lại</b>{lesson.decision}</p>
      </header>
      {/* HTML này sinh từ Markdown trong repo lúc build, thẻ HTML thô đã bị vô hiệu. */}
      <div className="prose" dangerouslySetInnerHTML={{ __html: lesson.html }} />
      {lesson.quiz.length > 0 && <section className="lesson-quiz"><h2>Tự kiểm tra</h2>{lesson.quiz.map(item => <Quiz key={item.question} item={item} />)}</section>}
      <footer>
        <button type="button" className={done ? 'button quiet' : 'button'} aria-pressed={done} onClick={() => progress.toggle(lesson.id)}>{done ? 'Bỏ đánh dấu đã học' : 'Đánh dấu đã học'}</button>
        {next && <a className="button quiet" href={`#/bai/${next.id}`}>Bài sau: {next.title}</a>}
        <a className="edit" href={`${repo}/edit/main/content/lessons/${lesson.id}.md`} target="_blank" rel="noopener noreferrer">Sửa bài này trên GitHub</a>
      </footer>
    </article>
  </div>
}

function Quiz({ item }: { item: Question }) {
  const [picked, setPicked] = useState<number>()
  return <fieldset className="quiz">
    <legend>{item.question}</legend>
    {item.choices.map((choice, index) => {
      const result = picked === undefined ? '' : index === item.answer ? 'right' : index === picked ? 'wrong' : ''
      return <button key={choice} type="button" className={result} aria-pressed={picked === index} onClick={() => setPicked(index)}>
        {choice}{result && <span>{result === 'right' ? 'Đúng' : 'Chưa đúng'}</span>}
      </button>
    })}
    <p aria-live="polite">{picked !== undefined && item.explanation}</p>
  </fieldset>
}

function Books({ progress }: { progress: Progress }) {
  const [picked, setPicked] = useState(0)
  const book = books[picked]
  const ids = [...new Set(book.topics.flatMap(topic => topic.lessons))]
  return <div className="page">
    <h1>Học theo sách</h1>
    <p className="lead">Đang đọc cuốn nào thì chọn cuốn đó. Mỗi chủ đề trong sách có bài ngắn đi kèm để ôn lại.</p>
    <div className="tools"><div className="filter" role="group" aria-label="Chọn sách">
      {books.map((item, index) => <button key={item.url} type="button" aria-pressed={index === picked} onClick={() => setPicked(index)}>{item.title}</button>)}
    </div></div>
    <section className="book" aria-labelledby="ten-sach">
      <header>
        <h2 id="ten-sach">{book.title}</h2>
        <p>{book.author}</p>
        <p>{book.note}</p>
        <small>{ids.filter(id => progress.done.has(id)).length}/{ids.length} bài đã học</small>
        <a href={book.url} target="_blank" rel="noopener noreferrer">Trang gốc của tác giả</a>
      </header>
      <ol>{book.topics.map(topic => <li key={topic.title}>
        <h3>{topic.title}</h3>
        {topic.lessons.length ? <ul>{topic.lessons.map(id => <li key={id} style={trackStyle(trackOf(lessonOf(id).track))} className={progress.done.has(id) ? 'done' : ''}>
          <a href={`#/bai/${id}`}>{lessonTitle(id)}{progress.done.has(id) && <span className="sr">, đã học</span>}</a>
        </li>)}</ul> : <p>Chưa có bài. Phần này nên đọc trong sách.</p>}
      </li>)}</ol>
    </section>
  </div>
}

function Symptoms() {
  const [query, setQuery] = useState('')
  const visible = lessons.filter(item => matches(query, item.symptom, item.pattern, item.decision))
  return <div className="page">
    <h1>Bạn đang gặp chuyện gì?</h1>
    <p className="lead">Tìm dòng giống nhất với chuyện của bạn. Pattern bên cạnh là chỗ bắt đầu, chưa phải đáp án.</p>
    <div className="tools"><Search value={query} onChange={setQuery} label="Tìm triệu chứng, ví dụ: chậm" /></div>
    {visible.length ? <ul className="symptoms">{visible.map(item => <li key={item.id} style={trackStyle(trackOf(item.track))}>
      <a href={`#/bai/${item.id}`}><b>{item.symptom}</b><span className="tag">{item.pattern}</span><p>{item.decision}</p></a>
    </li>)}</ul> : <p className="empty">Chưa có triệu chứng này. Thử từ khác, hoặc mở issue để góp thêm bài.</p>}
  </div>
}

function Glossary() {
  const [query, setQuery] = useState('')
  const visible = useMemo(() => glossary.filter(item => matches(query, item.term, item.meaning)).sort((a, b) => a.term.localeCompare(b.term, 'vi')), [query])
  return <div className="page">
    <h1>Thuật ngữ</h1>
    <p className="lead">Mỗi từ một câu, đủ để theo kịp cuộc họp.</p>
    <div className="tools"><Search value={query} onChange={setQuery} label="Tìm thuật ngữ" /></div>
    {visible.length ? <dl className="terms">{visible.map(item => <div key={item.term}><dt>{item.term}</dt><dd>{item.meaning}</dd></div>)}</dl> : <p className="empty">Chưa có từ này trong danh sách.</p>}
  </div>
}

const quizStep = 12

function QuizPage() {
  const [track, setTrack] = useState('')
  const [limit, setLimit] = useState(quizStep)
  const all = lessons.filter(item => item.quiz.length && (!track || item.track === track))
  const visible = all.slice(0, limit)
  return <div className="page">
    <h1>Tự kiểm tra</h1>
    <p className="lead">Chọn cách làm an toàn nhất. Bấm là thấy giải thích ngay.</p>
    <div className="tools"><TrackFilter value={track} onChange={value => { setTrack(value); setLimit(quizStep) }} /></div>
    <div className="quizzes">{visible.map(item => <section key={item.id} style={trackStyle(trackOf(item.track))}>
      {item.quiz.map(question => <Quiz key={question.question} item={question} />)}
      <a href={`#/bai/${item.id}`}>Xem bài: {item.title}</a>
    </section>)}</div>
    {all.length > limit && <button type="button" className="button quiet more" onClick={() => setLimit(limit + quizStep)}>Thêm câu hỏi, còn {all.length - limit}</button>}
  </div>
}

function Resources() {
  const [query, setQuery] = useState('')
  const [track, setTrack] = useState('')
  const hasNew = resources.some(item => !item.track)
  const visible = resources.filter(item => (!track || (track === 'moi' ? !item.track : item.track === track)) && matches(query, item.title, item.note, item.url))
  return <div className="page">
    <h1>Kho link</h1>
    <p className="lead">{resources.length} nguồn đáng đọc, ưu tiên tài liệu gốc của tác giả.</p>
    <div className="tools"><Search value={query} onChange={setQuery} label="Tìm trong kho link" /><TrackFilter value={track} onChange={setTrack} extra={hasNew ? 'Mới thêm' : undefined} /></div>
    {visible.length ? <ul className="links">{visible.map(item => <li key={item.url} style={item.track ? trackStyle(trackOf(item.track)) : undefined}>
      <a href={item.url} target="_blank" rel="noopener noreferrer"><b>{item.title}</b>{item.note && <p>{item.note}</p>}<small>{new URL(item.url).hostname.replace(/^www\./, '')}{item.lang === 'vi' && ', tiếng Việt'}</small></a>
    </li>)}</ul> : <p className="empty">Không có link nào khớp.</p>}
  </div>
}
