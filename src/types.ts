export type Track = { id: string; title: string; description: string; light: string; dark: string }

export type Level = 'Cơ bản' | 'Trung cấp' | 'Nâng cao'

export type Question = { question: string; choices: string[]; answer: number; explanation: string }

export type Lesson = {
  id: string
  track: string
  order: number
  pattern: string
  title: string
  level: Level
  /** Tình huống mở đầu, một câu. */
  scenario: string
  /** Dấu hiệu gặp ngoài đời, dùng cho trang chọn pattern. */
  symptom: string
  decision: string
  draft: boolean
  minutes: number
  html: string
  quiz: Question[]
}

export type Term = { term: string; meaning: string }

export type Resource = { url: string; title: string; track?: string; lang?: 'vi' | 'en'; note?: string }

/** Mỗi chủ đề viết bằng lời của mình, không chép tên chương. Mảng rỗng là chưa có bài. */
export type Book = { id: string; title: string; author: string; url: string; note: string; topics: { title: string; lessons: string[] }[] }

export type Content = { tracks: Track[]; lessons: Lesson[]; glossary: Term[]; resources: Resource[]; books: Book[] }
