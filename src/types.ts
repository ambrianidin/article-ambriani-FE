export type Status = 'publish' | 'draft' | 'thrash'

export interface Article {
  id: number
  title: string
  content: string
  category: string
  status: Status
  created_date: string
  updated_date: string
}

export interface ArticlePayload {
  title: string
  content: string
  category: string
  status: Status
}

/** Peta nama field -> pesan error, sesuai bentuk response 400 dari backend. */
export type FieldErrors = Record<string, string>
