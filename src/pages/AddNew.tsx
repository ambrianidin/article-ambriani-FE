import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { createArticle, toApiError } from '../api/articles.ts'
import { ArticleForm } from '../components/ArticleForm.tsx'
import type { ArticleFormValues } from '../components/ArticleForm.tsx'
import type { FieldErrors, Status } from '../types.ts'

export function AddNew() {
  const navigate = useNavigate()
  const [submitting, setSubmitting] = useState(false)
  const [serverErrors, setServerErrors] = useState<FieldErrors>({})
  const [message, setMessage] = useState('')

  async function handleSubmit(values: ArticleFormValues, status: Status) {
    setSubmitting(true)
    setServerErrors({})
    setMessage('')
    try {
      await createArticle({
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

  return (
    <section>
      <header className="page-head">
        <h1>Add New</h1>
      </header>

      {message && <p className="alert error">{message}</p>}

      <ArticleForm
        submitting={submitting}
        serverErrors={serverErrors}
        onSubmit={(values, status) => void handleSubmit(values, status)}
      />
    </section>
  )
}
