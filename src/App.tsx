import { useEffect, useMemo, useState } from 'react'
import { glossary, lessons, quiz, tracks } from './data'
import type { Lesson } from './types'

type View = 'overview' | 'lessons' | 'matrix' | 'diagrams' | 'glossary' | 'quiz' | 'lesson'
type Theme = 'dark' | 'light'

const viewLabels: Record<Exclude<View, 'lesson'>, string> = {
  overview: 'Tổng quan',
  lessons: 'Bài toán có lời giải',
  matrix: 'Ma trận lựa chọn',
  diagrams: 'Thư viện sơ đồ',
  glossary: 'Thuật ngữ',
  quiz: 'Kiểm tra kiến thức',
}

const navItems = Object.entries(viewLabels) as [Exclude<View, 'lesson'>, string][]

function loadProgress() {
  try {
    return new Set<string>(JSON.parse(localStorage.getItem('architecture-studio-progress') ?? '[]'))
  } catch {
    return new Set<string>()
  }
}

export default function App() {
  const [view, setView] = useState<View>('overview')
  const [selectedLesson, setSelectedLesson] = useState<Lesson>(lessons[0])
  const [progress, setProgress] = useState<Set<string>>(loadProgress)
  const [theme, setTheme] = useState<Theme>(() => localStorage.getItem('architecture-studio-theme') === 'light' ? 'light' : 'dark')
  const [search, setSearch] = useState('')

  useEffect(() => {
    localStorage.setItem('architecture-studio-progress', JSON.stringify([...progress]))
  }, [progress])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('architecture-studio-theme', theme)
  }, [theme])

  const completed = progress.size
  const openLesson = (lesson: Lesson) => {
    setSelectedLesson(lesson)
    setView('lesson')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  const toggleComplete = (id: string) => setProgress(current => {
    const next = new Set(current)
    next.has(id) ? next.delete(id) : next.add(id)
    return next
  })

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">Bỏ qua điều hướng</a>
      <aside className="sidebar" aria-label="Điều hướng học tập">
        <button className="wordmark" onClick={() => setView('overview')} aria-label="Về trang tổng quan">
          <span className="wordmark-mark">A/</span>
          <span><b>Architecture</b><small>STUDIO · SELF-PACED</small></span>
        </button>

        <div className="progress-card" aria-label={`Đã hoàn thành ${completed} trên ${lessons.length} bài`}>
          <div className="label-row"><span>TIẾN ĐỘ CỦA BẠN</span><b>{Math.round(completed / lessons.length * 100)}%</b></div>
          <div className="progress-track"><span style={{ width: `${completed / lessons.length * 100}%` }} /></div>
          <p>{completed}/{lessons.length} case study đã hoàn tất</p>
        </div>

        <nav className="primary-nav" aria-label="Khu vực nội dung">
          {navItems.map(([key, label]) => (
            <button key={key} className={view === key ? 'active' : ''} onClick={() => setView(key)} aria-current={view === key ? 'page' : undefined}>
              <span className="nav-index">{String(navItems.findIndex(([item]) => item === key) + 1).padStart(2, '0')}</span>{label}
            </button>
          ))}
        </nav>

        <div className="track-list">
          <p className="side-label">LỘ TRÌNH</p>
          {tracks.map(track => {
            const count = lessons.filter(lesson => lesson.trackId === track.id).length
            const done = lessons.filter(lesson => lesson.trackId === track.id && progress.has(lesson.id)).length
            return <button key={track.id} onClick={() => setView('lessons')}>
              <i className={track.accent} /><span>{track.title}</span><b>{done}/{count}</b>
            </button>
          })}
        </div>

        <p className="sidebar-footer">LOCAL-FIRST · V0.1<br />Tiến độ chỉ lưu trong trình duyệt này.</p>
      </aside>

      <main className="main-content" id="main-content" tabIndex={-1}>
        <header className="topbar">
          <div className="crumb">ARCHITECTURE STUDIO <span>/</span> {view === 'lesson' ? selectedLesson.title : viewLabels[view]}</div>
          <div className="topbar-actions">
            <label className="searchbox"><span className="sr-only">Tìm kiếm bài học</span><input value={search} onChange={event => setSearch(event.target.value)} placeholder="Tìm case study" /></label>
            <button className="utility-button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>{theme === 'dark' ? 'Giao diện sáng' : 'Giao diện tối'}</button>
            <button className="utility-button print-button" onClick={() => window.print()}>In trang</button>
          </div>
        </header>

        {view === 'overview' && <Overview progress={progress} openLesson={openLesson} setView={setView} />}
        {view === 'lessons' && <LessonIndex query={search} progress={progress} openLesson={openLesson} />}
        {view === 'matrix' && <PatternMatrix openLesson={openLesson} />}
        {view === 'diagrams' && <DiagramLibrary />}
        {view === 'glossary' && <Glossary query={search} />}
        {view === 'quiz' && <Quiz />}
        {view === 'lesson' && <LessonDetail lesson={selectedLesson} isComplete={progress.has(selectedLesson.id)} toggleComplete={() => toggleComplete(selectedLesson.id)} />}
      </main>
    </div>
  )
}

