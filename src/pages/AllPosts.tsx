import { useCallback, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { deleteArticle, listArticles, toApiError, trashArticle } from '../api/articles.ts'
import { EditIcon, TrashIcon } from '../components/Icons.tsx'
import { Pagination } from '../components/Pagination.tsx'
import type { Article, Status } from '../types.ts'

const TABS: { key: Status; label: string }[] = [
  { key: 'publish', label: 'Published' },
  { key: 'draft', label: 'Drafts' },
  { key: 'thrash', label: 'Trashed' },
]

const PAGE_SIZE = 5

export function AllPosts() {
  const navigate = useNavigate()
  const [tab, setTab] = useState<Status>('publish')
  const [page, setPage] = useState(1)
  const [articles, setArticles] = useState<Article[]>([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [busyId, setBusyId] = useState<number | null>(null)

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const result = await listArticles(PAGE_SIZE, (page - 1) * PAGE_SIZE, tab)
      setArticles(result.items)
      setTotal(result.total)
    } catch (err) {
      setError(toApiError(err).message)
    } finally {
      setLoading(false)
    }
  }, [page, tab])

  useEffect(() => {
    void load()
  }, [load])

  function changeTab(next: Status) {
    setTab(next)
    setPage(1)
  }

  // Icon trash pada tab Published/Drafts memindahkan article ke tab Trashed
  // dengan mengubah statusnya. Pada tab Trashed, artinya menghapus permanen.
  async function handleTrash(article: Article) {
    if (tab === 'thrash') {
      const confirmed = window.confirm(
        `Hapus permanen article "${article.title}"? Tindakan ini tidak bisa dibatalkan.`,
      )
      if (!confirmed) return
    }

    setBusyId(article.id)
    try {
      if (tab === 'thrash') {
        await deleteArticle(article.id)
      } else {
        await trashArticle(article)
      }

      // Kalau baris terakhir di halaman ini habis, mundur satu halaman.
      if (articles.length === 1 && page > 1) {
        setPage(page - 1)
      } else {
        await load()
      }
    } catch (err) {
      setError(toApiError(err).message)
    } finally {
      setBusyId(null)
    }
  }

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))

  return (
    <section>
      <header className="page-head">
        <h1>All Posts</h1>
        <button type="button" className="btn primary" onClick={() => navigate('/posts/new')}>
          Add New
        </button>
      </header>

      <div className="tabs" role="tablist">
        {TABS.map((item) => (
          <button
            key={item.key}
            type="button"
            role="tab"
            aria-selected={tab === item.key}
            className={tab === item.key ? 'tab active' : 'tab'}
            onClick={() => changeTab(item.key)}
          >
            {item.label}
          </button>
        ))}
      </div>

      {error && <p className="alert error">{error}</p>}

      {loading ? (
        <p className="muted">Memuat data...</p>
      ) : articles.length === 0 ? (
        <p className="muted empty">Belum ada article pada tab ini.</p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>Title</th>
              <th className="col-category">Category</th>
              <th className="col-action">Action</th>
            </tr>
          </thead>
          <tbody>
            {articles.map((article) => (
              <tr key={article.id}>
                <td>{article.title}</td>
                <td className="col-category">
                  <span className="badge">{article.category}</span>
                </td>
                <td className="col-action">
                  <div className="actions">
                    <button
                      type="button"
                      className="icon-btn"
                      title="Edit article"
                      aria-label={`Edit ${article.title}`}
                      onClick={() => navigate(`/posts/${article.id}/edit`)}
                    >
                      <EditIcon className="icon" />
                    </button>
                    <button
                      type="button"
                      className="icon-btn danger"
                      title={tab === 'thrash' ? 'Hapus permanen' : 'Pindahkan ke Trashed'}
                      aria-label={`Hapus ${article.title}`}
                      disabled={busyId === article.id}
                      onClick={() => void handleTrash(article)}
                    >
                      <TrashIcon className="icon" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <Pagination page={page} totalPages={totalPages} total={total} onChange={setPage} />
    </section>
  )
}
