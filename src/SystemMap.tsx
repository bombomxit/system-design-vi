import { useState } from 'react'
import { edges, failures, nodes, type NodeId } from './system-map'

type Down = Exclude<NodeId, 'client'>

export function SystemMap({ lessonTitle }: { lessonTitle: (id: string) => string }) {
  const [down, setDown] = useState<Down>()
  const failure = down && failures[down]
  const state = (id: NodeId) => (id === down ? 'down' : failure?.hurts.includes(id) ? 'hurt' : 'ok')
  const place = (id: NodeId) => nodes.find(node => node.id === id)!

  return (
    <section className="map" aria-label="Sơ đồ một hệ thống bán hàng">
      <div className="map-board">
        {(['wide', 'narrow'] as const).map(layout => (
          <svg key={layout} className={`map-lines ${layout}`} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {edges.map(({ from, to, later }) => {
              const [x1, y1] = place(from)[layout]
              const [x2, y2] = place(to)[layout]
              const broken = from === down || to === down
              const hurt = !broken && failure && state(from) === 'hurt' && state(to) === 'hurt'
              return <line key={from + to} x1={x1} y1={y1} x2={x2} y2={y2} className={`${later ? 'later ' : ''}${broken ? 'down' : hurt ? 'hurt' : ''}`} />
            })}
          </svg>
        ))}
        {nodes.map(({ id, label, role, wide, narrow }) => {
          const style = { '--x': `${wide[0]}%`, '--y': `${wide[1]}%`, '--nx': `${narrow[0]}%`, '--ny': `${narrow[1]}%` } as React.CSSProperties
          const face = <><b>{label}</b><small>{state(id) === 'down' ? (id === 'partner' || id === 'pay' ? 'Không trả lời' : 'Đã tắt') : state(id) === 'hurt' ? 'Bị vạ lây' : role}</small></>
          return id === 'client'
            ? <div key={id} className={`map-node client ${state(id)}`} style={style}>{face}</div>
            : <button key={id} type="button" className={`map-node ${state(id)}`} style={style} aria-pressed={down === id} onClick={() => setDown(down === id ? undefined : id)}>{face}</button>
        })}
      </div>
      <div className="map-story" aria-live="polite">
        {failure ? <>
          <h2>{failure.title}</h2>
          <p className="map-seen">{failure.seen}</p>
          <p>{failure.why}</p>
          <a className="button" href={`#/bai/${failure.lesson}`}>Đọc cách chữa</a>
          <p className="map-lesson">{lessonTitle(failure.lesson)}</p>
          <button type="button" className="link-button" onClick={() => setDown(undefined)}>Bật lại</button>
        </> : <>
          <h2>Mọi thứ đang chạy</h2>
          <p>Đây là một trang bán hàng bình thường. Bấm vào một khối để tắt nó, rồi xem khách gặp chuyện gì.</p>
          <button type="button" className="button" onClick={() => setDown('cache')}>Tắt thử Redis</button>
          <p className="map-key"><span />Gọi và chờ</p>
          <p className="map-key"><span className="dashed" />Chạy nền</p>
        </>}
      </div>
    </section>
  )
}