function Overview({ progress, openLesson, setView }: { progress: Set<string>, openLesson: (lesson: Lesson) => void, setView: (view: View) => void }) {
  return <>
    <section className="hero">
      <p className="eyebrow">ENGINEERING FIELD GUIDE · 2026</p>
      <h1>Học kiến trúc từ<br /><em>quyết định thực tế.</em></h1>
      <p className="hero-copy">Một không gian tự học cho team kỹ thuật: đọc tình huống, cân trade-off, vẽ luồng dữ liệu và tự kiểm tra tư duy trước khi vào production.</p>
      <div className="hero-actions">
        <button className="button primary" onClick={() => openLesson(lessons.find(lesson => !progress.has(lesson.id)) ?? lessons[0])}>Tiếp tục học <span>→</span></button>
        <button className="button secondary" onClick={() => setView('matrix')}>Tra cứu pattern</button>
      </div>
      <div className="stat-row">
        <span><b>{tracks.length}</b> tracks</span><span><b>{lessons.length}</b> case studies</span><span><b>{progress.size}</b> đã hoàn tất</span>
      </div>
    </section>

    <section className="signal-bar" aria-label="Quy trình tự học">ĐỌC BÀI TOÁN <span>→</span> VẼ LUỒNG <span>→</span> CÂN TRADE-OFF <span>→</span> TỰ KIỂM TRA</section>

    <section className="section-heading"><div><p className="eyebrow">START WITH A REAL CONSTRAINT</p><h2>Case study đang chờ</h2></div><button className="text-button" onClick={() => setView('lessons')}>Xem tất cả →</button></section>
    <div className="feature-grid">
      {lessons.slice(0, 3).map((lesson, index) => <article className="feature-card" key={lesson.id}>
        <p className="card-number">0{index + 1} / {lesson.pattern}</p>
        <h3>{lesson.title}</h3>
        <p>{lesson.scenario}</p>
        <button className="text-button" onClick={() => openLesson(lesson)}>Mở case study →</button>
      </article>)}
    </div>

    <section className="section-heading track-heading"><div><p className="eyebrow">LEARNING MAP</p><h2>Đi theo vấn đề, không theo buzzword</h2></div></section>
    <div className="track-grid">
      {tracks.map(track => <article className="track-card" key={track.id}><i className={track.accent} /><p>{track.eyebrow}</p><h3>{track.title}</h3><span>{track.description}</span></article>)}
    </div>
  </>
}

