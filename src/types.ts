export type Track = {
  id: string
  title: string
  eyebrow: string
  description: string
  accent: string
}

export type Lesson = {
  id: string
  trackId: string
  pattern: string
  title: string
  scenario: string
  duration: string
  level: 'Nền tảng' | 'Trung cấp' | 'Nâng cao'
  problem: string
  outcome: string
  decision: string
}
