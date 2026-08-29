import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getArticle, toApiError, updateArticle } from '../api/articles.ts'
import { ArticleForm } from '../components/ArticleForm.tsx'
import type { ArticleFormValues } from '../components/ArticleForm.tsx'
import type { Article, FieldErrors, Status } from '../types.ts'

export function EditArticle() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [article, setArticle] = useState<Article | null>(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [serverErrors, setServerErrors] = useState<FieldErrors>({})
  const [message, setMessage] = useState('')

  useEffect(() => {
    const articleId = Number(id)
    if (!Number.isInteger(articleId) || articleId < 1) {
      setMessage('Id article tidak valid.')
      setLoading(false)
      return
    }

    let active = true
    getArticle(articleId)
      .then((data) => {
        if (active) setArticle(data)
      })
      .catch((err: unknown) => {
        if (active) setMessage(toApiError(err).message)
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    // Mencegah setState pada komponen yang sudah dilepas saat user pindah halaman.
    return () => {
      active = false
    }
  }, [id])

  async function handleSubmit(values: ArticleFormValues, status: Status) {
    if (!article) return

    setSubmitting(true)
    setServerErrors({})
    setMessage('')
    try {
      await updateArticle(article.id, {
        title: values.title.trim(),
        content: values.content.trim(),
        category: values.category.trim(),
        status,
      })
      navigate('/', { replace: true })
    } catch (err) {
      const apiError = toApiError(err)
      setServerErrors(apiError.errors)
      setMessage(apiError.message)
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <p className="muted">Memuat article...</p>

  if (!article) {
    return (
      <section>
        <p className="alert error">{message || 'Article tidak ditemukan.'}</p>
        <button type="button" className="btn secondary" onClick={() => navigate('/')}>
          Kembali ke All Posts
        </button>
      </section>
    )
  }

  return (
    <section>
      <header className="page-head">
        <h1>Edit Article</h1>
        <span className="badge">status saat ini: {article.status}</span>
      </header>

      {message && <p className="alert error">{message}</p>}

      <ArticleForm
        initialValues={{
          title: article.title,
          content: article.content,
          category: article.category,
        }}
        submitting={submitting}
        serverErrors={serverErrors}
        onSubmit={(values, status) => void handleSubmit(values, status)}
      />
    </section>
  )
}