function LessonIndex({ query, progress, openLesson }: { query: string, progress: Set<string>, openLesson: (lesson: Lesson) => void }) {
  const visible = useMemo(() => lessons.filter(lesson => `${lesson.title} ${lesson.pattern} ${lesson.scenario}`.toLowerCase().includes(query.toLowerCase())), [query])
  return <section className="page-section">
    <p className="eyebrow">CASE STUDY LIBRARY</p><h1>Bài toán có lời giải</h1><p className="page-intro">Mỗi bài buộc một quyết định kiến trúc vào bối cảnh cụ thể — dữ liệu, người dùng, failure mode và giới hạn vận hành.</p>
    <div className="lesson-list">{visible.map(lesson => <article className="lesson-row" key={lesson.id}>
      <div className={progress.has(lesson.id) ? 'completion done' : 'completion'} aria-label={progress.has(lesson.id) ? 'Đã hoàn thành' : 'Chưa hoàn thành'}>{progress.has(lesson.id) ? '✓' : ''}</div>
      <div><p className="lesson-meta">{lesson.pattern} · {lesson.level} · {lesson.duration}</p><h2>{lesson.title}</h2><p>{lesson.scenario}</p></div>
      <button className="row-button" onClick={() => openLesson(lesson)}>Đọc bài <span>→</span></button>
    </article>)}</div>
    {visible.length === 0 && <p className="empty-state">Không tìm thấy bài học phù hợp với “{query}”.</p>}
  </section>
}

function PatternMatrix({ openLesson }: { openLesson: (lesson: Lesson) => void }) {
  const rows = [
    ['Tác vụ dài, nhiều bước', 'Pipes & filters', 'Video processing', 'video-pipeline'],
    ['Giao dịch nhiều dịch vụ', 'Saga', 'Booking travel', 'booking-saga'],
    ['Ghi dữ liệu và phát event', 'Transactional outbox', 'Order event', 'outbox'],
    ['Dependency chậm hoặc lỗi', 'Circuit breaker', 'Partner quote', 'circuit-breaker'],
    ['Request timeout không rõ kết quả', 'Idempotency + retry', 'Payment', 'payments-retry'],
  ]
  return <section className="page-section"><p className="eyebrow">DECISION SUPPORT</p><h1>Ma trận lựa chọn</h1><p className="page-intro">Đây không phải công thức. Nó là điểm bắt đầu để gọi đúng câu hỏi trước khi chọn pattern.</p>
    <div className="matrix" role="table" aria-label="Ma trận vấn đề và pattern">
      <div className="matrix-head" role="row"><span>Triệu chứng</span><span>Pattern khởi đầu</span><span>Tình huống</span><span /></div>
      {rows.map(([symptom, pattern, context, id]) => <div className="matrix-row" role="row" key={id}><strong>{symptom}</strong><span className="pattern-pill">{pattern}</span><span>{context}</span><button onClick={() => openLesson(lessons.find(lesson => lesson.id === id)!) }>Đọc →</button></div>)}
    </div>
    <p className="note">Gợi ý: luôn kiểm tra contract, tính nhất quán, cost vận hành và khả năng quan sát trước khi áp dụng một pattern.</p>
  </section>
}

function DiagramLibrary() {
  return <section className="page-section"><p className="eyebrow">VISUAL REFERENCE</p><h1>Thư viện sơ đồ</h1><p className="page-intro">Một sơ đồ tham chiếu để đọc đường request, đường event và các điểm cần quan sát.</p>
    <figure className="diagram-card"><figcaption><span>REFERENCE FLOW</span><b>Đơn hàng có CQRS + Outbox</b></figcaption><div className="architecture-diagram" aria-label="Web chuyển request qua API và Domain tới database; database phát event tới broker, workers và read model">
      <div className="node client">Web / Mobile</div><div className="arrow">→</div><div className="node api">BFF / API</div><div className="arrow">→</div><div className="node domain">Order domain</div><div className="arrow">→</div><div className="node database">Postgres + outbox</div>
      <div className="event-line">EVENT STREAM ↓</div><div className="node broker">Broker</div><div className="arrow">→</div><div className="node worker">Workers + DLQ</div><div className="arrow">→</div><div className="node read">Read model</div>
    </div><p>Một request ghi đi qua domain để bảo vệ invariant. Khi transaction bền vững, relay phát event để tách worker và read model khỏi latency của request ban đầu.</p></figure>
    <div className="diagram-notes"><article><b>Đường đồng bộ</b><span>Web → BFF → Domain → Database</span></article><article><b>Đường bất đồng bộ</b><span>Outbox → Broker → Worker / projection</span></article><article><b>Tín hiệu vận hành</b><span>Đo latency, error rate và độ trễ event ở từng chặng.</span></article></div>
  </section>
}

