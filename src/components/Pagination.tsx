interface PaginationProps {
  page: number
  totalPages: number
  total: number
  onChange: (page: number) => void
}

export function Pagination({ page, totalPages, total, onChange }: PaginationProps) {
  if (totalPages <= 1) {
    return <p className="pagination-info">{total} article</p>
  }

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)

  return (
    <nav className="pagination" aria-label="Navigasi halaman">
      <button type="button" onClick={() => onChange(page - 1)} disabled={page === 1}>
        Sebelumnya
      </button>

      {pages.map((p) => (
        <button
          key={p}
          type="button"
          className={p === page ? 'page active' : 'page'}
          aria-current={p === page ? 'page' : undefined}
          onClick={() => onChange(p)}
        >
          {p}
        </button>
      ))}

      <button type="button" onClick={() => onChange(page + 1)} disabled={page === totalPages}>
        Berikutnya
      </button>

      <span className="pagination-info">{total} article</span>
    </nav>
  )
}
