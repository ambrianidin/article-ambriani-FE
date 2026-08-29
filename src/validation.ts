import type { ArticlePayload, FieldErrors } from './types.ts'

export const MIN_TITLE = 20
export const MIN_CONTENT = 200
export const MIN_CATEGORY = 3

/**
 * Validasi sisi client dengan aturan yang sama persis dengan backend,
 * supaya pengguna tahu kesalahannya tanpa menunggu bolak-balik ke server.
 * Backend tetap memvalidasi ulang — client tidak pernah boleh dipercaya.
 */
export function validateArticle(payload: Omit<ArticlePayload, 'status'>): FieldErrors {
  const errors: FieldErrors = {}
  const title = payload.title.trim()
  const content = payload.content.trim()
  const category = payload.category.trim()

  if (!title) errors.title = 'Title wajib diisi'
  else if ([...title].length < MIN_TITLE)
    errors.title = `Title minimal ${MIN_TITLE} karakter (sekarang ${[...title].length})`

  if (!content) errors.content = 'Content wajib diisi'
  else if ([...content].length < MIN_CONTENT)
    errors.content = `Content minimal ${MIN_CONTENT} karakter (sekarang ${[...content].length})`

  if (!category) errors.category = 'Category wajib diisi'
  else if ([...category].length < MIN_CATEGORY)
    errors.category = `Category minimal ${MIN_CATEGORY} karakter`

  return errors
}