function Glossary({ query }: { query: string }) {
  const visible = glossary.filter(([term, meaning]) => `${term} ${meaning}`.toLowerCase().includes(query.toLowerCase()))
  return <section className="page-section"><p className="eyebrow">SHARED LANGUAGE</p><h1>Thuật ngữ</h1><p className="page-intro">Một từ điển ngắn để cả team dùng chung ngôn ngữ khi nói về hệ thống.</p><dl className="glossary-list">{visible.map(([term, meaning]) => <div key={term}><dt>{term}</dt><dd>{meaning}</dd></div>)}</dl></section>
}

function Quiz() {
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const [submitted, setSubmitted] = useState(false)
  const score = quiz.reduce((total, item, index) => total + (answers[index] === item.answer ? 1 : 0), 0)
  return <section className="page-section quiz-page"><p className="eyebrow">KNOWLEDGE CHECK</p><h1>Tự kiểm tra</h1><p className="page-intro">Không cần nhớ định nghĩa. Hãy chọn phản ứng an toàn nhất trước một tình huống thực tế.</p>
    {quiz.map((item, index) => <fieldset className="quiz-card" key={item.question}><legend><span>0{index + 1}</span>{item.question}</legend>{item.choices.map((choice, choiceIndex) => {
      const isCorrect = submitted && choiceIndex === item.answer
      const isWrong = submitted && answers[index] === choiceIndex && !isCorrect
      return <label key={choice} className={isCorrect ? 'correct' : isWrong ? 'wrong' : ''}><input type="radio" name={`question-${index}`} checked={answers[index] === choiceIndex} onChange={() => setAnswers(current => ({ ...current, [index]: choiceIndex }))} />{choice}</label>
    })}{submitted && <p className="explanation">{item.explanation}</p>}</fieldset>)}
    {submitted && <div className="quiz-result">Kết quả: <b>{score}/{quiz.length}</b>. {score === quiz.length ? 'Tư duy rất chắc.' : 'Đọc phần giải thích, rồi thử lại.'}</div>}
    <button className="button primary" onClick={() => setSubmitted(true)} disabled={Object.keys(answers).length !== quiz.length}>Chấm kết quả</button>
  </section>
}

function LessonDetail({ lesson, isComplete, toggleComplete }: { lesson: Lesson, isComplete: boolean, toggleComplete: () => void }) {
  const track = tracks.find(item => item.id === lesson.trackId)!
  return <article className="lesson-detail"><header className="lesson-hero"><p className="eyebrow">{track.eyebrow} · {lesson.pattern}</p><h1>{lesson.title}</h1><p>{lesson.scenario}</p><div className="lesson-meta-row"><span>{lesson.duration}</span><span>{lesson.level}</span><span>Case study</span></div></header>
    <section className="learning-outcome"><p>SAU BÀI NÀY</p><b>{lesson.outcome}</b></section>
    <section className="reading-section"><p className="eyebrow">01 · BỐI CẢNH</p><h2>Điều gì đang thực sự khó?</h2><p>{lesson.problem}</p></section>
    <section className="decision-card"><p>ARCHITECTURAL DECISION</p><h2>{lesson.decision}</h2><div><span>Ràng buộc</span><span>Failure mode</span><span>Trade-off</span><span>Observability</span></div></section>
    <section className="reading-section"><p className="eyebrow">02 · GỢI Ý THẢO LUẬN</p><h2>Đừng dừng ở sơ đồ đẹp</h2><p>Trước khi chọn công nghệ, hãy viết lại contract giữa các thành phần: dữ liệu nào là nguồn thẩm quyền, thao tác nào được gửi lại, và chuyện gì sẽ xảy ra khi dependency không phản hồi.</p></section>
    <footer className="lesson-finish"><div><p>HOÀN TẤT BÀI HỌC</p><b>{isComplete ? 'Đã ghi nhận tiến độ' : 'Sẵn sàng chuyển bài này vào danh sách đã học?'}</b></div><button className={isComplete ? 'button secondary' : 'button primary'} onClick={toggleComplete}>{isComplete ? 'Bỏ đánh dấu' : 'Đánh dấu hoàn tất'}</button></footer>
  </article>
}
