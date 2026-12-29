import { useEffect, useLayoutEffect, useMemo, useState } from 'react'
import content from 'virtual:content'
import { SystemMap } from './SystemMap'
import type { Book, Lesson, Question, Track } from './types'

const { tracks, lessons, glossary, resources, books } = content
const repo = 'https://github.com/bombomxit/system-design-vi'

const pages = [
  ['', 'Tra cứu'],
  ['theo-sach', 'Theo sách'],
  ['chon-pattern', 'Đang gặp gì?'],
  ['thuat-ngu', 'Thuật ngữ'],
  ['so-do', 'Sơ đồ sự cố'],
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

/** Chữ để tìm, chuẩn bị một lần. Lớp trước là tên bài, rồi câu chuyện, mục trong sách, cuối cùng là nội dung. */
const layers = new Map(lessons.map(({ id, pattern, title, symptom, scenario, decision, html }) => {
  const topics = books.flatMap(book => book.topics.filter(topic => topic.lessons.includes(id)).map(topic => topic.title))
  const parts = [pattern, [title, symptom, scenario].join(' '), [...topics, decision].join(' '), html.replace(/<[^>]+>/g, ' ')].map(plain)
  return [id, parts.map((_, index) => parts.slice(0, index + 1).join(' '))]
}))

/** Bài khớp ngay ở tên thì đứng trước bài chỉ nhắc tới trong nội dung. */
function search(query: string): Lesson[] {
  const words = plain(query).split(/\s+/)
  return lessons
    .map(item => ({ item, rank: layers.get(item.id)!.findIndex(text => words.every(word => text.includes(word))) }))
    .filter(({ rank }) => rank >= 0)
    .sort((a, b) => a.rank - b.rank)
    .map(({ item }) => item)
}

type Route = { page: string; id: string; /** Chỗ cuộn cần trả lại khi bấm Back. */ y: number; visit: number }

const readRoute = (y = 0, visit = 0): Route => {
  const [page = '', id = ''] = location.hash.replace(/^#\/?/, '').split('/')
  try {
    return { page, id: decodeURIComponent(id), y, visit }
  } catch {
    return { page, id: '', y, visit }
  }
}

/** Đổi địa chỉ mà không thêm bước vào lịch sử, để Back về đúng thứ đang tra. */
const markPlace = (hash = location.hash) => history.replaceState({ seen: true }, '', hash || '#/')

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
  const [route, setRoute] = useState(() => readRoute())
  const [dark, setDark] = useState(() => load<boolean | null>('sd-dark', null) ?? matchMedia('(prefers-color-scheme: dark)').matches)
  const [done, setDone] = useState(() => {
    const stored = load<unknown>('sd-done', [])
    return new Set(Array.isArray(stored) ? stored.filter(id => lessons.some(lesson => lesson.id === id)) : [])
  })

  useEffect(() => {
    const places = new Map<string, number>()
    history.scrollRestoration = 'manual'
    markPlace()
    const onChange = (event: HashChangeEvent) => {
      places.set(new URL(event.oldURL).hash, scrollY)
      const y = history.state?.seen ? places.get(location.hash) ?? 0 : 0
      markPlace()
      setRoute(current => readRoute(y, current.visit + 1))
      document.getElementById('noi-dung')?.focus({ preventScroll: true })
    }
    addEventListener('hashchange', onChange)
    return () => removeEventListener('hashchange', onChange)
  }, [])
  // Giữ ngoặc nhọn: Chrome mới cho scrollTo trả về Promise, React sẽ tưởng đó là hàm dọn dẹp.
  useLayoutEffect(() => { scrollTo(0, route.y) }, [route])
  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light' }, [dark])
  useEffect(() => save('sd-done', [...done]), [done])

  const lesson = route.page === 'bai' ? lessons.find(item => item.id === route.id) : undefined
  const lookup = ['', 'tim', 'mon'].includes(route.page) || (route.page === 'bai' && !route.id)
  const pageName = lookup ? 'Tra cứu' : pages.find(([path]) => path === route.page)?.[1]
  useEffect(() => {
    document.title = `${lesson ? `${lesson.pattern}: ${lesson.title}` : pageName ?? 'Không có trang này'} | System Design tiếng Việt`
  }, [lesson, pageName])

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
        {pages.map(([path, label]) => <a key={path} href={`#/${path}`} aria-current={(path ? route.page === path : lookup) ? 'page' : undefined}>{label}</a>)}
      </nav>
      <div className="top-tools">
        <button type="button" onClick={() => { setDark(!dark); save('sd-dark', !dark) }}>{dark ? 'Nền sáng' : 'Nền tối'}</button>
        <a href={repo} target="_blank" rel="noopener noreferrer">GitHub</a>
      </div>
    </header>
    <main id="noi-dung" tabIndex={-1}>
      {lesson ? <LessonPage key={lesson.id} lesson={lesson} progress={progress} />
        : lookup ? <Lookup key={route.visit} route={route} progress={progress} />
        : route.page === 'theo-sach' ? <BookPage book={books.find(book => book.id === route.id) ?? books[0]} progress={progress} />
        : route.page === 'chon-pattern' ? <Symptoms />
        : route.page === 'thuat-ngu' ? <Glossary />
        : route.page === 'so-do' ? <MapPage />
        : route.page === 'kiem-tra' ? <QuizPage />
        : route.page === 'kho-link' ? <Resources />
        : <div className="page"><h1>Không có trang này</h1><p className="lead">Link có thể đã đổi.</p><a className="button" href="#/">Về trang tra cứu</a></div>}
    </main>
    <footer className="bottom">
      <p>Dấu “đã đọc” chỉ lưu trên trình duyệt này.</p>
      <p>Thấy chỗ sai hoặc muốn thêm bài? <a href={`${repo}/issues`} target="_blank" rel="noopener noreferrer">Mở issue trên GitHub</a></p>
    </footer>
  </>
}

function Entry({ id, progress }: { id: string; progress: Progress }) {
  const { pattern, title, track } = lessonOf(id)
  return <a className="entry" href={`#/bai/${id}`} style={trackStyle(trackOf(track))}>
    <b>{pattern}</b>{progress.done.has(id) && <i>đã đọc</i>}<span>{title}</span>
  </a>
}

function Lookup({ route, progress }: { route: Route; progress: Progress }) {
  const [query, setQuery] = useState(route.page === 'tim' ? route.id : '')
  const [track, setTrack] = useState(route.page === 'mon' && tracks.some(item => item.id === route.id) ? route.id : '')
  const typed = query.trim()
  const found = useMemo(() => (typed ? search(typed) : []), [typed])
  const terms = typed ? glossary.filter(item => matches(typed, item.term)).slice(0, 4) : []
  return <div className="page">
    <header className="hero">
      <h1>Tra cứu system design</h1>
      <p className="lead">Gõ thứ bạn cần, hoặc mở thẳng một mục bên dưới. Bài nào cũng đọc riêng được, không cần theo thứ tự.</p>
      <Search value={query} label="Tìm saga, redis chết" onChange={value => {
        setQuery(value)
        markPlace(value.trim() ? `#/tim/${encodeURIComponent(value.trim())}` : '#/')
        setTrack('')
      }} />
    </header>
    {typed ? <section aria-label="Kết quả">
      {terms.length > 0 && <dl className="terms found">{terms.map(item => <div key={item.term}><dt>{item.term}</dt><dd>{item.meaning}</dd></div>)}</dl>}
      <p className="count" aria-live="polite">{found.length ? `${found.length} bài` : ''}</p>
      {found.length ? <Rows items={found} /> : <p className="empty">Chưa có bài nào khớp. Thử từ ngắn hơn, như “cache” hoặc “thanh toan”.</p>}
    </section> : <>
      <section aria-labelledby="theo-sach">
        <h2 id="theo-sach">Theo sách</h2>
        <ul className="shelf">{books.map(book => <li key={book.id}><a href={`#/theo-sach/${book.id}`}><b>{book.title}</b><span>{book.author}</span><small>{book.topics.length} mục</small></a></li>)}</ul>
      </section>
      <section aria-labelledby="theo-mon">
        <h2 id="theo-mon">Theo môn</h2>
        <TrackFilter value={track} onChange={value => { setTrack(value); markPlace(value ? `#/mon/${value}` : '#/') }} />
        <div className={track ? 'index one' : 'index'}>{tracks.filter(item => !track || item.id === track).map(item => <section key={item.id} style={trackStyle(item)}>
          <h3>{item.title}</h3>
          <p>{item.description}</p>
          <ul>{lessons.filter(lesson => lesson.track === item.id).map(lesson => <li key={lesson.id}><Entry id={lesson.id} progress={progress} /></li>)}</ul>
        </section>)}</div>
      </section>
    </>}
  </div>
}

/** Mỗi dòng cho thấy luôn cách làm, nhiều khi khỏi cần mở bài. */
function Rows({ items, symptom }: { items: Lesson[]; symptom?: boolean }) {
  return <ul className={symptom ? 'rows' : 'rows by-name'}>{items.map(item => <li key={item.id} style={trackStyle(trackOf(item.track))}>
    <a href={`#/bai/${item.id}`}>{symptom ? <><b>{item.symptom}</b><span className="tag">{item.pattern}</span></> : <><b className="tag">{item.pattern}</b><span>{item.title}</span></>}<p>{item.decision}</p></a>
  </li>)}</ul>
}

function MapPage() {
  return <div className="page">
    <header className="hero">
      <h1>Tắt thử một khối, xem hệ thống hỏng ở đâu</h1>
      <p className="lead">Bấm vào Redis, Postgres hay Kafka. Sơ đồ chỉ ra ai bị ảnh hưởng và bài nào nói cách chữa.</p>
    </header>
    <SystemMap lessonTitle={lessonTitle} />
  </div>
}

function Search({ value, onChange, label }: { value: string; onChange: (value: string) => void; label: string }) {
  return <input className="search" type="search" value={value} onChange={event => onChange(event.target.value)} placeholder={label} aria-label={label} />
}

function TrackFilter({ value, onChange, extra }: { value: string; onChange: (value: string) => void; extra?: string }) {
  return <div className="filter" role="group" aria-label="Lọc theo môn">
    <button type="button" aria-pressed={!value} onClick={() => onChange('')}>Tất cả</button>
    {tracks.map(track => <button key={track.id} type="button" style={trackStyle(track)} className="tinted" aria-pressed={value === track.id} onClick={() => onChange(track.id)}>{track.title}</button>)}
    {extra && <button type="button" aria-pressed={value === 'moi'} onClick={() => onChange('moi')}>{extra}</button>}
  </div>
}

function LessonPage({ lesson, progress }: { lesson: Lesson; progress: Progress }) {
  const track = trackOf(lesson.track)
  const done = progress.done.has(lesson.id)
  const inBooks = books.flatMap(book => book.topics.filter(topic => topic.lessons.includes(lesson.id)).map(topic => ({ book, topic })))
  return <div className="reader" style={trackStyle(track)}>
    <aside className="side">
      <nav aria-labelledby="cung-mon">
        <h2 id="cung-mon"><a href={`#/mon/${track.id}`}>{track.title}</a></h2>
        <ul>{lessons.filter(item => item.track === lesson.track).map(item => <li key={item.id}><a href={`#/bai/${item.id}`} aria-current={item.id === lesson.id ? 'page' : undefined}>{item.pattern}</a></li>)}</ul>
      </nav>
      {inBooks.length > 0 && <nav aria-labelledby="trong-sach">
        <h2 id="trong-sach">Có trong sách</h2>
        <ul>{inBooks.map(({ book, topic }) => <li key={book.id + topic.title}><a href={`#/theo-sach/${book.id}`}>{topic.title}<small>{book.title}</small></a></li>)}</ul>
      </nav>}
    </aside>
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
        <button type="button" className="button quiet" aria-pressed={done} onClick={() => progress.toggle(lesson.id)}>{done ? 'Bỏ dấu đã đọc' : 'Đánh dấu đã đọc'}</button>
        <a className="button quiet" href="#/">Về trang tra cứu</a>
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

function BookPage({ book, progress }: { book: Book; progress: Progress }) {
  return <div className="page">
    <h1>Tra theo sách</h1>
    <p className="lead">Mục lục xếp theo thứ tự trong sách. Cần mục nào thì mở mục đó.</p>
    <nav className="tools filter" aria-label="Chọn sách">
      {books.map(item => <a key={item.id} href={`#/theo-sach/${item.id}`} aria-current={item === book ? 'page' : undefined}>{item.title}</a>)}
    </nav>
    <section className="book" aria-labelledby="ten-sach">
      <header>
        <h2 id="ten-sach">{book.title}</h2>
        <p>{book.author}</p>
        <p>{book.note}</p>
        <a href={book.url} target="_blank" rel="noopener noreferrer">Trang gốc của tác giả</a>
      </header>
      <ul>{book.topics.map(topic => <li key={topic.title}>
        <h3>{topic.title}</h3>
        {topic.lessons.length ? <ul>{topic.lessons.map(id => <li key={id}><Entry id={id} progress={progress} /></li>)}</ul> : <p>Chưa có bài. Phần này nên đọc trong sách.</p>}
      </li>)}</ul>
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
    {visible.length ? <Rows items={visible} symptom /> : <p className="empty">Chưa có triệu chứng này. Thử từ khác, hoặc mở issue để góp thêm bài.</p>}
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
      <a href={`#/bai/${item.id}`}>Xem bài: {item.pattern}</a>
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
