import { useState } from 'react'
import type { FieldErrors, Status } from '../types.ts'
import { MIN_CATEGORY, MIN_CONTENT, MIN_TITLE, validateArticle } from '../validation.ts'

export interface ArticleFormValues {
  title: string
  content: string
  category: string
}

interface ArticleFormProps {
  initialValues?: ArticleFormValues
  submitting: boolean
  serverErrors: FieldErrors
  onSubmit: (values: ArticleFormValues, status: Status) => void
}

const EMPTY: ArticleFormValues = { title: '', content: '', category: '' }

export function ArticleForm({
  initialValues = EMPTY,
  submitting,
  serverErrors,
  onSubmit,
}: ArticleFormProps) {
  const [values, setValues] = useState<ArticleFormValues>(initialValues)
  const [clientErrors, setClientErrors] = useState<FieldErrors>({})

  // Error dari server ditumpuk di atas error lokal supaya keduanya terlihat.
  const errors: FieldErrors = { ...clientErrors, ...serverErrors }

  function change(field: keyof ArticleFormValues, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }))
  }

  function submit(status: Status) {
    const found = validateArticle(values)
    setClientErrors(found)
    if (Object.keys(found).length > 0) return
    onSubmit(values, status)
  }

  const titleLength = [...values.title.trim()].length
  const contentLength = [...values.content.trim()].length

  return (
    <form className="article-form" onSubmit={(e) => e.preventDefault()}>
      <div className="field">
        <label htmlFor="title">Title</label>
        <input
          id="title"
          type="text"
          value={values.title}
          onChange={(e) => change('title', e.target.value)}
          placeholder="Judul artikel, minimal 20 karakter"
        />
        <div className="field-meta">
          <span className={titleLength < MIN_TITLE ? 'counter warn' : 'counter'}>
            {titleLength} / {MIN_TITLE} karakter minimum
          </span>
        </div>
        {errors.title && <p className="field-error">{errors.title}</p>}
      </div>

      <div className="field">
        <label htmlFor="content">Content</label>
        <textarea
          id="content"
          rows={12}
          value={values.content}
          onChange={(e) => change('content', e.target.value)}
          placeholder="Isi artikel, minimal 200 karakter"
        />
        <div className="field-meta">
          <span className={contentLength < MIN_CONTENT ? 'counter warn' : 'counter'}>
            {contentLength} / {MIN_CONTENT} karakter minimum
          </span>
        </div>
        {errors.content && <p className="field-error">{errors.content}</p>}
      </div>

      <div className="field">
        <label htmlFor="category">Category</label>
        <input
          id="category"
          type="text"
          value={values.category}
          onChange={(e) => change('category', e.target.value)}
          placeholder={`Kategori, minimal ${MIN_CATEGORY} karakter`}
        />
        {errors.category && <p className="field-error">{errors.category}</p>}
      </div>

      <div className="form-actions">
        <button
          type="button"
          className="btn primary"
          disabled={submitting}
          onClick={() => submit('publish')}
        >
          {submitting ? 'Menyimpan...' : 'Publish'}
        </button>
        <button
          type="button"
          className="btn secondary"
          disabled={submitting}
          onClick={() => submit('draft')}
        >
          {submitting ? 'Menyimpan...' : 'Draft'}
        </button>
      </div>
    </form>
  )
}
