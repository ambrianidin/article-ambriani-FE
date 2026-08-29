import { NavLink, Route, Routes } from 'react-router-dom'
import { AddNew } from './pages/AddNew.tsx'
import { AllPosts } from './pages/AllPosts.tsx'
import { EditArticle } from './pages/EditArticle.tsx'
import { Preview } from './pages/Preview.tsx'
import './App.css'

const NAV = [
  { to: '/', label: 'All Posts', end: true },
  { to: '/posts/new', label: 'Add New', end: false },
  { to: '/preview', label: 'Preview', end: false },
]

function App() {
  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-mark">A</span>
          <div>
            <strong>Article Ambriani</strong>
            <span className="brand-sub">Dashboard Article</span>
          </div>
        </div>

        <nav className="nav">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <main className="content">
        <Routes>
          <Route path="/" element={<AllPosts />} />
          <Route path="/posts/new" element={<AddNew />} />
          <Route path="/posts/:id/edit" element={<EditArticle />} />
          <Route path="/preview" element={<Preview />} />
          <Route path="*" element={<p className="muted empty">Halaman tidak ditemukan.</p>} />
        </Routes>
      </main>
    </div>
  )
}

export default App
