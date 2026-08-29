import axios from 'axios'
import type { Article, ArticlePayload, FieldErrors, Status } from '../types.ts'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:8080',
  headers: { 'Content-Type': 'application/json' },
})

export interface ListResult {
  items: Article[]
  total: number
}

/** GET /article/{limit}/{offset} — status opsional untuk tab dashboard. */
export async function listArticles(
  limit: number,
  offset: number,
  status?: Status,
): Promise<ListResult> {
  const res = await api.get<Article[]>(`/article/${limit}/${offset}`, {
    params: status ? { status } : undefined,
  })
  // Backend mengirim jumlah total lewat header, dipakai untuk menghitung halaman.
  const header = res.headers['x-total-count']
  return {
    items: res.data,
    total: header !== undefined ? Number(header) : res.data.length,
  }
}

/** GET /article/{id} */
export async function getArticle(id: number): Promise<Article> {
  const res = await api.get<Article>(`/article/${id}`)
  return res.data
}

/** POST /article/ */
export async function createArticle(payload: ArticlePayload): Promise<void> {
  await api.post('/article/', payload)
}

/** PUT /article/{id} */
export async function updateArticle(id: number, payload: ArticlePayload): Promise<void> {
  await api.put(`/article/${id}`, payload)
}

/** DELETE /article/{id} — menghapus permanen. */
export async function deleteArticle(id: number): Promise<void> {
  await api.delete(`/article/${id}`)
}

/**
 * Memindahkan article ke tab Trashed dengan mengubah statusnya,
 * bukan menghapusnya, supaya tetap tampil di tab Trashed.
 */
export async function trashArticle(article: Article): Promise<void> {
  await updateArticle(article.id, {
    title: article.title,
    content: article.content,
    category: article.category,
    status: 'thrash',
  })
}

export interface ApiError {
  message: string
  errors: FieldErrors
}

/** Menyeragamkan error axios menjadi bentuk yang enak dipakai komponen. */
export function toApiError(err: unknown): ApiError {
  if (axios.isAxiosError(err)) {
    const data = err.response?.data as Partial<ApiError> | undefined
    if (data?.message) {
      return { message: data.message, errors: data.errors ?? {} }
    }
    if (!err.response) {
      return {
        message: 'Tidak dapat terhubung ke server. Pastikan backend berjalan di port 8080.',
        errors: {},
      }
    }
  }
  return { message: 'Terjadi kesalahan yang tidak terduga.', errors: {} }
}
