import { useEffect, useState } from 'react'
import { listArticles, toApiError } from '../api/articles.ts'
import { Pagination } from '../components/Pagination.tsx'
import type { Article } from '../types.ts'

const PAGE_SIZE = 3

function formatDate(value: string): string {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  return date.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
}

export function Preview() {
  const [page, setPage] = useState(1)
  const [articles, setArticles] = useState<Article[]>([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    setLoading(true)
    setError('')

    // Halaman Preview hanya menampilkan article berstatus publish.
    listArticles(PAGE_SIZE, (page - 1) * PAGE_SIZE, 'publish')
      .then((result) => {
        if (!active) return
        setArticles(result.items)
        setTotal(result.total)
      })
      .catch((err: unknown) => {
        if (active) setError(toApiError(err).message)
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [page])

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))

  return (
    <section>
      <header className="page-head">
        <h1>Preview</h1>
      </header>

      {error && <p className="alert error">{error}</p>}

      {loading ? (
        <p className="muted">Memuat article...</p>
      ) : articles.length === 0 ? (
        <p className="muted empty">Belum ada article yang dipublish.</p>
      ) : (
        <div className="blog">
          {articles.map((article) => (
            <article key={article.id} className="blog-post">
              <span className="badge">{article.category}</span>
              <h2>{article.title}</h2>
              <p className="blog-meta">Dipublikasikan {formatDate(article.created_date)}</p>
              <p className="blog-content">{article.content}</p>
            </article>
          ))}
        </div>
      )}

      <Pagination page={page} totalPages={totalPages} total={total} onChange={setPage} />
    </section>
  )
}
